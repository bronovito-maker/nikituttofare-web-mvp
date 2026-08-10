'use server';

import { revalidatePath } from 'next/cache';

import type { Json } from '@/lib/database.types';
import { createAdminClient, createServerClient } from '@/lib/supabase-server';
import { ImportEnvelopeSchema } from '@/lib/schemas/import';
import { CreateJobEventSchema, CreateJobSchema, UpdateJobNoteSchema, UpdateJobSchema, UpdateJobStatusSchema } from '@/lib/schemas/jobs';

async function requireAdmin() {
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const authClient = await createServerClient();
  const {
    data: { user },
    error: authError,
  } = await authClient.auth.getUser();

  if (authError && !localAdminBypass) {
    throw new Error('Accesso non autorizzato');
  }

  const { data: profile } = user
    ? await authClient.from('profiles').select('role').eq('id', user.id).maybeSingle()
    : { data: null };

  const isAdmin =
    profile?.role === 'admin' ||
    user?.user_metadata?.role === 'admin' ||
    user?.email === 'bronovito@gmail.com';

  if (!isAdmin && !localAdminBypass) {
    throw new Error('Accesso riservato all’amministrazione');
  }

  // Le Server Actions Admin usano il client di servizio dopo il controllo
  // esplicito dell'identità, così non dipendono da una RLS incoerente con il
  // controllo già usato da proxy e dashboard.
  return createAdminClient();
}

function formDataToCreateInput(formData: FormData) {
  return {
    cliente: formData.get('cliente'),
    categoria: formData.get('categoria') || undefined,
    descrizione: formData.get('descrizione'),
    data_primo_contatto: formData.get('data_primo_contatto'),
    data_lavoro: formData.get('data_lavoro'),
    preventivo: formData.get('preventivo'),
    incassato: formData.get('incassato'),
    ore_lavoro: formData.get('ore_lavoro'),
    stato: formData.get('stato') || 'In attesa',
    note: formData.get('note'),
  };
}

function roundMoney(value: number | undefined) {
  return value === undefined ? null : Number((Math.round(value * 100) / 100).toFixed(2));
}

export async function createJob(formData: FormData) {
  try {
    const input = CreateJobSchema.parse(formDataToCreateInput(formData));
    const supabase = await requireAdmin();

    const { data, error } = await supabase
      .from('jobs')
      .insert({
        ...input,
        source_type: 'manual',
        manual_override: true,
      })
      .select('id, job_id')
      .single();

    if (error || !data) {
      console.error('Errore creazione lavoro:', error);
      return { error: 'Non è stato possibile salvare il lavoro.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    return { success: true, jobId: data.id, publicJobId: data.job_id };
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'Dati non validi.' };
  }
}

export async function updateJobStatus(jobId: string, stato: string) {
  try {
    const input = UpdateJobStatusSchema.parse({ jobId, stato });
    const supabase = await requireAdmin();

    const { error } = await supabase
      .from('jobs')
      .update({ stato: input.stato, manual_override: true })
      .eq('id', input.jobId);

    if (error) {
      console.error('Errore aggiornamento stato lavoro:', error);
      return { error: 'Non è stato possibile aggiornare lo stato.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    revalidatePath(`/admin/jobs/${input.jobId}`);
    return { success: true };
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'Dati non validi.' };
  }
}

export async function updateJob(formData: FormData) {
  try {
    const input = UpdateJobSchema.parse({
      jobId: formData.get('jobId'),
      cliente: formData.get('cliente'),
      categoria: formData.get('categoria') || undefined,
      descrizione: formData.get('descrizione'),
      data_primo_contatto: formData.get('data_primo_contatto'),
      data_lavoro: formData.get('data_lavoro'),
      preventivo: formData.get('preventivo'),
      incassato: formData.get('incassato'),
      ore_lavoro: formData.get('ore_lavoro'),
      stato: formData.get('stato'),
      note: formData.get('note'),
    });
    const supabase = await requireAdmin();

    const { jobId, ...values } = input;
    const { data: saved, error } = await supabase
      .from('jobs')
      .update({
        cliente: values.cliente,
        categoria: values.categoria ?? null,
        descrizione: values.descrizione ?? null,
        data_primo_contatto: values.data_primo_contatto ?? null,
        data_lavoro: values.data_lavoro ?? null,
        preventivo: roundMoney(values.preventivo),
        incassato: roundMoney(values.incassato),
        ore_lavoro: roundMoney(values.ore_lavoro),
        stato: values.stato,
        note: values.note ?? null,
        manual_override: true,
      })
      .eq('id', jobId)
      .select('id, cliente, categoria, descrizione, data_primo_contatto, data_lavoro, preventivo, incassato, ore_lavoro, stato, note')
      .single();

    if (error || !saved) {
      console.error('Errore aggiornamento lavoro:', error);
      return { error: 'Non è stato possibile aggiornare il lavoro.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    revalidatePath(`/admin/jobs/${jobId}`);
    return { success: true, saved };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Dati non validi.' };
  }
}

export async function updateJobNote(jobId: string, note: string) {
  try {
    const input = UpdateJobNoteSchema.parse({ jobId, note });
    const supabase = await requireAdmin();
    const { error } = await supabase
      .from('jobs')
      .update({ note: input.note, manual_override: true })
      .eq('id', input.jobId);

    if (error) {
      console.error('Errore aggiornamento nota lavoro:', error);
      return { error: 'Non è stato possibile salvare la nota.' };
    }

    revalidatePath('/admin/jobs');
    revalidatePath(`/admin/jobs/${input.jobId}`);
    return { success: true };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Dati non validi.' };
  }
}

export async function searchJobCustomers(query: string) {
  try {
    const normalizedQuery = query.trim();
    if (normalizedQuery.length < 2) return { customers: [] };

    const supabase = await requireAdmin();
    const { data, error } = await supabase
      .from('jobs')
      .select('cliente')
      .is('deleted_at', null)
      .ilike('cliente', `${normalizedQuery}%`)
      .order('cliente')
      .limit(8);

    if (error) {
      console.error('Errore ricerca clienti:', error);
      return { error: 'Non è stato possibile cercare i clienti.' };
    }

    return { customers: [...new Set((data || []).map((item) => item.cliente))] };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Non è stato possibile cercare i clienti.' };
  }
}

export async function moveJobToTrash(jobId: string) {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase
      .from('jobs')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', jobId)
      .is('deleted_at', null);

    if (error) {
      console.error('Errore spostamento lavoro nel Cestino:', error);
      return { error: 'Non è stato possibile spostare il lavoro nel Cestino.' };
    }

    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    revalidatePath('/admin/jobs/trash');
    revalidatePath(`/admin/jobs/${jobId}`);
    return { success: true };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Non è stato possibile eliminare il lavoro.' };
  }
}

export async function restoreJob(jobId: string) {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from('jobs').update({ deleted_at: null }).eq('id', jobId);
    if (error) {
      console.error('Errore ripristino lavoro:', error);
      return { error: 'Non è stato possibile ripristinare il lavoro.' };
    }
    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    revalidatePath('/admin/jobs/trash');
    return { success: true };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Non è stato possibile ripristinare il lavoro.' };
  }
}

export async function permanentlyDeleteJob(jobId: string) {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from('jobs').delete().eq('id', jobId).not('deleted_at', 'is', null);
    if (error) {
      console.error('Errore eliminazione definitiva lavoro:', error);
      return { error: 'Non è stato possibile eliminare definitivamente il lavoro.' };
    }
    revalidatePath('/admin/jobs/trash');
    return { success: true };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Non è stato possibile eliminare definitivamente il lavoro.' };
  }
}

export async function createJobEvent(jobId: string, eventType: string, eventDate: string, note: string) {
  try {
    const input = CreateJobEventSchema.parse({ jobId, event_type: eventType, event_date: eventDate, note: note || undefined });
    const supabase = await requireAdmin();
    const { error } = await supabase.from('job_events').insert({
      job_id: input.jobId,
      event_type: input.event_type as never,
      event_date: input.event_date,
      note: input.note || null,
      source: 'manual',
      manual_override: true,
    });

    if (error) {
      console.error('Errore creazione evento lavoro:', error);
      return { error: 'Non è stato possibile aggiungere l’evento.' };
    }

    revalidatePath(`/admin/jobs/${input.jobId}`);
    return { success: true };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'Dati non validi.' };
  }
}

export async function importJobs(envelopeInput: unknown, selectedFingerprints: string[]) {
  try {
    const envelope = ImportEnvelopeSchema.parse(envelopeInput);
    const selected = new Set(selectedFingerprints);
    const candidates = envelope.jobs.filter((candidate) => selected.has(candidate.source_fingerprint));

    if (candidates.length === 0) {
      return { error: 'Seleziona almeno un lavoro da importare.' };
    }

    const supabase = await requireAdmin();
    const { error: batchError } = await supabase.from('import_batches').upsert({
      source_type: envelope.source_type,
      source_file: envelope.source_file,
      source_fingerprint: envelope.source_fingerprint,
      status: 'confermata',
      candidates_found: envelope.jobs.length,
      parser_version: 'standard-json',
      schema_version: envelope.schema_version,
      completed_at: new Date().toISOString(),
    }, { onConflict: 'source_type,source_fingerprint', ignoreDuplicates: true });

    if (batchError) {
      console.error('Errore import batch:', batchError);
      return { error: 'Non è stato possibile registrare l’importazione.' };
    }

    const { data: batch, error: batchReadError } = await supabase
      .from('import_batches')
      .select('id')
      .eq('source_type', envelope.source_type)
      .eq('source_fingerprint', envelope.source_fingerprint)
      .single();

    if (batchReadError || !batch) {
      return { error: 'Sessione di importazione non disponibile.' };
    }

    const fingerprints = candidates.map((candidate) => candidate.source_fingerprint);
    const { data: existingJobs, error: existingError } = await supabase
      .from('jobs')
      .select('id, source_type, source_file, source_fingerprint, manual_override')
      .eq('source_type', envelope.source_type)
      .in('source_fingerprint', fingerprints);

    if (existingError) {
      console.error('Errore controllo duplicati:', existingError);
      return { error: 'Non è stato possibile controllare i duplicati.' };
    }

    const existingByFingerprint = new Map((existingJobs || []).map((job) => [job.source_fingerprint, job]));
    const newCandidates = candidates.filter((candidate) => !existingByFingerprint.has(candidate.source_fingerprint));
    const updateCandidates = candidates.filter((candidate) => {
      const existing = existingByFingerprint.get(candidate.source_fingerprint);
      return Boolean(existing && !existing.manual_override);
    });
    const protectedDuplicates = candidates.length - newCandidates.length - updateCandidates.length;

    const toJobValues = (candidate: (typeof candidates)[number]) => ({
      cliente: candidate.cliente,
      categoria: candidate.categoria || null,
      descrizione: candidate.descrizione || null,
      data_primo_contatto: candidate.data_primo_contatto || null,
      data_lavoro: candidate.data_lavoro || null,
      preventivo: candidate.preventivo_euro ?? null,
      incassato: candidate.incassato_euro ?? null,
      materiali: candidate.materiali ? (candidate.materiali as unknown as Json) : null,
      ore_lavoro: candidate.ore_lavoro ?? null,
      stato: candidate.stato_suggerito || 'In attesa',
      note: candidate.note || null,
      source_type: candidate.source_type,
      source_file: candidate.source_file,
      source_fingerprint: candidate.source_fingerprint,
      source_reference: candidate.source_reference || null,
      import_batch_id: batch.id,
      confidence: candidate.confidence,
      manual_override: false,
    });

    if (newCandidates.length > 0) {
      const { error: insertError } = await supabase.from('jobs').insert(newCandidates.map(toJobValues));

      if (insertError) {
        console.error('Errore creazione lavori importati:', insertError);
        return { error: 'Non è stato possibile importare i lavori selezionati.' };
      }
    }

    const updateErrors = await Promise.all(updateCandidates.map(async (candidate) => {
      const existing = existingByFingerprint.get(candidate.source_fingerprint);
      if (!existing) return null;
      const { error } = await supabase.from('jobs').update(toJobValues(candidate)).eq('id', existing.id);
      return error;
    }));

    const updateError = updateErrors.find(Boolean);
    if (updateError) {
      console.error('Errore aggiornamento lavori importati:', updateError);
      return { error: 'Alcuni lavori esistenti non sono stati aggiornati.' };
    }

    await supabase.from('import_batches').update({
      candidates_imported: newCandidates.length + updateCandidates.length,
      duplicates_confirmed: protectedDuplicates,
    }).eq('id', batch.id);

    revalidatePath('/admin');
    revalidatePath('/admin/jobs');
    return { success: true, imported: newCandidates.length, updated: updateCandidates.length, duplicates: protectedDuplicates };
  } catch (error) {
    if (error instanceof Error) return { error: error.message };
    return { error: 'File di importazione non valido.' };
  }
}
