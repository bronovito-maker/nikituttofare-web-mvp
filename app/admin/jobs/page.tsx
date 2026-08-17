import { createAdminClient, createServerClient } from '@/lib/supabase-server';

import { JobsList } from '@/components/admin/jobs/jobs-list';
import { JOB_CATEGORIES, JOB_STATUSES, type JobCategory, type JobStatus } from '@/lib/types/jobs';

export const dynamic = 'force-dynamic';

type JobsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getFirstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function JobsPage({ searchParams }: Readonly<JobsPageProps>) {
  const params = await searchParams;
  const requestedStatus = getFirstParam(params.stato);
  const requestedCategory = getFirstParam(params.categoria);
  const requestedOrder = getFirstParam(params.ordine);
  const initialStatus = JOB_STATUSES.includes(requestedStatus as JobStatus) ? requestedStatus as JobStatus : 'Tutti';
  const initialCategory = JOB_CATEGORIES.includes(requestedCategory as JobCategory) ? requestedCategory as JobCategory : 'Tutte';
  const initialOrder = requestedOrder === 'asc' ? 'asc' : 'desc';
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .is('deleted_at', null)
    .order('data_lavoro', { ascending: initialOrder === 'asc', nullsFirst: false })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Errore caricamento lavori:', error);
    return <div className="p-6 text-sm text-destructive">Impossibile caricare i lavori.</div>;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <JobsList jobs={jobs || []} initialCategory={initialCategory} initialOrder={initialOrder} initialStatus={initialStatus} />
    </div>
  );
}
