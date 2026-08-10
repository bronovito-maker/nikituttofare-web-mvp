'use client';

import Link from 'next/link';
import { useMemo, useState, useTransition } from 'react';

import { updateJobStatus } from '@/lib/actions/jobs-actions';
import { JOB_STATUSES, type Job, type JobStatus } from '@/lib/types/jobs';

function formatCurrency(value: number | null) {
  if (value === null) return '—';
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value);
}

function formatDate(value: string | null) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('it-IT').format(new Date(`${value}T00:00:00`));
}

export function JobsList({ jobs }: Readonly<{ jobs: Job[] }>) {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('it-IT');
    if (!normalizedQuery) return jobs;

    return jobs.filter((job) =>
      [job.job_id, job.cliente, job.categoria, job.descrizione, job.note, job.preventivo, job.incassato]
        .filter((value) => value !== null && value !== undefined)
        .some((value) => String(value).toLocaleLowerCase('it-IT').includes(normalizedQuery))
    );
  }, [jobs, query]);

  function handleStatusChange(jobId: string, stato: JobStatus) {
    setError(null);
    startTransition(async () => {
      const result = await updateJobStatus(jobId, stato);
      if (result.error) setError(result.error);
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Lavori</h1>
          <p className="text-sm text-muted-foreground">Il registro ufficiale degli interventi.</p>
        </div>
        <Link href="/admin/jobs/new" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Nuovo lavoro
        </Link>
      </div>

      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cerca cliente, descrizione, categoria, note o importo..."
          className="h-11 w-full rounded-md border bg-background px-3 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Cerca lavori"
        />
      </div>

      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {isPending && <p className="text-sm text-muted-foreground">Salvataggio…</p>}

      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-sm md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Lavoro</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Preventivo</th>
              <th className="px-4 py-3">Incassato</th>
              <th className="px-4 py-3">Stato</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredJobs.map((job) => (
              <tr key={job.id} className="hover:bg-muted/20">
                <td className="px-4 py-3">
                  <Link href={`/admin/jobs/${job.id}`} className="font-medium text-foreground hover:text-primary">
                    {job.cliente}
                  </Link>
                  <p className="text-xs text-muted-foreground">{job.job_id} · {job.descrizione || 'Descrizione mancante'}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{job.categoria || '—'}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(job.data_lavoro)}</td>
                <td className="px-4 py-3">{formatCurrency(job.preventivo)}</td>
                <td className="px-4 py-3">{formatCurrency(job.incassato)}</td>
                <td className="px-4 py-3">
                  <select value={job.stato} onChange={(event) => handleStatusChange(job.id, event.target.value as JobStatus)} className="rounded-md border bg-background px-2 py-1 text-xs" aria-label={`Stato di ${job.cliente}`}>
                    {JOB_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filteredJobs.map((job) => (
          <article key={job.id} className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link href={`/admin/jobs/${job.id}`} className="font-semibold text-foreground">{job.cliente}</Link>
                <p className="text-xs text-muted-foreground">{job.job_id} · {job.categoria || 'Senza categoria'}</p>
              </div>
              <select value={job.stato} onChange={(event) => handleStatusChange(job.id, event.target.value as JobStatus)} className="max-w-[130px] rounded-md border bg-background px-2 py-1 text-xs" aria-label={`Stato di ${job.cliente}`}>
                {JOB_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{job.descrizione || 'Descrizione mancante'}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <span><strong className="block text-foreground">{formatCurrency(job.preventivo)}</strong>Preventivo</span>
              <span><strong className="block text-foreground">{formatCurrency(job.incassato)}</strong>Incassato</span>
              <span><strong className="block text-foreground">{formatDate(job.data_lavoro)}</strong>Data</span>
            </div>
          </article>
        ))}
      </div>

      {filteredJobs.length === 0 && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">Nessun lavoro trovato.</p>}
    </div>
  );
}
