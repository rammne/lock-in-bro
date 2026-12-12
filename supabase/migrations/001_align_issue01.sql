-- Brings a DB created from the OLD Locked In Bro/schema.sql up to supabase/schema.sql.
-- Safe to re-run (IF NOT EXISTS everywhere).
ALTER TABLE public.courses     ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.courses     ALTER COLUMN join_code TYPE varchar(10);           -- D-074
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS joined_at timestamptz NOT NULL DEFAULT now();
CREATE INDEX IF NOT EXISTS enrollments_user_id_idx ON public.enrollments (user_id);
