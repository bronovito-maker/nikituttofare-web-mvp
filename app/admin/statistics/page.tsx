import { JobsStatistics } from '@/components/admin/jobs/jobs-statistics';
import { createAdminClient, createServerClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export default async function StatisticsPage() {
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const { data: jobs, error } = await supabase.from('jobs').select('*').is('deleted_at', null).order('data_lavoro', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false });

  if (error) return <div className="p-6 text-sm text-destructive">Impossibile caricare le statistiche.</div>;

  return <div className="p-4 sm:p-6 lg:p-8"><JobsStatistics jobs={jobs || []} detailed /></div>;
}
