import { isAuthorizedAdmin } from '@/lib/admin-authorization';
import { createServerClient } from '@/lib/supabase-server';

export async function requireAdminSession() {
  const supabase = await createServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !isAuthorizedAdmin(user)) {
    throw new Error('Accesso riservato all’amministrazione');
  }
  return supabase;
}
