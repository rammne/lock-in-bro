-- Issue 01 schema. Run once per Supabase project (dev AND test, D-078) in the SQL editor.
-- Fresh project: run this file, then migrations/002_issue02_quiz.sql, then 003_issue04_open_close.sql (001 is only for old DBs).

-- 1) App profile per auth user. The role lives HERE, not in user_metadata:
--    user_metadata is writable by the user via supabase.auth.updateUser(), this table is not (RLS, no policies).
CREATE TABLE public.users (
  id     uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  u_role text NOT NULL DEFAULT 'student' CHECK (u_role IN ('student', 'instructor'))
);

-- 2) A course (class). Owner role is enforced in Express, not here (D-075).
CREATE TABLE public.courses (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  instructor_id uuid NOT NULL REFERENCES public.users (id) ON DELETE CASCADE,
  name          text NOT NULL,
  code          text NOT NULL UNIQUE,            -- e.g. "CS101" (D-076)
  join_code     varchar(10) NOT NULL UNIQUE,     -- what students type (D-074)
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- 3) Many-to-many students <-> courses. Composite PK = "join twice" is impossible at the DB level.
CREATE TABLE public.enrollments (
  course_id  uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.users (id) ON DELETE CASCADE,
  joined_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (course_id, user_id)
);
CREATE INDEX enrollments_user_id_idx ON public.enrollments (user_id); -- "my courses" lookup

-- 4) Every sign-up becomes a student automatically (D-025).
CREATE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.users (id) VALUES (new.id);
  RETURN new;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5) RLS on, zero policies: the browser (anon key) can't touch these tables at all.
--    Only Express (service role key) reads/writes them.
ALTER TABLE public.users       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Promote an instructor manually (D-025):
-- UPDATE public.users SET u_role = 'instructor'
-- WHERE id = (SELECT id FROM auth.users WHERE email = 'you@school.edu');
