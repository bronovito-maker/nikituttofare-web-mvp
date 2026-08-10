'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { permanentlyDeleteJob, restoreJob } from '@/lib/actions/jobs-actions';
import type { Job } from '@/lib/types/jobs';

function formatDate(value: string | null) {
  return value ? new Intl.DateTimeFormat('it-IT').format(new Date(value)) : '—';
}

export function TrashList({ jobs }: Readonly<{ jobs: Job[] }>) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(action: () => Promise<{ success?: boolean; error?: string }>) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (result.error) setError(result.error);
      else router.refresh();
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Cestino</h1>
        <p className="text-sm text-muted-foreground">I lavori eliminati restano recuperabili finché non li elimini definitivamente.</p>
      </div>
      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      {isPending && <p className="text-sm text-muted-foreground">Aggiornamento…</p>}
      <div className="space-y-3">
        {jobs.map((job) => (
          <article key={job.id} className="flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{job.cliente}</p>
              <p className="text-sm text-muted-foreground">{job.job_id} · {job.descrizione || 'Descrizione mancante'}</p>
              <p className="mt-1 text-xs text-muted-foreground">Spostato nel Cestino il {formatDate(job.deleted_at)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={isPending} onClick={() => run(() => restoreJob(job.id))} className="rounded-md border px-3 py-2 text-sm font-medium">Ripristina</button>
              <button type="button" disabled={isPending} onClick={() => { if (window.confirm(`Eliminare definitivamente il lavoro di ${job.cliente}? Questa azione non può essere annullata.`)) run(() => permanentlyDeleteJob(job.id)); }} className="rounded-md border border-destructive/40 px-3 py-2 text-sm font-medium text-destructive">Elimina definitivamente</button>
            </div>
          </article>
        ))}
      </div>
      {jobs.length === 0 && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">Il Cestino è vuoto.</p>}
    </div>
  );
}
