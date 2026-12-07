import { expect, it } from 'vitest';
import type { User } from '@supabase/supabase-js';
import { isAuthorizedAdmin } from './admin-authorization';

it('requires a server-managed role or the verified owner account', () => {
  const ordinary: User = { id: 'user', aud: 'authenticated', created_at: '', app_metadata: {}, user_metadata: {} };
  expect(isAuthorizedAdmin(null)).toBe(false);
  expect(isAuthorizedAdmin({ ...ordinary, user_metadata: { role: 'admin' } })).toBe(false);
  expect(isAuthorizedAdmin({ ...ordinary, email: 'bronovito@gmail.com' })).toBe(false);
  expect(isAuthorizedAdmin({ ...ordinary, email: 'bronovito@gmail.com', email_confirmed_at: '2026-12-07' })).toBe(true);
  expect(isAuthorizedAdmin({ ...ordinary, app_metadata: { role: 'admin' } })).toBe(true);
});
