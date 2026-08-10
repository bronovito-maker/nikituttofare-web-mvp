import Link from 'next/link';

import type { Job } from '@/lib/types/jobs';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}

function monthKey(value: string) {
  return value.slice(0, 7);
}

function formatShortDate(value: string | null) {
  if (!value) return 'Senza data';
  return new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: 'short' }).format(new Date(`${value}T00:00:00`));
}

function attentionLabel(status: Job['stato']) {
  if (status === 'Preventivo') return 'Seguire preventivo';
  if (status === 'In attesa') return 'Da programmare';
  if (status === 'Programmato') return 'Preparare intervento';
  return 'Aggiornare lavoro';
}

function DashboardHome({ jobs }: Readonly<{ jobs: Job[] }>) {
  const activeJobs = jobs.filter((job) => !['Completato', 'Rifiutato'].includes(job.stato));
  const dueJobs = activeJobs.slice(0, 6);
  const recentJobs = [...jobs].sort((left, right) => right.updated_at.localeCompare(left.updated_at)).slice(0, 6);
  const quotedTotal = jobs.reduce((total, job) => total + (job.preventivo || 0), 0);
  const collectedTotal = jobs.reduce((total, job) => total + (job.incassato || 0), 0);
  const openQuotes = jobs.filter((job) => job.stato === 'Preventivo').length;
  const activeCount = activeJobs.length;
  const balance = Math.max(0, quotedTotal - collectedTotal);

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Buongiorno, Niki</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">Cosa richiede attenzione?</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Una vista rapida dei lavori da seguire e delle ultime attività.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/jobs/new" className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">+ Nuovo lavoro</Link>
          <Link href="/admin/jobs" className="inline-flex h-11 items-center justify-center rounded-lg border bg-card px-4 text-sm font-medium transition hover:border-primary">Cerca lavoro</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Link href="/admin/jobs" className="rounded-xl border bg-card p-4 transition hover:border-primary"><p className="text-xs text-muted-foreground">Lavori attivi</p><p className="mt-2 text-2xl font-bold text-foreground">{activeCount}</p><p className="mt-1 text-xs text-muted-foreground">da seguire</p></Link>
        <Link href="/admin/jobs?stato=Preventivo" className="rounded-xl border bg-card p-4 transition hover:border-primary"><p className="text-xs text-muted-foreground">Preventivi aperti</p><p className="mt-2 text-2xl font-bold text-foreground">{openQuotes}</p><p className="mt-1 text-xs text-muted-foreground">in attesa di risposta</p></Link>
        <Link href="/admin/jobs" className="rounded-xl border bg-card p-4 transition hover:border-primary"><p className="text-xs text-muted-foreground">Da incassare</p><p className="mt-2 text-2xl font-bold text-foreground">{formatCurrency(balance)}</p><p className="mt-1 text-xs text-muted-foreground">saldo stimato</p></Link>
        <Link href="/admin/jobs?stato=Completato" className="rounded-xl border bg-card p-4 transition hover:border-primary"><p className="text-xs text-muted-foreground">Incassato totale</p><p className="mt-2 text-2xl font-bold text-foreground">{formatCurrency(collectedTotal)}</p><p className="mt-1 text-xs text-muted-foreground">storico lavori</p></Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <section className="rounded-2xl border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold">Da seguire oggi</h2><p className="mt-1 text-sm text-muted-foreground">Lavori attivi che richiedono un prossimo passo.</p></div><span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{dueJobs.length}</span></div>
          <div className="mt-5 divide-y">
            {dueJobs.map((job) => <Link key={job.id} href={`/admin/jobs/${job.id}`} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm text-primary">{job.cliente.trim().charAt(0).toUpperCase()}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{job.cliente}</span><span className="block truncate text-xs text-muted-foreground">{attentionLabel(job.stato)} · {job.descrizione || 'Descrizione mancante'}</span></span><span className="shrink-0 text-right text-xs text-muted-foreground">{formatShortDate(job.data_lavoro)}<span className="mt-1 block text-primary">→</span></span></Link>)}
            {dueJobs.length === 0 && <div className="rounded-xl border border-dashed p-6 text-center"><p className="text-sm font-medium">Tutto sotto controllo</p><p className="mt-1 text-xs text-muted-foreground">Non ci sono lavori attivi da seguire.</p></div>}
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold">Lavori recenti</h2><p className="mt-1 text-sm text-muted-foreground">Gli ultimi record modificati.</p></div><Link href="/admin/jobs" className="text-xs font-medium text-primary hover:underline">Vedi tutti →</Link></div>
          <div className="mt-5 divide-y">
            {recentJobs.map((job) => <Link key={job.id} href={`/admin/jobs/${job.id}`} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{job.cliente}</span><span className="block truncate text-xs text-muted-foreground">{job.descrizione || 'Descrizione mancante'}</span></span><span className="shrink-0 rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">{job.stato}</span></Link>)}
            {recentJobs.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">Nessun lavoro registrato.</p>}
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-semibold">Vuoi approfondire l’andamento?</p><p className="mt-1 text-sm text-muted-foreground">Medie, categorie e incassi mensili sono nella pagina statistiche.</p></div><Link href="/admin/statistics" className="inline-flex h-10 items-center justify-center rounded-lg border px-3 text-sm font-medium hover:border-primary">Apri statistiche →</Link></div>
    </div>
  );
}

export function JobsStatistics({ jobs, detailed = false }: Readonly<{ jobs: Job[]; detailed?: boolean }>) {
  if (!detailed) return <DashboardHome jobs={jobs} />;

  const completed = jobs.filter((job) => job.stato === 'Completato').length;
  const waiting = jobs.filter((job) => job.stato === 'In attesa').length;
  const quotes = jobs.filter((job) => job.stato === 'Preventivo').length;
  const rejected = jobs.filter((job) => job.stato === 'Rifiutato').length;
  const quotedTotal = jobs.reduce((total, job) => total + (job.preventivo || 0), 0);
  const collectedTotal = jobs.reduce((total, job) => total + (job.incassato || 0), 0);
  const quotedCount = jobs.filter((job) => job.preventivo !== null).length;
  const collectedCount = jobs.filter((job) => job.incassato !== null).length;

  const categoryMap = new Map<string, { count: number; quoted: number; collected: number }>();
  for (const job of jobs) {
    const category = job.categoria || 'Senza categoria';
    const current = categoryMap.get(category) || { count: 0, quoted: 0, collected: 0 };
    current.count += 1;
    current.quoted += job.preventivo || 0;
    current.collected += job.incassato || 0;
    categoryMap.set(category, current);
  }
  const categories = [...categoryMap.entries()].sort(([, left], [, right]) => right.count - left.count);
  const maxCategoryCount = Math.max(1, ...categories.map(([, value]) => value.count));

  const monthMap = new Map<string, { count: number; collected: number }>();
  for (const job of jobs) {
    const date = job.data_lavoro || job.created_at.slice(0, 10);
    const key = monthKey(date);
    const current = monthMap.get(key) || { count: 0, collected: 0 };
    current.count += 1;
    current.collected += job.incassato || 0;
    monthMap.set(key, current);
  }
  const months = [...monthMap.entries()].sort(([left], [right]) => left.localeCompare(right)).slice(-6);
  const maxMonthlyCollected = Math.max(1, ...months.map(([, value]) => value.collected));
  const metricCards: Array<{ label: string; value: string | number; href: string }> = [
    ['Lavori', jobs.length, '/admin/jobs'],
    ['Completati', completed, '/admin/jobs?stato=Completato'],
    ['In attesa', waiting, '/admin/jobs?stato=In%20attesa'],
    ['Preventivi', quotes, '/admin/jobs?stato=Preventivo'],
    ['Rifiutati', rejected, '/admin/jobs?stato=Rifiutato'],
    ['Preventivato', formatCurrency(quotedTotal), '/admin/jobs'],
    ['Incassato', formatCurrency(collectedTotal), '/admin/jobs'],
    ['Da incassare', formatCurrency(Math.max(0, quotedTotal - collectedTotal)), '/admin/jobs'],
  ].map(([label, value, href]) => ({ label: String(label), value, href: String(href) }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div><h1 className="text-3xl font-bold text-foreground">{detailed ? 'Statistiche' : 'Dashboard'}</h1><p className="text-sm text-muted-foreground">Una lettura rapida dello storico lavori ufficiale.</p></div>
        {!detailed && <Link href="/admin/statistics" className="text-sm text-primary hover:underline">Apri statistiche complete →</Link>}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metricCards.map(({ label, value, href }) => <Link key={label} href={href} className="rounded-xl border bg-card p-4 shadow-sm transition hover:border-primary"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-bold text-foreground">{value}</p></Link>)}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5 shadow-sm"><h2 className="font-semibold">Medie economiche</h2><div className="mt-4 grid grid-cols-2 gap-4"><div><p className="text-xs text-muted-foreground">Preventivo medio</p><p className="mt-1 text-xl font-semibold">{formatCurrency(quotedCount ? quotedTotal / quotedCount : 0)}</p></div><div><p className="text-xs text-muted-foreground">Incasso medio</p><p className="mt-1 text-xl font-semibold">{formatCurrency(collectedCount ? collectedTotal / collectedCount : 0)}</p></div></div></section>
        <section className="rounded-xl border bg-card p-5 shadow-sm"><h2 className="font-semibold">Lavori per categoria</h2><div className="mt-4 space-y-3">{categories.length === 0 && <p className="text-sm text-muted-foreground">Nessun dato disponibile.</p>}{categories.map(([category, value]) => <Link key={category} href={`/admin/jobs?categoria=${encodeURIComponent(category)}`} className="block"><div className="mb-1 flex justify-between text-sm"><span>{category}</span><span className="text-muted-foreground">{value.count}</span></div><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${(value.count / maxCategoryCount) * 100}%` }} /></div></Link>)}</div></section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5 shadow-sm"><h2 className="font-semibold">Valore per categoria</h2><div className="mt-4 space-y-3">{categories.map(([category, value]) => <div key={category} className="flex items-center justify-between gap-4 text-sm"><span className="truncate">{category}</span><span className="whitespace-nowrap text-muted-foreground">{formatCurrency(value.quoted)} / {formatCurrency(value.collected)}</span></div>)}</div></section>
        <section className="rounded-xl border bg-card p-5 shadow-sm"><h2 className="font-semibold">Andamento incassi</h2><div className="mt-4 space-y-3">{months.length === 0 && <p className="text-sm text-muted-foreground">Nessun dato disponibile.</p>}{months.map(([month, value]) => <div key={month}><div className="mb-1 flex justify-between text-sm"><span>{month}</span><span className="text-muted-foreground">{formatCurrency(value.collected)}</span></div><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-emerald-500" style={{ width: `${(value.collected / maxMonthlyCollected) * 100}%` }} /></div></div>)}</div></section>
      </div>
    </div>
  );
}
