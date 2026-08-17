'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDeferredValue, useEffect, useEffectEvent, useMemo, useRef, useState, useTransition } from 'react';
import { CalendarDays, ChevronRight, Plus, Search, SlidersHorizontal, X } from 'lucide-react';

import { updateJobStatus } from '@/lib/actions/jobs-actions';
import { clearJobsNavigationDestination, readJobsNavigationState, SAVE_JOBS_NAVIGATION_EVENT, type JobsNavigationState, writeJobsNavigationState } from '@/lib/admin-jobs-navigation';
import { JOB_CATEGORIES, JOB_STATUSES, type Job, type JobCategory, type JobStatus } from '@/lib/types/jobs';

type StatusFilter = JobStatus | 'Tutti';
type CategoryFilter = JobCategory | 'Tutte';
type DateOrder = 'asc' | 'desc';

const STATUS_STYLES: Record<JobStatus, string> = {
  Preventivo: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300',
  'In attesa': 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300',
  Programmato: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300',
  'In corso': 'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300',
  Completato: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300',
  Rifiutato: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300',
};

function formatCurrency(value: number | null) {
  if (value === null) return '—';
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value);
}

function formatDate(value: string | null) {
  if (!value) return 'Da definire';
  return new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`));
}

function dateValue(value: string | null) {
  return value ? new Date(`${value}T00:00:00`).getTime() : null;
}

function compareByWorkDate(a: Job, b: Job, order: DateOrder) {
  const aDate = dateValue(a.data_lavoro);
  const bDate = dateValue(b.data_lavoro);
  if (aDate === null && bDate === null) return b.created_at.localeCompare(a.created_at);
  if (aDate === null) return 1;
  if (bDate === null) return -1;
  return order === 'desc' ? bDate - aDate : aDate - bDate;
}

function findVisibleJobElement(jobId: string) {
  return [...document.querySelectorAll<HTMLElement>('[data-job-id]')]
    .find((element) => element.dataset.jobId === jobId && element.offsetParent) || null;
}

type JobsListProps = {
  jobs: Job[];
  initialCategory: CategoryFilter;
  initialOrder: DateOrder;
  initialStatus: StatusFilter;
};

export function JobsList({ jobs, initialCategory, initialOrder, initialStatus }: Readonly<JobsListProps>) {
  const router = useRouter();
  const pathname = usePathname();
  const [jobRows, setJobRows] = useState(jobs);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [status, setStatus] = useState<StatusFilter>(initialStatus);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [order, setOrder] = useState<DateOrder>(initialOrder);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const pendingRestore = useRef<JobsNavigationState | null>(null);

  const statusCounts = useMemo(() => {
    const counts = Object.fromEntries(JOB_STATUSES.map((item) => [item, 0])) as Record<JobStatus, number>;
    jobRows.forEach((job) => { counts[job.stato] += 1; });
    return counts;
  }, [jobRows]);

  const filteredJobs = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLocaleLowerCase('it-IT');
    return jobRows
      .filter((job) => status === 'Tutti' || job.stato === status)
      .filter((job) => category === 'Tutte' || job.categoria === category)
      .filter((job) => !normalizedQuery || [job.job_id, job.cliente, job.categoria, job.descrizione, job.note, job.preventivo, job.incassato]
        .filter((value) => value !== null && value !== undefined)
        .some((value) => String(value).toLocaleLowerCase('it-IT').includes(normalizedQuery)))
      .sort((a, b) => compareByWorkDate(a, b, order));
  }, [category, deferredQuery, jobRows, order, status]);

  function saveNavigationPosition(openedRoute: string, preferredJobId?: string) {
    const tableContainer = document.querySelector<HTMLElement>('[data-jobs-scroll-container]');
    const pageContainer = document.querySelector<HTMLElement>('[data-admin-scroll-container]');
    const useTable = Boolean(tableContainer && tableContainer.offsetParent && tableContainer.scrollHeight > tableContainer.clientHeight);
    const scrollContainer = useTable ? tableContainer : pageContainer;
    if (!scrollContainer) return;

    const containerRect = scrollContainer.getBoundingClientRect();
    const visibleRows = [...document.querySelectorAll<HTMLElement>('[data-job-id]')]
      .filter((element) => element.offsetParent && element.getBoundingClientRect().bottom > containerRect.top + 1);
    const anchor = (preferredJobId && findVisibleJobElement(preferredJobId)) || visibleRows[0] || null;

    writeJobsNavigationState({
      anchorJobId: anchor?.dataset.jobId || null,
      anchorOffset: anchor ? anchor.getBoundingClientRect().top - containerRect.top : 0,
      category,
      openedRoute,
      order,
      query,
      savedAt: Date.now(),
      scrollTarget: useTable ? 'table' : 'page',
      scrollTop: scrollContainer.scrollTop,
      status,
      url: `${window.location.pathname}${window.location.search}`,
    });
  }

  const saveExternalNavigation = useEffectEvent((openedRoute: string) => {
    saveNavigationPosition(openedRoute);
  });

  useEffect(() => {
    const state = readJobsNavigationState();
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (state?.url === currentUrl) {
      pendingRestore.current = state;
      setQuery(state.query);
    }
    clearJobsNavigationDestination();

    function saveBeforeExternalNavigation(event: Event) {
      const openedRoute = (event as CustomEvent<{ openedRoute?: string }>).detail?.openedRoute || 'new';
      saveExternalNavigation(openedRoute);
    }

    window.addEventListener(SAVE_JOBS_NAVIGATION_EVENT, saveBeforeExternalNavigation);
    return () => window.removeEventListener(SAVE_JOBS_NAVIGATION_EVENT, saveBeforeExternalNavigation);
  }, []);

  useEffect(() => {
    const state = pendingRestore.current;
    if (!state || deferredQuery !== state.query) return;
    pendingRestore.current = null;

    const firstFrame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const scrollContainer = document.querySelector<HTMLElement>(state.scrollTarget === 'table' ? '[data-jobs-scroll-container]' : '[data-admin-scroll-container]');
        if (!scrollContainer) return;
        scrollContainer.scrollTop = state.scrollTop;
        const anchor = state.anchorJobId ? findVisibleJobElement(state.anchorJobId) : null;
        if (anchor) scrollContainer.scrollTop += anchor.getBoundingClientRect().top - scrollContainer.getBoundingClientRect().top - state.anchorOffset;
      });
    });
    return () => window.cancelAnimationFrame(firstFrame);
  }, [deferredQuery, filteredJobs.length]);

  function updateUrl(nextStatus: StatusFilter, nextCategory: CategoryFilter, nextOrder: DateOrder) {
    const params = new URLSearchParams();
    if (nextStatus !== 'Tutti') params.set('stato', nextStatus);
    if (nextCategory !== 'Tutte') params.set('categoria', nextCategory);
    if (nextOrder !== 'desc') params.set('ordine', nextOrder);
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }

  function changeStatusFilter(nextStatus: StatusFilter) {
    setStatus(nextStatus);
    updateUrl(nextStatus, category, order);
  }

  function changeCategory(nextCategory: CategoryFilter) {
    setCategory(nextCategory);
    updateUrl(status, nextCategory, order);
  }

  function changeOrder(nextOrder: DateOrder) {
    setOrder(nextOrder);
    updateUrl(status, category, nextOrder);
  }

  function resetFilters() {
    setQuery('');
    setStatus('Tutti');
    setCategory('Tutte');
    setOrder('desc');
    router.replace(pathname, { scroll: false });
  }

  function handleStatusChange(jobId: string, nextStatus: JobStatus) {
    const previousJobs = jobRows;
    setError(null);
    setJobRows((current) => current.map((job) => job.id === jobId ? { ...job, stato: nextStatus } : job));
    startTransition(async () => {
      const result = await updateJobStatus(jobId, nextStatus);
      if (result.error) {
        setJobRows(previousJobs);
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  const hasActiveFilters = query.length > 0 || status !== 'Tutti' || category !== 'Tutte' || order !== 'desc';

  return (
    <div className="mx-auto max-w-[1500px] space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Registro operativo</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Lavori</h1>
          <p className="mt-1 text-sm text-muted-foreground">Cerca, filtra e aggiorna ogni intervento.</p>
        </div>
        <Link href="/admin/jobs/new" onClick={() => saveNavigationPosition('new')} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Plus className="h-4 w-4" /> Nuovo lavoro
        </Link>
      </header>

      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm" aria-label="Filtri lavori">
        <div className="border-b p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground"><SlidersHorizontal className="h-4 w-4 text-primary" /> Filtra i lavori</div>
          <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(280px,1fr)_220px_220px]">
            <label className="relative block">
              <span className="sr-only">Cerca lavori</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cliente, descrizione, categoria, importo..." className="h-12 w-full rounded-xl border bg-background pl-10 pr-10 text-sm outline-none transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20" />
              {query && <button type="button" onClick={() => setQuery('')} className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Cancella ricerca"><X className="h-4 w-4" /></button>}
            </label>
            <label>
              <span className="sr-only">Categoria</span>
              <select value={category} onChange={(event) => changeCategory(event.target.value as CategoryFilter)} className="h-12 w-full rounded-xl border bg-background px-3 text-sm font-medium outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20">
                <option value="Tutte">Tutte le categorie</option>
                {JOB_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Ordina per data del lavoro</span>
              <select value={order} onChange={(event) => changeOrder(event.target.value as DateOrder)} className="h-12 w-full rounded-xl border bg-background px-3 text-sm font-medium outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20">
                <option value="desc">Data lavoro: più recenti</option>
                <option value="asc">Data lavoro: meno recenti</option>
              </select>
            </label>
          </div>
        </div>

        <div className="overflow-x-auto px-3 py-3 sm:px-5">
          <div className="flex min-w-max gap-2" role="group" aria-label="Filtra per stato">
            <button type="button" onClick={() => changeStatusFilter('Tutti')} aria-pressed={status === 'Tutti'} className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition ${status === 'Tutti' ? 'border-primary bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'}`}>Tutti <span className="ml-1 opacity-75">{jobRows.length}</span></button>
            {JOB_STATUSES.map((item) => <button key={item} type="button" onClick={() => changeStatusFilter(item)} aria-pressed={status === item} className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition ${status === item ? 'border-primary bg-primary text-primary-foreground' : `${STATUS_STYLES[item]} hover:brightness-95`}`}>{item} <span className="ml-1 opacity-75">{statusCounts[item]}</span></button>)}
          </div>
        </div>
      </section>

      <div className="flex min-h-9 flex-wrap items-center justify-between gap-2 text-sm">
        <p className="text-muted-foreground"><strong className="text-foreground">{filteredJobs.length}</strong> di {jobRows.length} lavori</p>
        {hasActiveFilters && <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-medium text-primary hover:bg-primary/10"><X className="h-4 w-4" /> Azzera filtri</button>}
      </div>

      {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
      {isPending && <p className="sr-only" aria-live="polite">Salvataggio dello stato in corso</p>}

      <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm lg:block">
        <div data-jobs-scroll-container className="max-h-[calc(100dvh-330px)] overflow-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="sticky top-0 z-10 border-b bg-muted/95 text-xs uppercase tracking-wide text-muted-foreground backdrop-blur">
              <tr><th className="px-5 py-4">Data lavoro</th><th className="px-5 py-4">Cliente e lavoro</th><th className="px-5 py-4">Categoria</th><th className="px-5 py-4">Preventivo</th><th className="px-5 py-4">Incassato</th><th className="px-5 py-4">Stato</th><th className="w-14 px-3 py-4"><span className="sr-only">Apri</span></th></tr>
            </thead>
            <tbody className="divide-y">
              {filteredJobs.map((job) => <tr key={job.id} data-job-id={job.id} className="group transition hover:bg-muted/35">
                <td className="whitespace-nowrap px-5 py-4"><span className="inline-flex items-center gap-2 font-semibold text-foreground"><CalendarDays className="h-4 w-4 text-primary" />{formatDate(job.data_lavoro)}</span></td>
                <td className="max-w-md px-5 py-4"><Link href={`/admin/jobs/${job.id}`} onClick={() => saveNavigationPosition(job.id, job.id)} className="font-semibold text-foreground hover:text-primary">{job.cliente}</Link><p className="mt-0.5 truncate text-xs text-muted-foreground">{job.job_id} · {job.descrizione || 'Descrizione mancante'}</p></td>
                <td className="px-5 py-4 text-muted-foreground">{job.categoria || '—'}</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">{formatCurrency(job.preventivo)}</td>
                <td className="whitespace-nowrap px-5 py-4 font-medium">{formatCurrency(job.incassato)}</td>
                <td className="px-5 py-4"><select value={job.stato} onChange={(event) => handleStatusChange(job.id, event.target.value as JobStatus)} disabled={isPending} className={`h-10 rounded-xl border px-3 text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring ${STATUS_STYLES[job.stato]}`} aria-label={`Stato di ${job.cliente}`}>{JOB_STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}</select></td>
                <td className="px-3 py-4"><Link href={`/admin/jobs/${job.id}`} onClick={() => saveNavigationPosition(job.id, job.id)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition group-hover:bg-background group-hover:text-primary" aria-label={`Apri lavoro di ${job.cliente}`}><ChevronRight className="h-5 w-5" /></Link></td>
              </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {filteredJobs.map((job) => <article key={job.id} data-job-id={job.id} className="rounded-2xl border bg-card p-4 shadow-sm transition active:scale-[0.995]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-semibold text-primary"><CalendarDays className="h-3.5 w-3.5" />{formatDate(job.data_lavoro)}</p><Link href={`/admin/jobs/${job.id}`} onClick={() => saveNavigationPosition(job.id, job.id)} className="mt-1 block truncate text-lg font-bold text-foreground">{job.cliente}</Link><p className="truncate text-xs text-muted-foreground">{job.job_id} · {job.categoria || 'Senza categoria'}</p></div>
            <Link href={`/admin/jobs/${job.id}`} onClick={() => saveNavigationPosition(job.id, job.id)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground" aria-label={`Apri lavoro di ${job.cliente}`}><ChevronRight className="h-5 w-5" /></Link>
          </div>
          <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">{job.descrizione || 'Descrizione mancante'}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-muted/45 p-3 text-xs text-muted-foreground"><span><strong className="block text-sm text-foreground">{formatCurrency(job.preventivo)}</strong>Preventivo</span><span><strong className="block text-sm text-foreground">{formatCurrency(job.incassato)}</strong>Incassato</span></div>
          <label className="mt-3 block"><span className="mb-1.5 block text-xs font-medium text-muted-foreground">Stato del lavoro</span><select value={job.stato} onChange={(event) => handleStatusChange(job.id, event.target.value as JobStatus)} disabled={isPending} className={`h-11 w-full rounded-xl border px-3 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring ${STATUS_STYLES[job.stato]}`}>{JOB_STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
        </article>)}
      </div>

      {filteredJobs.length === 0 && <div className="rounded-2xl border border-dashed bg-card px-6 py-12 text-center"><Search className="mx-auto h-8 w-8 text-muted-foreground" /><p className="mt-3 font-semibold text-foreground">Nessun lavoro trovato</p><p className="mt-1 text-sm text-muted-foreground">Prova a modificare la ricerca o ad azzerare i filtri.</p></div>}
    </div>
  );
}
