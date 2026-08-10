import Link from 'next/link';

import { JobDetail } from '@/components/admin/jobs/job-detail';
import { createAdminClient, createServerClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const [{ data: job, error: jobError }, { data: events, error: eventsError }] = await Promise.all([
    supabase.from('jobs').select('*').eq('id', id).is('deleted_at', null).single(),
    supabase.from('job_events').select('*').eq('job_id', id).order('event_date', { ascending: false }),
  ]);

  if (jobError || !job) {
    return <div className="p-6"><p className="text-sm text-destructive">Lavoro non trovato.</p><Link href="/admin/jobs" className="mt-3 inline-block text-sm underline">Torna ai lavori</Link></div>;
  }

  if (eventsError) console.error('Errore caricamento timeline:', eventsError);

  return <div className="p-4 pt-16 md:p-8 md:pt-8"><JobDetail job={job} events={events || []} /></div>;
}
