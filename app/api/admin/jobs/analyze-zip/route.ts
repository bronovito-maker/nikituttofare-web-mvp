import { createHash } from 'node:crypto';

import { unzipSync } from 'fflate';
import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

import { createServerClient } from '@/lib/supabase-server';
import { JOB_CATEGORIES, JOB_STATUSES } from '@/lib/types/jobs';
import { ImportEnvelopeSchema } from '@/lib/schemas/import';

export const runtime = 'nodejs';

const MAX_ZIP_BYTES = 15 * 1024 * 1024;
const MAX_CHAT_BYTES = 750 * 1024;
const MAX_CHAT_FILES = 50;
const MAX_CONCURRENT_ANALYSES = 4;

const apiKey = process.env.OPENAI_API_KEY || '';
const openai = apiKey ? new OpenAI({ apiKey }) : null;
const model = process.env.OPENAI_IMPORT_MODEL || 'gpt-5.6-sol';

type ExtractedChat = { name: string; text: string };

function sha256(value: string | Uint8Array) {
  return createHash('sha256').update(value).digest('hex');
}

function normalize(value: string) {
  return value.toLocaleLowerCase('it-IT').replaceAll(/\s+/g, ' ').trim();
}

function cleanCategory(value: unknown) {
  return typeof value === 'string' && JOB_CATEGORIES.includes(value as (typeof JOB_CATEGORIES)[number]) ? value : undefined;
}

function cleanStatus(value: unknown) {
  return typeof value === 'string' && JOB_STATUSES.includes(value as (typeof JOB_STATUSES)[number]) ? value : undefined;
}

async function analyzeChat(chat: ExtractedChat) {
  if (!openai) throw new Error('OPENAI_API_KEY non configurata');

  const response = await openai.responses.create({
    model,
    max_output_tokens: 12000,
    input: [
      {
        role: 'system',
        content: `
Sei l'analizzatore ufficiale dello storico lavori di NikiTuttoFare.
Analizza una chat WhatsApp ed estrai esclusivamente lavori, preventivi o interventi distinti.

Regole:
- Una chat può contenere più lavori distinti: crea un elemento separato per ogni lavoro o preventivo.
- Non inventare importi, date, ore, materiali o conferme.
- Per ogni valore non chiaramente ricavabile restituisci null e aggiungi una warning.
- Usa solo queste categorie: ${JOB_CATEGORIES.join(', ')}.
- Usa solo questi stati: ${JOB_STATUSES.join(', ')}.
- Un preventivo non confermato resta Preventivo o In attesa.
- confidence è tra 0 e 1 e deve scendere in presenza di ambiguità.
 - note deve essere sintetica, utile e non superare 25 parole.
 - Le date devono essere nel formato YYYY-MM-DD solo se chiaramente identificabili.
 - Se non c'è alcun lavoro reale o preventivo, restituisci un array jobs vuoto.
`,
      },
      {
        role: 'user',
        content: `File: ${chat.name}\n\nChat WhatsApp:\n${chat.text}`,
      },
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'whatsapp_jobs',
        strict: true,
        schema: {
          type: 'object',
          additionalProperties: false,
          required: ['jobs'],
          properties: {
            jobs: {
              type: 'array',
              items: {
                type: 'object',
                additionalProperties: false,
                required: [
                  'cliente',
                  'descrizione',
                  'categoria',
                  'stato_suggerito',
                  'data_primo_contatto',
                  'data_lavoro',
                  'preventivo_euro',
                  'incassato_euro',
                  'ore_lavoro',
                  'materiali',
                  'note',
                  'confidence',
                  'warnings',
                  'source_reference',
                ],
                properties: {
                  cliente: { type: 'string' },
                  descrizione: { type: 'string' },
                  categoria: { type: ['string', 'null'], enum: [...JOB_CATEGORIES, null] },
                  stato_suggerito: { type: ['string', 'null'], enum: [...JOB_STATUSES, null] },
                  data_primo_contatto: { type: ['string', 'null'] },
                  data_lavoro: { type: ['string', 'null'] },
                  preventivo_euro: { type: ['number', 'null'] },
                  incassato_euro: { type: ['number', 'null'] },
                  ore_lavoro: { type: ['number', 'null'] },
                  materiali: {
                    type: ['array', 'null'],
                    items: {
                      type: 'object',
                      additionalProperties: false,
                      required: ['nome', 'quantita', 'unita', 'nota'],
                      properties: {
                        nome: { type: 'string' },
                        quantita: { type: ['number', 'null'] },
                        unita: { type: ['string', 'null'] },
                        nota: { type: ['string', 'null'] },
                      },
                    },
                  },
                  note: { type: ['string', 'null'] },
                  confidence: { type: 'number' },
                  warnings: { type: 'array', items: { type: 'string' } },
                  source_reference: { type: ['string', 'null'] },
                },
              },
            },
          },
        },
      },
    },
  });

  if (response.status !== 'completed' || !response.output_text) {
    throw new Error(`Risposta OpenAI incompleta (${response.status})`);
  }

  const parsed = JSON.parse(response.output_text) as Record<string, unknown>;
  const jobs = Array.isArray(parsed.jobs) ? parsed.jobs : [];

  return jobs.flatMap((rawJob, index) => {
    if (!rawJob || typeof rawJob !== 'object') return [];
    const job = rawJob as Record<string, unknown>;
    const cliente = typeof job.cliente === 'string' ? job.cliente.trim() : '';
    const descrizione = typeof job.descrizione === 'string' ? job.descrizione.trim() : '';
    if (!cliente || !descrizione) return [];

    const chatHash = sha256(chat.text);
    const fingerprintBase = normalize(`${cliente}|${job.data_primo_contatto || ''}|${job.data_lavoro || ''}|${descrizione}`);
    const sourceFingerprint = sha256(`${chatHash}|${fingerprintBase}|${index}`);
    const confidence = typeof job.confidence === 'number' ? Math.max(0, Math.min(1, job.confidence)) : 0.2;

    return [{
      source_type: 'whatsapp',
      source_file: chat.name,
      source_fingerprint: sourceFingerprint,
      cliente,
      descrizione,
      categoria: cleanCategory(job.categoria),
      stato_suggerito: cleanStatus(job.stato_suggerito),
      data_primo_contatto: typeof job.data_primo_contatto === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(job.data_primo_contatto) ? job.data_primo_contatto : undefined,
      data_lavoro: typeof job.data_lavoro === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(job.data_lavoro) ? job.data_lavoro : undefined,
      preventivo_euro: typeof job.preventivo_euro === 'number' ? job.preventivo_euro : null,
      incassato_euro: typeof job.incassato_euro === 'number' ? job.incassato_euro : null,
      materiali: Array.isArray(job.materiali) ? job.materiali : null,
      ore_lavoro: typeof job.ore_lavoro === 'number' ? job.ore_lavoro : null,
      note: typeof job.note === 'string' ? job.note.slice(0, 4000) : undefined,
      confidence,
      source_reference: typeof job.source_reference === 'string' ? job.source_reference : undefined,
      warnings: Array.isArray(job.warnings) ? job.warnings.filter((warning): warning is string => typeof warning === 'string') : [],
    }];
  });
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, mapper: (item: T) => Promise<R>) {
  const results: R[] = [];
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const current = cursor;
      cursor += 1;
      results[current] = await mapper(items[current]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 });

    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
    if (profile?.role !== 'admin') return NextResponse.json({ error: 'Accesso riservato all’amministrazione' }, { status: 403 });
    if (!apiKey) return NextResponse.json({ error: 'OPENAI_API_KEY non configurata sul server.' }, { status: 503 });

    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) return NextResponse.json({ error: 'File ZIP mancante.' }, { status: 400 });
    if (file.size > MAX_ZIP_BYTES) return NextResponse.json({ error: 'ZIP troppo grande. Limite: 15 MB.' }, { status: 413 });

    const bytes = new Uint8Array(await file.arrayBuffer());
    const sourceHash = sha256(bytes);
    const entries = unzipSync(bytes);
    const chats: ExtractedChat[] = Object.entries(entries)
      .filter(([name, value]) => name.toLowerCase().endsWith('.txt') && !name.startsWith('__MACOSX/') && value.length <= MAX_CHAT_BYTES)
      .slice(0, MAX_CHAT_FILES)
      .map(([name, value]) => ({ name: name.split('/').pop() || name, text: new TextDecoder().decode(value) }))
      .filter((chat) => chat.text.trim().length > 0);

    if (chats.length === 0) return NextResponse.json({ error: 'Nello ZIP non ho trovato file TXT WhatsApp validi.' }, { status: 400 });

    const { data: importedJobs, error: importedJobsError } = await supabase
      .from('jobs')
      .select('source_file')
      .eq('source_type', 'whatsapp')
      .not('source_file', 'is', null);

    if (importedJobsError) {
      console.error('Errore controllo chat già importate:', importedJobsError);
      return NextResponse.json({ error: 'Impossibile verificare le chat WhatsApp già importate.' }, { status: 500 });
    }

    const importedChatNames = new Set((importedJobs || []).map((job) => job.source_file).filter(Boolean));
    const chatsToAnalyze = chats.filter((chat) => !importedChatNames.has(chat.name));
    if (chatsToAnalyze.length === 0) {
      return NextResponse.json({ error: 'Tutte le chat contenute nello ZIP sono già state importate.' }, { status: 409 });
    }

    const analyzed = await mapWithConcurrency(chatsToAnalyze, MAX_CONCURRENT_ANALYSES, async (chat) => {
      try {
        return { jobs: await analyzeChat(chat), error: null };
      } catch (error) {
        console.error(`Errore analisi ${chat.name}:`, error);
        return { jobs: [], error: `Analisi non riuscita: ${chat.name}` };
      }
    });
    const jobs = analyzed.flatMap((result) => result.jobs);
    const errors = analyzed.flatMap((result) => result.error ? [result.error] : []);
    if (jobs.length === 0) return NextResponse.json({ error: errors.join(' ') || 'Nessun lavoro riconosciuto nello ZIP.' }, { status: 422 });

    const envelope = ImportEnvelopeSchema.parse({
      schema_version: 1,
      source_type: 'whatsapp',
      source_file: file.name,
      source_fingerprint: sourceHash,
      jobs,
    });

    return NextResponse.json({
      envelope,
      analyzed_files: chatsToAnalyze.length,
      skipped_files: chats.length - chatsToAnalyze.length,
      errors,
    });
  } catch (error) {
    console.error('Errore analisi ZIP WhatsApp:', error);
    return NextResponse.json({ error: 'Impossibile analizzare lo ZIP WhatsApp.' }, { status: 500 });
  }
}
