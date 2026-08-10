ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS deleted_at timestamptz;

CREATE INDEX IF NOT EXISTS jobs_deleted_at_idx
  ON public.jobs (deleted_at)
  WHERE deleted_at IS NOT NULL;

COMMENT ON COLUMN public.jobs.deleted_at IS
  'Soft delete timestamp. Null means the job is active; non-null means it is in the trash.';
