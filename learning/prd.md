# PRD: Locked In Bro

> **Status: DRAFT, under review.** Built from `DECISIONS.md` (wins on conflict) + `REQUIREMENTS.md`.
> Markers: `⚠️ OPEN (D-0NN)` = decided-but-incomplete in the grill · `⚠️ NOT DISCUSSED` = never covered, must be answered before approval · `ASSUMPTION` = default I'm carrying, needs your confirmation.
> App name: "Locked In Bro" vs "Lock In Bro" is undecided (D-011, D-029).

## Departures from REQUIREMENTS.md (so you can see what changed)

| REQUIREMENTS.md said                                    | PRD says                                                 | Why                 |
| ------------------------------------------------------- | -------------------------------------------------------- | ------------------- |
| AI suggests 3-5 students by top-3 fastest answers       | Rotation (everyone, ~class/5 per week) + probe (flagged) | D-004, D-005, D-016 |
| Skip similar items for other students                   | Dropped for rotation; rotation is topic-level            | D-020               |
| Sure / not-sure before each answer                      | Removed from MVP                                         | D-021               |
| Instructor opens the quiz with a button                 | Fixed open/close schedule                                | D-010               |
| Students registered by instructor / student number      | Self-register via Supabase Auth, join by class code      | D-024               |
| Upload question banks                                   | In-app form, one question at a time                      | D-030               |
| AI overview names strongest/weakest + probing questions | Code computes all numbers; AI writes text only           | D-022               |

---

## 1. Problem statement

The instructor's exams are scenario-based (Bloom's Taxonomy), but students study by memorizing terms (high-school habit), so the failing rate is high. Students need to practice scenario-style questions from week 1, and the instructor needs a way to verify that a correct answer reflects real understanding rather than guessing or copying. (REQUIREMENTS.md, D-001)

## 2. Goals & non-goals

**Goals**

- G1. Weekly 10-item scenario MCQ quiz per topic (weeks 1-5, 50 items total), drawn from a mock of the real exam. (D-001)
- G2. Verify understanding through recitation: every student recites once (rotation); suspicious correct answers get probed. (D-004, D-005)
- G3. After week 5, each student sees a readiness % = 70% quiz + 30% recitation points. (D-001, D-007, D-026)
- G4. AI helps with recitation questions, a class overview note and a per-student weak-topic summary, never with grades or flags. (D-022)
- G5. Running app by **2026-12-14**; recitation question generation by **2026-12-19** (stretch limit). (D-002, D-022)

**Non-goals**

- N1. Sure / not-sure confidence rating (D-021).
- N2. Pass/fail "ready / not ready" cutoff; readiness is a percentage only (D-026).
- N3. Importing/parsing a question document; AI drafting the question bank (D-030, D-022).
- N4. AI grading of recitation or AI deciding flags/grades (D-022).
- N5. MCP integration and a hosted backend (post-MVP) (D-018, D-010). Local AI models are dropped: all AI goes through the OpenAI API (D-081).
- N6. Instructor score/grade overrides: stretch only (D-035).
- N7. Multiple instructors per class, instructor self-signup (D-025).

## 3. Users & user stories

**Instructor** (one, the developer; promoted manually, D-025). **Student** (15-30 per class, D-028).

| ID   | Story                                                                                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| US1  | As an instructor, I want to create a class and get a class code, so students can join.                                                                                                                             |
| US2  | As an instructor, I want to enter topics and questions (text, 4 choices, correct one, easy/medium/hard) through a form, so the question bank exists in the app.                                                    |
| US3  | As a student, I want to register, log in and join a class with a code, so I can access my quizzes.                                                                                                                 |
| US4  | As a student, I want to see each week as open / closed / done (+ score), so I know what to do.                                                                                                                     |
| US5  | As a student, I want to take the weekly quiz with a per-question timer, so it simulates exam pressure.                                                                                                             |
| US6  | As an instructor, I want quizzes to open and close on a schedule and students to be emailed when one opens.                                                                                                        |
| US7  | As an instructor, I want to re-open a quiz for a kicked-out student (the question they left on counts as wrong, and I can correct it later if they have a reason), so real connection problems are handled fairly. |
| US8  | As an instructor, I want a weekly recitation list (rotation + flagged), able to swap/add students, so I can verify understanding.                                                                                  |
| US9  | As an instructor, I want to grade rotation recitations 0-3 and record probe outcomes, so readiness reflects real understanding.                                                                                    |
| US10 | As an instructor, I want to mark a missed recitation as excused and see it under "makeup recitations".                                                                                                             |
| US11 | As an instructor, I want to see suspicious (too-fast) answers and a class overview with an AI note, so I know what to teach/probe.                                                                                 |
| US12 | As an instructor, I want AI-generated recitation questions that I can edit before use.                                                                                                                             |
| US13 | As a student, I want to see my readiness % after week 5 and an AI summary of my weak topics.                                                                                                                       |
| US14 | As an instructor, I want to remove students and re-admit them, without losing their data.                                                                                                                          |

## 4. Functional requirements (each testable)

- **FR1 Auth:** everyone registers/logs in via Supabase Auth; every sign-up is `student`; role stored where users cannot edit it; Express checks role on every instructor endpoint (D-024, D-025). _Test: a student token gets 403 on instructor routes._
- **FR2 Classes:** instructor creates a class; a code lets students join; one instructor per class; all sections share one class/question bank (D-015). Code is at most 6 characters; a student cannot leave on their own but can **request** to leave, and the instructor approves or declines (D-043). ⚠️ OPEN (D-043): can the code be regenerated?
- **FR3 Question bank:** instructor creates/edits topics (1 topic = 1 week, ~10 questions) and questions via form (D-030). Once a quiz has been opened, its questions and choices are **locked** (D-039). _Test: edit after open → rejected._ ⚠️ OPEN (D-039): no fix path for a mistaken question after opening.
- **FR4 Quiz open/close:** the instructor opens and closes each quiz **manually** (D-037). The fixed schedule is dropped (D-037a). Open/close must be atomic so a double click does nothing twice (D-028).
- **FR5 Student week view:** open / closed / done + score per week (D-002).
- **FR6 Taking a quiz:** server sends question text + choices only, never `is_correct` (D-036); each answer saved as made (D-028); per-question strict timer by difficulty (ASSUMPTION easy 45s / medium 75s / hard 120s, config, D-011); at zero the lock-in button is disabled and the student presses "Next question" (D-061); an unanswered or late question is wrong, and the server rejects late lock-ins even from a modified browser, accepting an answer that arrives up to 2 s after the limit as a hidden grace period for network delay, configurable (D-064) (the `quizSession` module owns this rule); no whole-quiz timer, only per-question timers (D-062); ASSUMPTION (D-061): the next timer starts when the student presses Next, and unanswered questions of a stalled attempt become wrong when the instructor closes the quiz; the **server clock** decides timeliness (D-028); answer time recorded. Lock-in does **not** reveal right/wrong; after the quiz is closed students see their right/wrong answers and score (D-038). _Test: review endpoint refuses while open._
- **FR7 Leaving mid-quiz:** warning; confirming kicks the student out (D-011).
- **FR8 Re-open:** instructor re-opens for one student; resume at next unanswered question with fresh timer; the question they left on is skipped; the skipped question is always marked **wrong** (timer, refresh, lost internet alike; no deduct tag, quiz stays out of 10) and the instructor can later edit that answer from wrong to correct if the student gives a reason (D-012, D-055); **no limit** on re-opens (D-044); every re-open is recorded as data (who, which quiz, which question, when) so repeated re-opens are visible to the instructor.
- **FR9 Scoring:** score = correct / graded answers; answer status ∈ {correct, wrong, revoked, excluded}; computed from answers, never stored (D-005, D-014). Missed quiz (late joiner) scores 0 and counts in the 50 (D-034); a missed quiz the instructor marks **excused** is excluded from the score (e.g. out of 40, D-053) and can be switched back by editing its status.
- **FR10 Suspicious flag:** after close, an answer is flagged if time < X% of its timer limit, ASSUMPTION X = 20%, config; plain code, not AI (D-016). Instructor sees all flags; only _correct_ flagged answers can be probed (D-017).
- **FR11 Rotation assignment:** each active student randomly assigned a week 1-5, group sizes differing by ≤1, stored in DB as scheduled rotation rows in `recitations` (D-057); random function injectable; late joiners only into upcoming weeks; instructor can swap (D-004, D-033, D-034). When a student leaves, their slot stays empty and others are not rebalanced (D-040).
- **FR12 Rotation recitation:** 3 questions on the week's topic (ASSUMPTION), graded 0-3 by instructor; points table 3→30, 2→18, 1→8, 0→0 in one place in code (D-007, D-042); accepted cost: a grade of 3 lifts almost everyone, by design. (D-019, D-020)
- **FR13 Probe recitation:** instructor may add a flagged correct answer at any time; student fails to defend → answer `revoked` (counts wrong); defends → no change; probe never changes recitation points (D-005). The instructor records a single pass/fail per probe by their own judgment (D-045); probe questions: 1-2 as a guide (ASSUMPTION, not enforced). ⚠️ OPEN (D-008): a flagged student whose rotation week is the same week.
- **FR14 Missed / excused:** missed rotation = 0; instructor may mark _excused_ → "makeup recitations" section; no penalty while pending (D-006). While the makeup is pending, readiness is shown as "pending" (D-046; ASSUMPTION: it replaces the whole number, quiz results stay visible).
- **FR15 Readiness:** after the week 5 quiz, `0.70 × quiz% + recitation points`, shown as % only (D-026). Worked example: 30/50, grade 3 → 0.70 × 60 + 30 = 72.
- **FR16 AI features** (D-018, D-022, D-081): (a) class overview note, (b) per-student weak-topic summary (both OpenAI API, from code-computed facts); (c) recitation question generation (OpenAI API, instructor edits before use). All three send anonymous data only: no names, emails, student numbers or ids. One function per feature so the provider is swappable; if the API fails, (a) and (b) show a fallback message. If generation fails, show an error and let the instructor type the questions manually (D-047).
- **FR17 Email:** one email to the class at the moment a scheduled quiz opens; none if the PC is off (D-023). Email is optional and best-effort: if sending fails, the quiz still opens, no retry (D-048). ⚠️ OPEN: email-sending service (chosen when slice 13 is built).
- **FR18 Membership:** a student requests to leave and the instructor approves/declines (D-043); leaving/removal is soft (status + date); data kept; rejoin only by instructor re-admission (D-031, D-032). A removed/left student can send a **rejoin request** that appears in the instructor's pending-requests list with leave requests; approval restores their old data (D-049). Enrollment status ∈ {active, leave_requested, left, removed, rejoin_requested}.
- **FR19 Stretch:** instructor override records for quiz score/recitation grade (separate records, D-035), including uploading an offline makeup quiz score for an excused quiz (D-053). In the MVP the developer keeps makeup scores in their own grade sheet.

## 5. Data model (D-015, D-031, D-035)

```
users(id, role)  ──<  classes(instructor_id)  ──<  topics(class_id, week)  ──<  questions(topic_id, difficulty)  ──<  choices(question_id, is_correct)
users >──< classes via enrollments(class_id, student_id, status, status_date)   UNIQUE(class_id, student_id)
attempts(student_id, topic_id, status in progress|kicked out|submitted|excused)   UNIQUE(student_id, topic_id)   -- excused = excluded from the score (D-053)
answers(attempt_id, question_id, choice_id, time_taken, status)   UNIQUE(attempt_id, question_id)
```

```
recitations(id, user_id, topic_id NULL→topics, answer_id NULL→answers, state scheduled|done|missed|excused, score 0-3 NULL (rotation, only when done), passed bool NULL (probe), created_at timestamptz)   -- one row = one session of one student (D-050, D-053); answer_id set = probe of that answer, empty = rotation; no isProbe column (D-051); a rotation row is created at assignment time with state=scheduled and topic_id set (answer_id empty); a probe row has answer_id set and topic_id empty; a CHECK enforces exactly one (D-057); instructor can edit state
recitation_questions(id, recitation_id, content)   -- each question belongs to exactly one recitation; never reused across students
reopen_events(id, attempt_id, left_on_question_id, reopened_by, reopened_at timestamptz)   -- one row per re-open, no limit (D-044, D-054); written in one transaction with the skipped answer's status
```

`recitations` has no `class_id`; the class comes through `topic_id` (rotation) or `answer_id` → question → topic (probe) (D-058); edits to `answers.status`, `recitations.state` and `attempts.status` simply overwrite the value, no history (D-056); flags are **computed** from `answers.time_taken` and the question's timer limit, no stored column (D-052); `reopen_events` is modeled (below, D-054); `overrides` (stretch). ⚠️ NOT DISCUSSED: where the student number is stored / unique; what a "term" is in the schema (new class per term?, D-015 note).

## 6. Architecture & modules (D-009, D-010, D-018, D-036, D-081)

- **Frontend:** React + TypeScript + Tailwind on Cloudflare. Talks to Supabase **only for Auth**; everything else goes through Express.
- **Backend:** Node/Express + TypeScript on the developer's PC (temporary), verifies Supabase tokens, uses the Supabase **service key** (backend `.env` only) to reach Postgres. Row-level security on, no student read access to correct-answer data.
- **Database/Auth:** hosted Supabase Postgres.
- **AI:** OpenAI API (overview, summary, recitation questions), each behind one function; key `OPENAI_API_KEY` only in the backend `.env`. Model: one large model from the free-token eligible list, set in `.env`: `OPENAI_MODEL=gpt-5.4`, `OPENAI_REASONING_EFFORT=none` (no reasoning model, so no hidden reasoning tokens eat the 250k free daily limit) (D-082). ⚠️ OPEN: monthly budget limit on the OpenAI account.
- **Reachability:** Cloudflare Tunnel (`cloudflared`) from the developer's PC exposes Express at a public HTTPS address (D-059). A named tunnel on the developer's own domain gives a fixed address (D-060); ASSUMPTION: the domain's DNS is managed by Cloudflare, to check when slice 1 starts.
- **Deep modules (proposed, for you to confirm):** `scoring` (pure: score, readiness, point table), `flags` (pure: suspicious rule), `rotation` (pure + injectable random), `quizSession` (timer, server clock, kick-out, re-open), `ai/` (one file per feature). Pure modules are what the unit tests target (D-027).
- **Data flow (quiz):** student → React → Express (auth + role check) → Postgres (save answer, check correctness server-side) → response.

## 7. Non-functional requirements

- **Scale:** 15-30 concurrent students per class; no batching (D-028).
- **Reliability:** each answer persisted immediately; a crash loses ≤1 answer; DB constraints prevent races (double submit, timer vs submit, re-open counter, double email) (D-028).
- **Security (D-036, D-025, D-065):** correct answers never sent to browser; role checked on the server on every instructor route; ownership checked on every student route (the server finds the attempt from the logged-in user and topic, not from a client-supplied id); server-side input validation (types, lengths, choice belongs to question, quiz is open); parameterized queries; secrets only in the backend `.env`; no student identifiers sent to OpenAI (D-018); login rate limiting left to Supabase Auth. ⚠️ OPEN (D-065): rate limiting on Express routes; exact input limits.
- **Availability:** known limit: down whenever the PC is off (D-010).
- **Performance:** a lock-in gets a response within **3 seconds** with 30 students submitting at once through the tunnel (D-063). ⚠️ NOT DISCUSSED: other numbers (quiz page load, readiness page); the lock-in number may be enough for the MVP.

## 8. Testing strategy (D-027)

- Unit tests: score with revoked/excluded answers, readiness, point table, suspicious rule, weekly rotation split (seeded random).
- API tests (Supertest): all routes, especially role checks and "no `is_correct` in the response".
- Stretch: React tests. Parked: end-to-end.
- Test database (D-066, D-067): the **full local Supabase stack** (Supabase CLI, in Docker), reset before each run, with the same CLI migrations used for the hosted project. Real Auth and row-level security mean role checks, ownership checks and the "students cannot read `is_correct`" rule can be tested for real. Cost: heavier setup and more RAM on the same PC that runs Express and the tunnel.
- Riskiest behaviors: server-enforced timer, re-open resume logic, score computation with mixed statuses.

## 9. 🎯 Tracer-bullet plan

**Slice 0 / walking skeleton (D-003):** instructor creates a class and one topic with 10 MCQs (form); a student registers, joins with the code, takes that topic's quiz, sees their score. Real login, real DB, real UI. No timer, AI, or email.

**Ordering principle (from D-002):** the earliest slices work alone; the last ones (email, overview/summary, AI recitation questions) can be dropped without breaking the rest. Riskiest first: deploy/reachability and the server-enforced timer.

| #   | Slice (one user-visible behavior, end to end)                                                                                                              | Goal                                                                                  | Decisions                         |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------- |
| 0a  | Register and log in; the instructor creates a class and gets a code; a student joins with the code and sees the class                                      | Prove auth, roles and the database work end to end                                    | D-003, D-009, D-024, D-025, D-043 |
| 0b  | The instructor adds a topic with 10 questions through the form; a student takes the quiz and sees the score                                                | Prove the quiz path, with `is_correct` never sent to the browser                      | D-003, D-015, D-030, D-036        |
| 1   | Students reach the real app from outside my PC                                                                                                             | Deploy: Cloudflare + Supabase + tunnel; a student on another device completes Slice 0 | D-010                             |
| 2   | Instructor opens/closes a quiz with a button; student sees each week as open / closed / done, and after close sees right/wrong answers + score             | Manual open/close + status + review                                                   | D-002, D-037a, D-038              |
| 3   | Quiz has a strict, server-enforced per-question timer; time per answer recorded                                                                            | Riskiest logic, early                                                                 | D-011, D-028                      |
| 4   | Leaving mid-quiz kicks the student out; instructor re-opens (no limit, every re-open recorded in `reopen_events`); the question they left on counts wrong  | Fairness for connection problems                                                      | D-011, D-012, D-044, D-054, D-055 |
| 4b  | Instructor corrects a skipped answer from wrong to correct, and marks a missed quiz excused (score out of 40)                                              | Instructor corrections                                                                | D-053, D-055, D-056               |
| 5   | Instructor sees suspicious answers (computed, not stored) after a quiz closes                                                                              | Flag rule on real data                                                                | D-016, D-017, D-052               |
| 6   | Instructor makes the random rotation assignment (creates scheduled rotation rows with `topic_id`); sees the weekly list, can swap and add flagged students | Recitation roster                                                                     | D-004, D-033, D-034, D-057        |
| 7   | Instructor grades a rotation recitation 0-3 (questions entered manually); `state` done / missed / excused; makeup list                                     | Recitation grading, no AI yet                                                         | D-005-D-007, D-019, D-053         |
| 8   | Instructor runs a probe on a flagged correct answer (`answer_id`); pass/fail; fail sets the answer to `revoked`                                            | Revoked state end to end                                                              | D-005, D-045, D-051               |
| 9   | After week 5, student sees readiness %                                                                                                                     | The headline feature                                                                  | D-007, D-026                      |
| 10  | Instructor sees the class overview (most-missed questions, popular wrong choices) with an AI note                                                          | AI text from code facts                                                               | D-022                             |
| 11  | Student sees an AI weak-topic summary with readiness                                                                                                       | Second AI feature                                                                     | D-022                             |
| 12  | Instructor clicks "generate" and gets editable recitation questions from the OpenAI API                                                                    | Needed by the first January recitation                                                | D-018, D-022, D-047, D-069        |
| 13  | Students get an email when the instructor presses "open"                                                                                                   | Droppable                                                                             | D-023, D-048                      |
| 14  | Leave/rejoin requests; instructor approves, declines, removes and re-admits; data preserved                                                                | Membership                                                                            | D-031, D-032, D-043, D-049        |
| S   | **Stretch:** score/grade override records; React tests                                                                                                     |                                                                                       | D-035, D-027                      |

**Deadlines (D-068, D-069):**

- **Before the first real quiz, 2026-12-19** (app target 2026-12-14): slices 0-5 (skeleton, deploy, open/close, timer, re-open, corrections, flags). ⚠️ NOT DISCUSSED: whether slice 4/4b are truly needed for the first quiz or can follow.
- **Before the first recitation, first week of January 2027** (exact day to confirm): slices 6, 7, 8 and 12.
- **After the week 5 quiz** (dates of weeks 3-5 not yet set): slices 9, 10, 11.
- **Droppable if time runs out:** 13 (email), 14 (membership beyond a simple remove).
- Week 2 quiz: 2026-12-26 or 12-28, otherwise 2027-01-04.

**Traceability (story → slice)**
US1, US3 → 0a · US2 → 0b · US4 → 2 · US5 → 3 · US6 → 2, 13 · US7 → 4, 4b · US8 → 6 · US9 → 7, 8 · US10 → 7 · US11 → 5, 10 · US12 → 12 · US13 → 9, 11 · US14 → 14

**Vertical-slice check (my pre-review findings)**

- Slice 0 was far bigger than ~3 h, so it is split (developer agreed): 0a (login, create class, join by code) and 0b (topic + questions form, take quiz, see score). Together they are the walking skeleton of D-003.
- Slice 1 (deploy) is infrastructure, but it is demoable (a student on another device) and de-risks the biggest assumption (D-010), so I kept it.
- Slices 3, 6, 7 and 14 are likely over 3 h; the developer chose to approve the plan as it stands and split them when the issues are made (`/learn-prd-issues`).

## 10. Out of scope / future

Sure/not-sure (D-021) · document import (D-030) · MCP (D-018) · hosted backend (D-010) · AI recitation grading · pass/fail cutoff (D-026) · offline makeup score upload and other overrides (stretch, D-035, D-053) · end-to-end tests (D-027) · app-scheduled quiz opening (the instructor presses "open", D-037a) · history of instructor edits (D-056) · a whole-quiz timer (D-062).

## 11. Open questions & risks

**Risks:**

- PC/internet is a single point of failure for the quiz window and the tunnel (D-010, D-028, D-059).
- About 24 days until the app target 2026-12-14, and 29 until the first quiz 2026-12-19, for a large scope (D-002, D-068). Slices 0-5 are the critical path; 13 and 14 can be dropped.
- OpenAI costs and rate limits: set a monthly spending limit on the account; on failure the instructor types questions (D-018, D-047).
- Timer values, the 20% threshold and the 2 s grace are guesses until real data (D-011, D-016, D-064).
- Heavy local setup (Supabase stack, Express, tunnel) on one PC (D-067).
- A grade of 3 lifts almost everyone's readiness, accepted by design (D-042).
- Without a re-open limit, only the instructor's attention stops deliberate refreshing (D-044, D-055).
  **Open, to decide when the slice is built:**
- Class code regeneration (FR2); fix path for a mistaken question after opening (FR3, D-039); flagged student whose rotation week is the same week (FR13); email service (FR17, D-048).
- Where the student number is stored; what a "term" is in the schema (D-015); exact input limits and rate limiting on Express routes (D-065); the exact dates of the first recitation and weeks 3-5 (D-068, D-069); whether slices 4/4b are needed for the first quiz.
  **Parked in PRD review:** what a student can see besides readiness % (own recitation grade, flagged answers, probe results): not decided. App name: "Locked In Bro" or "Lock In Bro" (D-029).
