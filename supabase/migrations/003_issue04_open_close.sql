-- Issue 04: instructor opens/closes a week's quiz (D-037), questions lock once opened (D-039),
-- transitions made atomic with conditional UPDATEs + a trigger (D-083).
-- Run once per Supabase project (dev AND test, D-078) after 002.

-- One-way state machine: draft -> open -> closed.
-- Existing topics start as 'draft' (nobody can take them until the instructor opens them).
ALTER TABLE public.topics
  ADD COLUMN status    text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'closed')),
  ADD COLUMN opened_at timestamptz,
  ADD COLUMN closed_at timestamptz,
  -- The timestamps must agree with the status: the DB rejects half-done transitions.
  ADD CONSTRAINT topics_status_times_chk CHECK (
    (status = 'draft'  AND opened_at IS NULL     AND closed_at IS NULL) OR
    (status = 'open'   AND opened_at IS NOT NULL AND closed_at IS NULL) OR
    (status = 'closed' AND opened_at IS NOT NULL AND closed_at IS NOT NULL)
  );

-- Lock (D-039): once a topic leaves 'draft', its questions and choices can't be inserted or changed.
-- A trigger, not just an API check, so a future route that forgets the check still can't do it.
-- DELETE is not blocked so that ON DELETE CASCADE (course/user removal, test cleanup) keeps working.
CREATE OR REPLACE FUNCTION public.reject_edit_after_open() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
  topic_status text;
BEGIN
  IF TG_TABLE_NAME = 'questions' THEN
    SELECT t.status INTO topic_status FROM public.topics t WHERE t.id = NEW.topic_id;
  ELSE -- choices
    SELECT t.status INTO topic_status
      FROM public.questions q JOIN public.topics t ON t.id = q.topic_id
     WHERE q.id = NEW.question_id;
  END IF;

  IF topic_status IS DISTINCT FROM 'draft' THEN
    -- Custom SQLSTATE so Express can map it to 409 without parsing the message.
    RAISE EXCEPTION 'Quiz has been opened; its questions are locked' USING ERRCODE = 'LK001';
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER questions_lock_after_open
  BEFORE INSERT OR UPDATE ON public.questions
  FOR EACH ROW EXECUTE FUNCTION public.reject_edit_after_open();

CREATE TRIGGER choices_lock_after_open
  BEFORE INSERT OR UPDATE ON public.choices
  FOR EACH ROW EXECUTE FUNCTION public.reject_edit_after_open();

-- Race: a student locks in at the same instant the instructor closes. Express checks "open" first,
-- but the check and the insert are two statements. This trigger re-checks inside the insert itself.
-- FOR SHARE makes the insert wait for an in-flight close (row lock), then see its result.
CREATE OR REPLACE FUNCTION public.reject_answer_unless_open() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
  topic_status text;
BEGIN
  SELECT t.status INTO topic_status
    FROM public.attempts a JOIN public.topics t ON t.id = a.topic_id
   WHERE a.id = NEW.attempt_id
     FOR SHARE OF t;
  IF topic_status IS DISTINCT FROM 'open' THEN
    RAISE EXCEPTION 'Quiz is not open' USING ERRCODE = 'LK002';
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER answers_only_while_open
  BEFORE INSERT ON public.answers
  FOR EACH ROW EXECUTE FUNCTION public.reject_answer_unless_open();
