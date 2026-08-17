import { JobsStatistics } from '@/components/admin/jobs/jobs-statistics';
import { createAdminClient, createServerClient } from '@/lib/supabase-server';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  const { data: profile } = user
    ? await supabase.from('profiles').select('role').eq('id', user.id).single()
    : { data: null };

  // 🔒 SECURITY CHECK
  const isAdmin = profile?.role === 'admin' || user?.user_metadata?.role === 'admin' || user?.email === 'bronovito@gmail.com';

  if (!localAdminBypass && (error || !user || !isAdmin)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-4">
        <h1 className="text-4xl font-bold text-red-600">403 Forbidden</h1>
        <p className="text-muted-foreground">Accesso riservato all&apos;amministrazione.</p>
        <Button asChild variant="outline">
          <Link href="/">Torna alla Home</Link>
        </Button>
      </div>
    );
  }

  const { data: jobs, error: jobsError } = await supabase
    .from('jobs')
    .select('*')
    .is('deleted_at', null)
    .order('data_lavoro', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });

  if (jobsError) {
    console.error('Error fetching jobs:', jobsError);
  }

  return <div className="p-4 sm:p-6 lg:p-8"><JobsStatistics jobs={jobs || []} /></div>;
}
