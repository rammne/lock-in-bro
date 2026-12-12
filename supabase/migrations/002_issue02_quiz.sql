-- Issue 02: topics -> questions -> choices, plus attempts and answers (D-015).
-- Run once per Supabase project (dev AND test, D-078) after schema.sql.

-- One topic = one week of one course.
CREATE TABLE public.topics (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id  uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  week       smallint NOT NULL CHECK (week BETWEEN 1 AND 52),
  title      text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (course_id, week)                 -- also serves as the "topics of a course" index
);

CREATE TABLE public.questions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id   uuid NOT NULL REFERENCES public.topics (id) ON DELETE CASCADE,
  position   smallint NOT NULL,            -- 1..n, display order
  body       text NOT NULL,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')), -- sets the timer later (D-011)
  UNIQUE (topic_id, position)
);

CREATE TABLE public.choices (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES public.questions (id) ON DELETE CASCADE,
  position    smallint NOT NULL,           -- 1..4
  body        text NOT NULL,
  is_correct  boolean NOT NULL DEFAULT false, -- NEVER sent to students (D-036)
  UNIQUE (question_id, position)
);
-- Partial unique index: at most ONE correct choice per question, enforced by the DB.
-- ("at least one" is checked in Express before insert.)
CREATE UNIQUE INDEX choices_one_correct_idx ON public.choices (question_id) WHERE is_correct;

-- One attempt per student per topic; re-open resumes it (D-012, D-015).
CREATE TABLE public.attempts (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id     uuid NOT NULL REFERENCES public.topics (id) ON DELETE CASCADE,
  student_id   uuid NOT NULL REFERENCES public.users (id) ON DELETE CASCADE,
  status       text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'kicked_out', 'submitted')),
  started_at   timestamptz NOT NULL DEFAULT now(),
  submitted_at timestamptz,
  UNIQUE (topic_id, student_id)
);
CREATE INDEX attempts_student_id_idx ON public.attempts (student_id);

-- One answer per question per attempt. Status, not a stored score (D-005, D-014):
-- the score is COMPUTED from these rows, so revoke/exclude later just flips a status.
CREATE TABLE public.answers (
  attempt_id    uuid NOT NULL REFERENCES public.attempts (id) ON DELETE CASCADE,
  question_id   uuid NOT NULL REFERENCES public.questions (id) ON DELETE CASCADE,
  choice_id     uuid REFERENCES public.choices (id) ON DELETE CASCADE, -- null when excluded/skipped
  status        text NOT NULL CHECK (status IN ('correct', 'wrong', 'revoked', 'excluded')),
  time_taken_ms integer CHECK (time_taken_ms >= 0),
  answered_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (attempt_id, question_id)    -- "lock in twice" is impossible at the DB level
);

-- RLS on, zero policies: only Express (secret key) can read is_correct.
ALTER TABLE public.topics    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.choices   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attempts  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.answers   ENABLE ROW LEVEL SECURITY;
