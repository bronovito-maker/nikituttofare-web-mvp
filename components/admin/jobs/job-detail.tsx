'use client';

import { FormEvent, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { createJobEvent, moveJobToTrash, updateJob, updateJobStatus } from '@/lib/actions/jobs-actions';
import { JobsBackButton } from '@/components/admin/jobs/jobs-back-button';
import { readJobsNavigationState } from '@/lib/admin-jobs-navigation';
import { JOB_CATEGORIES, JOB_EVENT_TYPES, JOB_STATUSES, type Job, type JobEvent, type JobStatus } from '@/lib/types/jobs';

function formatCurrency(value: number | null) {
  if (value === null) return '—';
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value);
}

function formatDate(value: string | null) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('it-IT').format(new Date(`${value}T00:00:00`));
}

export function JobDetail({ job, events }: Readonly<{ job: Job; events: JobEvent[] }>) {
  const router = useRouter();
  const [cliente, setCliente] = useState(job.cliente);
  const [categoria, setCategoria] = useState(job.categoria || '');
  const [descrizione, setDescrizione] = useState(job.descrizione || '');
  const [dataPrimoContatto, setDataPrimoContatto] = useState(job.data_primo_contatto || '');
  const [dataLavoro, setDataLavoro] = useState(job.data_lavoro || '');
  const [preventivo, setPreventivo] = useState(job.preventivo?.toString() || '');
  const [incassato, setIncassato] = useState(job.incassato?.toString() || '');
  const [oreLavoro, setOreLavoro] = useState(job.ore_lavoro?.toString() || '');
  const [note, setNote] = useState(job.note || '');
  const [eventNote, setEventNote] = useState('');
  const [eventType, setEventType] = useState<(typeof JOB_EVENT_TYPES)[number]>('Nota di avanzamento');
  const [eventDate, setEventDate] = useState(new Date().toISOString().slice(0, 10));
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function run(action: () => Promise<{ success?: boolean; error?: string }>, successMessage: string) {
    setMessage(null);
    startTransition(async () => {
      const result = await action();
      setMessage(result.error || successMessage);
      if (result.success) router.refresh();
    });
  }

  function handleJobSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage(null);
    startTransition(async () => {
      const result = await updateJob(new FormData(form));
      if (result.error) {
        setMessage(result.error);
        return;
      }
      if (result.saved) {
        setCliente(result.saved.cliente);
        setCategoria(result.saved.categoria || '');
        setDescrizione(result.saved.descrizione || '');
        setDataPrimoContatto(result.saved.data_primo_contatto || '');
        setDataLavoro(result.saved.data_lavoro || '');
        setPreventivo(result.saved.preventivo?.toString() || '');
        setIncassato(result.saved.incassato?.toString() || '');
        setOreLavoro(result.saved.ore_lavoro?.toString() || '');
        setNote(result.saved.note || '');
      }
      setMessage('Dati del lavoro salvati.');
      router.refresh();
    });
  }

  function handleEventSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(async () => {
      const result = await createJobEvent(job.id, eventType, eventDate, eventNote);
      if (result.success) setEventNote('');
      return result;
    }, 'Evento aggiunto.');
  }

  function handleMoveToTrash() {
    if (!window.confirm(`Spostare nel Cestino il lavoro di ${job.cliente}? Potrai ripristinarlo dal Cestino.`)) return;
    setMessage(null);
    startTransition(async () => {
      const result = await moveJobToTrash(job.id);
      if (result.error) {
        setMessage(result.error);
        return;
      }
      const returnState = readJobsNavigationState();
      router.replace(returnState?.url || '/admin/jobs', { scroll: false });
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <JobsBackButton openedRoute={job.id} />
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">{job.job_id}</p>
          <h1 className="text-3xl font-bold text-foreground">{job.cliente}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{job.descrizione || 'Descrizione mancante'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={job.stato} onChange={(event) => run(() => updateJobStatus(job.id, event.target.value), 'Stato aggiornato.')} className="h-11 rounded-md border bg-card px-3 text-sm" aria-label="Stato del lavoro">
            {JOB_STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
          <button type="button" onClick={handleMoveToTrash} disabled={isPending} className="h-11 rounded-md border border-destructive/40 px-3 text-sm font-medium text-destructive disabled:opacity-60">Elimina</button>
        </div>
      </div>

      {message && <p className="rounded-md border bg-muted/30 px-3 py-2 text-sm text-muted-foreground">{message}</p>}
      {isPending && <p className="text-sm text-muted-foreground">Salvataggio…</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-4"><p className="text-xs text-muted-foreground">Preventivo</p><p className="mt-1 text-xl font-semibold">{formatCurrency(job.preventivo)}</p></div>
        <div className="rounded-xl border bg-card p-4"><p className="text-xs text-muted-foreground">Incassato</p><p className="mt-1 text-xl font-semibold">{formatCurrency(job.incassato)}</p></div>
        <div className="rounded-xl border bg-card p-4"><p className="text-xs text-muted-foreground">Data lavoro</p><p className="mt-1 text-xl font-semibold">{formatDate(job.data_lavoro)}</p></div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Timeline</h2><span className="text-xs text-muted-foreground">{events.length} eventi</span></div>
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="relative border-l-2 border-primary/30 pl-4">
                <p className="text-sm font-medium">{event.event_type}</p>
                <p className="text-xs text-muted-foreground">{formatDate(event.event_date)}</p>
                {event.note && <p className="mt-1 text-sm text-muted-foreground">{event.note}</p>}
              </div>
            ))}
            {events.length === 0 && <p className="text-sm text-muted-foreground">Nessun evento registrato.</p>}
          </div>
          <form onSubmit={handleEventSubmit} className="mt-6 space-y-3 border-t pt-5">
            <h3 className="text-sm font-semibold">Aggiungi evento</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <select value={eventType} onChange={(event) => setEventType(event.target.value as (typeof JOB_EVENT_TYPES)[number])} className="h-10 rounded-md border bg-background px-3 text-sm">{JOB_EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}</select>
              <input type="date" value={eventDate} onChange={(event) => setEventDate(event.target.value)} className="h-10 rounded-md border bg-background px-3 text-sm" />
            </div>
            <input value={eventNote} onChange={(event) => setEventNote(event.target.value)} placeholder="Nota opzionale" className="h-10 w-full rounded-md border bg-background px-3 text-sm" />
            <button type="submit" disabled={isPending} className="rounded-md border px-3 py-2 text-sm font-medium">Aggiungi evento</button>
          </form>
        </section>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-lg font-semibold">Modifica lavoro</h2>
          <form onSubmit={handleJobSubmit} className="mt-4 space-y-3">
            <input type="hidden" name="jobId" value={job.id} />
            <label className="block space-y-1 text-sm font-medium">Cliente<input name="cliente" value={cliente} onChange={(event) => setCliente(event.target.value)} maxLength={200} required className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm font-medium">Categoria<select name="categoria" value={categoria} onChange={(event) => setCategoria(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal"><option value="">Senza categoria</option>{JOB_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="space-y-1 text-sm font-medium">Stato<select name="stato" defaultValue={job.stato} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal">{JOB_STATUSES.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <label className="block space-y-1 text-sm font-medium">Descrizione<textarea name="descrizione" value={descrizione} onChange={(event) => setDescrizione(event.target.value)} rows={3} maxLength={2000} className="w-full rounded-md border bg-background px-3 py-2 text-sm font-normal" /></label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm font-medium">Primo contatto<input name="data_primo_contatto" type="date" value={dataPrimoContatto} onChange={(event) => setDataPrimoContatto(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
              <label className="space-y-1 text-sm font-medium">Data lavoro<input name="data_lavoro" type="date" value={dataLavoro} onChange={(event) => setDataLavoro(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
              <label className="space-y-1 text-sm font-medium">Preventivo<input name="preventivo" type="text" inputMode="decimal" value={preventivo} onChange={(event) => setPreventivo(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
              <label className="space-y-1 text-sm font-medium">Incassato<input name="incassato" type="text" inputMode="decimal" value={incassato} onChange={(event) => setIncassato(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
              <label className="space-y-1 text-sm font-medium">Ore lavoro<input name="ore_lavoro" type="text" inputMode="decimal" value={oreLavoro} onChange={(event) => setOreLavoro(event.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm font-normal" /></label>
            </div>
            <label className="block space-y-1 text-sm font-medium">Note<textarea name="note" value={note} onChange={(event) => setNote(event.target.value)} rows={5} maxLength={4000} placeholder="Aggiungi una nota utile..." className="w-full rounded-md border bg-background px-3 py-2 text-sm font-normal" /></label>
            <button type="submit" disabled={isPending} className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">{isPending ? 'Salvataggio…' : 'Salva modifiche'}</button>
          </form>
          <dl className="mt-6 space-y-3 border-t pt-5 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Categoria</dt><dd className="text-right">{job.categoria || '—'}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Primo contatto</dt><dd className="text-right">{formatDate(job.data_primo_contatto)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Origine</dt><dd className="max-w-[60%] truncate text-right">{job.source_file || 'Inserimento manuale'}</dd></div>
          </dl>
        </section>
      </div>
    </div>
  );
}
