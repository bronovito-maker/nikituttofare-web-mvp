'use client';

import { ChangeEvent, DragEvent, useMemo, useState, useTransition } from 'react';

import { importJobs } from '@/lib/actions/jobs-actions';
import { ImportEnvelopeSchema, type ImportEnvelope } from '@/lib/schemas/import';

export function ImportJobs() {
  const [envelope, setEnvelope] = useState<ImportEnvelope | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [skippedFiles, setSkippedFiles] = useState(0);
  const [isPending, startTransition] = useTransition();

  const allSelected = useMemo(() => Boolean(envelope && selected.length === envelope.jobs.length), [envelope, selected]);

  async function readFile(file: File) {
    setError(null);
    setResult(null);
    setSkippedFiles(0);
    try {
      let parsed: ImportEnvelope;
      if (file.name.toLowerCase().endsWith('.zip')) {
        const formData = new FormData();
        formData.set('file', file);
        const response = await fetch('/api/admin/jobs/analyze-zip', { method: 'POST', body: formData });
        const body = await response.json() as { envelope?: unknown; error?: string; skipped_files?: number };
        if (!response.ok || !body.envelope) throw new Error(body.error || 'Analisi ZIP non riuscita.');
        parsed = ImportEnvelopeSchema.parse(body.envelope);
        setSkippedFiles(body.skipped_files || 0);
      } else {
        parsed = ImportEnvelopeSchema.parse(JSON.parse(await file.text()));
      }
      setEnvelope(parsed);
      setSelected(parsed.jobs.map((job) => job.source_fingerprint));
    } catch (error) {
      setEnvelope(null);
      setSelected([]);
      setError(error instanceof Error ? error.message : 'File non valido o non conforme al contratto standard.');
    }
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void readFile(file);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) void readFile(file);
  }

  function toggleAll() {
    if (!envelope) return;
    setSelected(allSelected ? [] : envelope.jobs.map((job) => job.source_fingerprint));
  }

  function toggleCandidate(fingerprint: string) {
    setSelected((current) => current.includes(fingerprint) ? current.filter((item) => item !== fingerprint) : [...current, fingerprint]);
  }

  function handleImport() {
    if (!envelope) return;
    setError(null);
    setResult(null);
    startTransition(async () => {
      const response = await importJobs(envelope, selected);
      if (response.error) setError(response.error);
      if (response.success) setResult(`Importati ${response.imported} lavori, aggiornati ${response.updated || 0}. Duplicati protetti: ${response.duplicates}.`);
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Importa lavori</h1>
        <p className="mt-1 text-sm text-muted-foreground">Carica uno ZIP WhatsApp oppure il JSON standard prodotto dall’analizzatore.</p>
      </div>

      <label onDragOver={(event) => event.preventDefault()} onDrop={handleDrop} className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-card p-6 text-center hover:border-primary">
        <span className="font-medium">Trascina qui lo ZIP WhatsApp</span>
        <span className="mt-1 text-sm text-muted-foreground">oppure seleziona ZIP o JSON</span>
        <input type="file" accept="application/zip,.zip,application/json,.json" onChange={handleInput} className="sr-only" />
      </label>

      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {result && <p className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700">{result}</p>}

      {envelope && <section className="space-y-4 rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="font-semibold">Anteprima</h2><p className="text-sm text-muted-foreground">{envelope.source_file} · {envelope.jobs.length} lavori trovati{skippedFiles ? ` · ${skippedFiles} chat già importate ignorate` : ''}</p></div>
          <button type="button" onClick={toggleAll} className="text-sm text-primary">{allSelected ? 'Deseleziona tutti' : 'Seleziona tutti'}</button>
        </div>
        <div className="divide-y rounded-md border">
          {envelope.jobs.map((job) => <label key={job.source_fingerprint} className="flex cursor-pointer gap-3 p-3 hover:bg-muted/30"><input type="checkbox" checked={selected.includes(job.source_fingerprint)} onChange={() => toggleCandidate(job.source_fingerprint)} className="mt-1" /><span className="min-w-0"><strong className="block">{job.cliente}</strong><span className="block text-sm text-muted-foreground">{job.descrizione || 'Descrizione mancante'} · {job.categoria || 'Senza categoria'}</span>{job.warnings?.length ? <span className="mt-1 block text-xs text-amber-700">Da verificare: {job.warnings.join(', ')}</span> : null}</span></label>)}
        </div>
        <button type="button" disabled={isPending || selected.length === 0} onClick={handleImport} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60">{isPending ? 'Importazione…' : `Importa ${selected.length} lavori`}</button>
      </section>}
    </div>
  );
}
