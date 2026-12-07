-- Eseguire come operatore autorizzato nel SQL Editor dopo aver verificato
-- l'identità dell'utente e sostituito l'indirizzo di esempio.
BEGIN;

UPDATE auth.users
SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
WHERE email = 'admin@esempio.com' AND email_confirmed_at IS NOT NULL;

-- Mantiene compatibili i flussi legacy che leggono il ruolo dal profilo.
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  WHERE email = 'admin@esempio.com' AND email_confirmed_at IS NOT NULL
);

COMMIT;

SELECT id, email FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin';
