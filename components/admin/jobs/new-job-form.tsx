'use client';

import { FormEvent, useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { createJob, searchJobCustomers } from '@/lib/actions/jobs-actions';
import { markJobsNavigationDestination, readJobsNavigationState } from '@/lib/admin-jobs-navigation';
import { JOB_CATEGORIES, JOB_STATUSES } from '@/lib/types/jobs';

export function NewJobForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [cliente, setCliente] = useState('');
  const [customerSuggestions, setCustomerSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const query = cliente.trim();
    if (query.length < 2) {
      setCustomerSuggestions([]);
      return;
    }
    const timer = window.setTimeout(() => {
      void searchJobCustomers(query).then((result) => setCustomerSuggestions(result.customers || []));
    }, 180);
    return () => window.clearTimeout(timer);
  }, [cliente]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = event.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await createJob(formData);
      if (result.error) {
        setError(result.error);
        return;
      }
      if (result.jobId) {
        markJobsNavigationDestination(result.jobId);
        router.replace(`/admin/jobs/${result.jobId}`);
      }
    });
  }

  function handleCancel() {
    const state = readJobsNavigationState();
    if (state?.openedRoute === 'new') {
      router.back();
      return;
    }
    router.push(state?.url || '/admin/jobs', { scroll: false });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-card p-5 shadow-sm md:p-6">
      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

      <div className="grid gap-5 md:grid-cols-2">
        <div className="relative space-y-1.5 text-sm font-medium">
          <label htmlFor="new-job-client">Cliente *</label>
          <input id="new-job-client" name="cliente" value={cliente} onChange={(event) => { setCliente(event.target.value); setShowSuggestions(true); }} onFocus={() => setShowSuggestions(true)} onBlur={() => window.setTimeout(() => setShowSuggestions(false), 120)} required maxLength={200} className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" autoFocus autoComplete="off" />
          {showSuggestions && customerSuggestions.length > 0 && <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-md border bg-popover shadow-lg"><p className="border-b px-3 py-2 text-xs text-muted-foreground">Clienti esistenti</p>{customerSuggestions.map((suggestion) => <button key={suggestion} type="button" onMouseDown={() => { setCliente(suggestion); setShowSuggestions(false); }} className="block w-full px-3 py-2 text-left text-sm hover:bg-muted">{suggestion}</button>)}</div>}
        </div>
        <label className="space-y-1.5 text-sm font-medium">Stato<select name="stato" defaultValue="In attesa" className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">{JOB_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label>
        <label className="space-y-1.5 text-sm font-medium">Categoria<select name="categoria" defaultValue="" className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="">Seleziona categoria</option>{JOB_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className="space-y-1.5 text-sm font-medium">Data lavoro<input name="data_lavoro" type="date" className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
        <label className="space-y-1.5 text-sm font-medium">Preventivo<input name="preventivo" type="number" min="0" step="0.01" inputMode="decimal" className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
        <label className="space-y-1.5 text-sm font-medium">Incassato<input name="incassato" type="number" min="0" step="0.01" inputMode="decimal" className="mt-1.5 h-11 w-full rounded-md border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
      </div>

      <label className="block space-y-1.5 text-sm font-medium">Descrizione<textarea name="descrizione" rows={4} maxLength={2000} className="mt-1.5 w-full rounded-md border bg-background px-3 py-2 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
      <label className="block space-y-1.5 text-sm font-medium">Note<textarea name="note" rows={3} maxLength={4000} className="mt-1.5 w-full rounded-md border bg-background px-3 py-2 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={handleCancel} className="rounded-md border px-4 py-2 text-sm font-medium">Annulla</button>
        <button type="submit" disabled={isPending} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60">{isPending ? 'Salvataggio…' : 'Salva lavoro'}</button>
      </div>
    </form>
  );
}
