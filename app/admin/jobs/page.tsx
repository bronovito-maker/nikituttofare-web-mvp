import { createAdminClient, createServerClient } from '@/lib/supabase-server';

import { JobsList } from '@/components/admin/jobs/jobs-list';

export const dynamic = 'force-dynamic';

export default async function JobsPage() {
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .is('deleted_at', null)
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('Errore caricamento lavori:', error);
    return <div className="p-6 text-sm text-destructive">Impossibile caricare i lavori.</div>;
  }

  return <div className="p-4 pt-16 md:p-8 md:pt-8"><JobsList jobs={jobs || []} /></div>;
}
