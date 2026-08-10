-- Admin lavori NikiTuttoFare: fondazioni del dominio ufficiale.
-- Il parser WhatsApp produce candidati; questa migrazione crea solo i record ufficiali
-- e il tracciamento minimo delle importazioni.

CREATE TYPE public.job_status AS ENUM (
  'Preventivo',
  'In attesa',
  'Programmato',
  'In corso',
  'Completato',
  'Rifiutato'
);

CREATE TYPE public.job_category AS ENUM (
  'Cartongesso',
  'Muratura',
  'Elettrico',
  'Idraulica',
  'Tinteggiatura',
  'Serramenti',
  'Climatizzazione',
  'Automazione tapparelle',
  'Montaggio mobili',
  'Manutenzione',
  'Altro'
);

CREATE TYPE public.job_event_type AS ENUM (
  'Primo contatto',
  'Preventivo inviato',
  'Preventivo accettato',
  'Sopralluogo',
  'Lavoro programmato',
  'Lavoro iniziato',
  'Lavoro completato',
  'Pagamento ricevuto',
  'Nota di avanzamento'
);

CREATE TYPE public.import_batch_status AS ENUM (
  'caricata',
  'in_analisi',
  'pronta',
  'confermata',
  'scartata',
  'errore'
);

CREATE SEQUENCE public.jobs_job_id_seq AS bigint;

CREATE OR REPLACE FUNCTION public.next_job_id()
RETURNS text
LANGUAGE sql
VOLATILE
AS $$
  SELECT 'JOB-' || lpad(nextval('public.jobs_job_id_seq')::text, 4, '0');
$$;

CREATE TABLE public.import_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type text NOT NULL,
  source_file text NOT NULL,
  source_fingerprint text NOT NULL,
  status public.import_batch_status NOT NULL DEFAULT 'caricata',
  candidates_found integer,
  candidates_imported integer,
  duplicates_confirmed integer,
  parser_version text,
  schema_version integer,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  CONSTRAINT import_batches_counts_non_negative CHECK (
    coalesce(candidates_found, 0) >= 0
    AND coalesce(candidates_imported, 0) >= 0
    AND coalesce(duplicates_confirmed, 0) >= 0
  ),
  CONSTRAINT import_batches_source_fingerprint_unique UNIQUE (source_type, source_fingerprint)
);

CREATE TABLE public.jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id text NOT NULL UNIQUE DEFAULT public.next_job_id(),
  cliente text NOT NULL,
  categoria public.job_category,
  descrizione text,
  data_primo_contatto date,
  data_lavoro date,
  preventivo numeric(12, 2),
  incassato numeric(12, 2),
  materiali jsonb,
  ore_lavoro numeric(8, 2),
  stato public.job_status NOT NULL DEFAULT 'In attesa',
  note text,
  source_type text,
  source_file text,
  source_fingerprint text,
  source_reference text,
  import_batch_id uuid REFERENCES public.import_batches(id) ON DELETE SET NULL,
  confidence numeric(4, 3),
  manual_override boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT jobs_cliente_not_blank CHECK (length(btrim(cliente)) > 0),
  CONSTRAINT jobs_preventivo_non_negative CHECK (preventivo IS NULL OR preventivo >= 0),
  CONSTRAINT jobs_incassato_non_negative CHECK (incassato IS NULL OR incassato >= 0),
  CONSTRAINT jobs_ore_lavoro_non_negative CHECK (ore_lavoro IS NULL OR ore_lavoro >= 0),
  CONSTRAINT jobs_confidence_range CHECK (confidence IS NULL OR confidence BETWEEN 0 AND 1),
  CONSTRAINT jobs_materiali_array CHECK (materiali IS NULL OR jsonb_typeof(materiali) = 'array'),
  CONSTRAINT jobs_source_fingerprint_unique UNIQUE (source_type, source_file, source_fingerprint)
);

CREATE TABLE public.job_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  event_type public.job_event_type NOT NULL,
  event_date date NOT NULL,
  title text,
  note text,
  amount numeric(12, 2),
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'imported')),
  source_reference text,
  import_batch_id uuid REFERENCES public.import_batches(id) ON DELETE SET NULL,
  manual_override boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT job_events_amount_non_negative CHECK (amount IS NULL OR amount >= 0)
);

CREATE TABLE public.job_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  file_path text NOT NULL,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  label text,
  file_size bigint,
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'imported')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT job_attachments_file_size_non_negative CHECK (file_size IS NULL OR file_size >= 0)
);

CREATE INDEX jobs_data_lavoro_idx ON public.jobs (data_lavoro DESC NULLS LAST);
CREATE INDEX jobs_stato_idx ON public.jobs (stato);
CREATE INDEX jobs_categoria_idx ON public.jobs (categoria);
CREATE INDEX jobs_cliente_idx ON public.jobs (lower(cliente));
CREATE INDEX jobs_updated_at_idx ON public.jobs (updated_at DESC);
CREATE INDEX jobs_import_batch_idx ON public.jobs (import_batch_id);
CREATE INDEX job_events_job_date_idx ON public.job_events (job_id, event_date DESC);
CREATE INDEX job_events_import_batch_idx ON public.job_events (import_batch_id);
CREATE INDEX job_attachments_job_idx ON public.job_attachments (job_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.set_jobs_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER jobs_set_updated_at
  BEFORE UPDATE ON public.jobs
  FOR EACH ROW
  EXECUTE FUNCTION public.set_jobs_updated_at();

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_batches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage jobs"
  ON public.jobs
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can manage job events"
  ON public.job_events
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can manage job attachments"
  ON public.job_attachments
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can manage import batches"
  ON public.import_batches
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

INSERT INTO storage.buckets (id, name, public)
VALUES ('job-attachments', 'job-attachments', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Admins can read job attachments"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'job-attachments' AND public.is_admin());

CREATE POLICY "Admins can upload job attachments"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'job-attachments' AND public.is_admin());

CREATE POLICY "Admins can update job attachments"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'job-attachments' AND public.is_admin())
  WITH CHECK (bucket_id = 'job-attachments' AND public.is_admin());

CREATE POLICY "Admins can delete job attachments"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'job-attachments' AND public.is_admin());
