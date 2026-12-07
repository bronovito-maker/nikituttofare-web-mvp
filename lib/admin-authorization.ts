import type { User } from '@supabase/supabase-js';

export function isAuthorizedAdmin(user: User | null | undefined): boolean {
  return Boolean(user && (
    user.app_metadata?.role === 'admin' ||
    (user.email_confirmed_at && user.email === 'bronovito@gmail.com')
  ));
}
