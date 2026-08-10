-- Reset mirato della vecchia applicazione: il dominio ufficiale ora è jobs.
-- Restano profiles, jobs, job_events, job_attachments, import_batches,
-- Auth/Storage Supabase e le funzioni necessarie all'autenticazione Admin.

DROP VIEW IF EXISTS public.orphan_sessions_view;

DROP TABLE IF EXISTS public.technician_notifications CASCADE;
DROP TABLE IF EXISTS public.technician_assignment_tokens CASCADE;
DROP TABLE IF EXISTS public.assistant_project_memory CASCADE;
DROP TABLE IF EXISTS public.messages CASCADE;
DROP TABLE IF EXISTS public.job_inventory_usage CASCADE;
DROP TABLE IF EXISTS public.inventory_movements CASCADE;
DROP TABLE IF EXISTS public.inventory_items CASCADE;
DROP TABLE IF EXISTS public.customer_assets CASCADE;
DROP TABLE IF EXISTS public.user_assets CASCADE;
DROP TABLE IF EXISTS public.leads_recovery CASCADE;
DROP TABLE IF EXISTS public.leads CASCADE;
DROP TABLE IF EXISTS public.n8n_chat_histories CASCADE;
DROP TABLE IF EXISTS public.technician_applications CASCADE;
DROP TABLE IF EXISTS public.trusted_partners CASCADE;
DROP TABLE IF EXISTS public.thread_summaries CASCADE;
DROP TABLE IF EXISTS public.tickets CASCADE;

DROP FUNCTION IF EXISTS public.accept_technician_assignment(text, uuid);
DROP FUNCTION IF EXISTS public.add_loyalty_points();
DROP FUNCTION IF EXISTS public.generate_assignment_token(uuid, integer);
DROP FUNCTION IF EXISTS public.is_admin_or_technician();
DROP FUNCTION IF EXISTS public.update_inventory_quantity_on_usage();

DROP TYPE IF EXISTS public.recovery_status;
