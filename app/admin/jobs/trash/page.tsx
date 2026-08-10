import Link from 'next/link';

import { TrashList } from '@/components/admin/jobs/trash-list';
import { createAdminClient, createServerClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export default async function JobsTrashPage() {
  const localAdminBypass = process.env.NODE_ENV === 'development' && process.env.NIKITUTTOFARE_LOCAL_ADMIN === 'true';
  const supabase = localAdminBypass ? createAdminClient() : await createServerClient();
  const { data: jobs, error } = await supabase.from('jobs').select('*').not('deleted_at', 'is', null).order('deleted_at', { ascending: false });
  if (error) return <div className="p-6 text-sm text-destructive">Impossibile caricare il Cestino.</div>;
  return <div className="space-y-4 p-4 pt-16 md:p-8 md:pt-8"><Link href="/admin/jobs" className="text-sm text-muted-foreground hover:text-foreground">← Torna ai lavori</Link><TrashList jobs={jobs || []} /></div>;
}
