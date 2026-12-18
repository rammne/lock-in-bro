# DECISIONS
_ADR-style log. Decisions are never silently edited; a changed decision gets a new entry that supersedes the old one. Format: see /learn-decide._

<!-- decisions-index:begin -->
| ID | Status | Type | Decision |
|---|---|---|---|
| D-001 | accepted |  | · scope · The idea (agreed) |
| D-002 | accepted |  | · scope · MVP boundary and deadline (agreed) |
| D-003 | accepted |  | · scope · Tracer bullet 0 (agreed) |
| D-004 | accepted |  | · arch · Recitation selection: split slots (Tier 2) |
| D-005 | accepted |  | · behavior · Two kinds of recitation: scheduled vs probe |
| D-006 | accepted |  | · behavior · Missed and excused rotation recitation |
| D-007 | accepted |  | · arch · Recitation grade to points: non-linear table (Tier 2) |
| D-008 | open |  | · open · Parked from grill round 1 |
| D-009 | accepted |  | · tech · Stack: React + Express + Supabase (Tier 1) |
| D-010 | accepted |  | · arch · Hosting: hybrid, backend and AI local for now (Tier 2) |
| D-011 | accepted |  | · behavior · Quiz timer and leaving mid-quiz |
| D-012 | accepted |  | · behavior · Re-opening a quiz for a student |
| D-013 | accepted |  | · behavior · Re-open limit and penalty |
| D-014 | accepted |  | · behavior · "No deduction" re-open means the skipped question is excluded |
| D-015 | accepted |  | · data · Core entities and relationships (first pass) |
| D-016 | accepted |  | · arch · "Suspicious" flag rule: fraction of the timer limit (Tier 2) |
| D-017 | accepted |  | · behavior · Visibility of flags vs. who can be probed |
| D-018 | accepted |  | · arch · AI provider: hosted API for recitation questions, local for the rest (Tier 2) |
| D-019 | accepted |  | · behavior · Rotation recitation challenges, probe recitation probes |
| D-020 | accepted |  | · behavior · Rotation questions are about the week's topic, not the student's own answers (Tier 2) |
| D-021 | accepted |  | · scope · Sure / not-sure confidence feature removed |
| D-022 | accepted |  | · arch · AI's role: generate text from facts computed by code |
| D-023 | accepted |  | · scope · Email notification: quiz-open only |
| D-024 | accepted |  | · behavior · Accounts: everyone logs in with Supabase Auth; students self-register and join by class code |
| D-025 | accepted |  | · arch · Instructor role assignment: manual promotion (Tier 2) |
| D-026 | accepted |  | · behavior · Readiness is shown as a percentage only (no pass/fail cutoff) |
| D-027 | accepted |  | · arch · Testing approach: unit tests plus API tests (Tier 2) |
| D-028 | accepted |  | · constraint · Scale and concurrency |
| D-029 | open |  | · open · Parked from grill rounds 3-4 |
| D-030 | accepted |  | · scope · Question bank input: manual form for the MVP |
| D-031 | accepted |  | · data · Leaving or removal is soft: keep the data, hide the student (Tier 2) |
| D-032 | accepted |  | · behavior · Rejoining after leaving or removal needs instructor approval |
| D-033 | accepted |  | · behavior · Rotation assignment is random and stored |
| D-034 | accepted |  | · behavior · Late joiners: upcoming weeks only, strict quizzes |
| D-035 | accepted |  | · behavior · Score overrides are separate records (stretch) |
| D-036 | accepted |  | · constraint · Correct answers never reach the browser |
| D-037 | accepted |  | · behavior · Instructor opens and closes the quiz manually |
| D-038 | accepted |  | · behavior · Answers are revealed only after the quiz closes |
| D-039 | accepted |  | · behavior · A quiz is locked once it has been opened |
| D-040 | accepted |  | · behavior · Leaving a rotation slot leaves it empty |
| D-042 | accepted |  | · behavior · Recitation point table confirmed (supersedes the values in D-007) |
| D-041 | resolved (d-042) |  | · open → resolved by D-042 · Recitation point table must be retuned |
| D-043 | accepted |  | · behavior · Class code and leaving a class |
| D-044 | accepted |  | · behavior · No limit on re-opens (supersedes the limit in D-013) |
| D-045 | accepted |  | · behavior · Probe outcome is the instructor's pass/fail judgment |
| D-046 | accepted |  | · behavior · Excused student's readiness shows "pending" |
| D-047 | accepted |  | · behavior · AI generation failure: error and manual entry |
| D-048 | accepted |  | · behavior · Quiz-open email is optional and best-effort |
| D-049 | accepted |  | · behavior · Rejoin is a request the instructor approves |
| D-050 | accepted |  | · data · Recitation tables: one session row, questions belong to one session |
| D-051 | accepted |  | · data · Flag lives on answers; probe points to its answer (refines D-050) |
| D-052 | accepted |  | · data · Suspicious flag is computed, not stored (resolves D-051 open point) |
| D-053 | accepted |  | · data · Recitation state, excused quiz, makeup score upload stays stretch |
| D-054 | accepted |  | · data · Re-opens are stored in a `reopen_events` table |
| D-055 | accepted |  | · behavior · A skipped question is always wrong; the instructor can correct it afterward (supersedes D-014 and the deduct tag of D-013) |
| D-056 | accepted |  | · data · Instructor edits overwrite; no history kept |
| D-057 | accepted |  | · data · Rotation week lives on `recitations.topic_id`; dropped from `enrollments` (supersedes the `ASSUMPTION` in D-033) |
| D-058 | accepted |  | · data · `recitations` has no `class_id` |
| D-059 | accepted |  | · arch · Reachability: Cloudflare Tunnel (Tier 2, resolves the tunnel-vs-LAN open point in D-010) |
| D-060 | accepted |  | · arch · The developer's own domain gives the tunnel a stable address (resolves the open point in D-059) |
| D-061 | accepted |  | · behavior · At zero the student presses "Next question" (changes the auto-advance in D-011) |
| D-062 | accepted |  | · behavior · No whole-quiz timer; only per-question timers |
| D-063 | accepted |  | · constraint · Performance target: lock-in responds within 3 seconds |
| D-064 | accepted |  | · behavior · 2-second grace period for late lock-ins (resolves the open point in D-063) |
| D-065 | accepted |  | · constraint · Security basics for the API |
| D-066 | accepted |  | · arch · Tests run against a local Postgres in Docker (Tier 2, resolves the test-database point in D-027) |
| D-067 | accepted |  | · arch · Tests run against the full local Supabase stack (supersedes the plain-Postgres assumption in D-066) |
| D-068 | accepted |  | · scope · Real quiz dates |
| D-069 | accepted |  | · scope · Recitation is at the next meeting; first recitation is in the first week of January (supersedes the 2026-12-19 date for recitation in D-002 and D-022) |
| D-070 | accepted |  | · arch · Repo layout: two sibling folders `client/` and `server/` (Tier 2) |
| D-071 | accepted |  | · data · How the `public.users` row is created at signup: DB trigger (Tier 2) |
| D-072 | accepted |  | · arch · Client auth error handling: wrapper functions throw (Tier 2) |
| D-073 | accepted (assumption, see below) |  | · arch · Token verification in Express: `supabase.auth.getClaims()` (Tier 2) |
| D-074 | accepted | data | Class code: up to 10 chars, format left to the developer (supersedes the 6-char limit in D-043) |
| D-075 | accepted | data | Course owner role: no DB CHECK; Express requireRole('instructor') enforces it (Tier 2) |
| D-076 | accepted | data | Course code stays UNIQUE (one course per code) |
| D-077 | accepted | tech | Server test runner: Vitest + supertest (Tier 2) |
| D-078 | accepted | tech | Server tests hit a real separate Supabase test project (admin-created users, real tokens) (Tier 2) |
| D-079 | accepted | arch | API contract: frontend matches backend (POST /courses {name,code}, POST /courses/join {join_code}, /me u_role); dev adds GET /courses |
| D-080 | accepted | scope | Frontend split: dev writes the data layer (api.ts, requests, responses, state wiring) at L1; AI supplies styling/markup snippets for dev to paste (Tier 2) |
| D-081 | accepted | arch | AI provider: OpenAI API for all three AI features; no local model (supersedes the local-model part of D-018 and "local AI" in D-022) |
| D-082 | accepted | tech | OpenAI model: one large model from the free-token (data sharing) eligible list for all three AI features, name in `.env` `OPENAI_MODEL` (resolves the model question in D-081) |
| D-083 | accepted | data | Quiz open/close: conditional UPDATE (WHERE status = expected) + DB trigger locking questions/choices once opened |
<!-- decisions-index:end -->

## D-001 · scope · The idea (agreed)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md)
- **Agreement:** Locked In Bro is an instructor-run web app. Students take a weekly 10-item quiz (weeks 1-5) drawn from the instructor's real scenario-based MCQ exam; the instructor follows each quiz with a recitation to verify understanding. After the week 5 quiz (50 items total) each student sees a readiness % (70% quiz, 30% recitation). AI helps pick/prepare recitation students, summarizes class results, and writes each student's weak-topic summary.

## D-002 · scope · MVP boundary and deadline (agreed)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md, clarified)
- **Agreement:** MVP includes: instructor creates classes and uploads/edits the question bank (50 MCQs, 10 per topic, topic = week); students join via class code (Google Classroom style), see per-week status (open / closed / done + score), and take the quiz with timer, per-question speed tracking, and readiness %. **Recitation is also in the MVP** (AI picks students, generates questions, instructor grades 0-3). Target: running project by **2026-12-14**; stretch limit **2026-12-19**.
- **Implication:** the scope is large for ~26 days, so the PRD must slice it so the earliest slices are demoable on their own and the latest slices (e.g. email, sure/not-sure, overview) can be dropped without breaking the rest.


## D-003 · scope · Tracer bullet 0 (agreed)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Agreement:** An instructor creates a class and adds one topic with 10 MCQs. A student joins with the class code, takes that topic's quiz, and sees their score. Real login, real database, real UI; no timer, AI, or email yet. This is slice 1 / issue 01.

## D-004 · arch · Recitation selection: split slots (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "AI's Role: Recitation", changed)
- **Context:** Readiness is 30% recitation, but a class of 30+ cannot all recite if the AI picks only 3-5 per quiz. Picking by suspicion alone leaves some students never verified.
- **Options considered:** A. fixed buckets (class split across 5 weeks, AI only writes questions) · B. greedy quota (rank unrecited students by suspicion, take top `ceil(remaining / weeks left)`) · C. split slots (each week: some slots for AI top-suspicion students, the rest from a coverage rotation).
- **Decision:** **C.** Each week the recitation list has (1) a coverage rotation of about class size / 5 students so everyone recites at least once across weeks 1-5, plus (2) AI-flagged suspicious students (fast answers on items they got right). The instructor can **swap** any picked student and can **add any flagged student at any time**, even one who has already recited or whose scheduled week is not yet up. The AI only suggests and flags; the instructor has the final say.
- **Cost accepted:** recitation sessions get longer (rotation plus flagged extras), and a student can recite more than once.
- **Open:** how multiple recitation grades per student combine into the 30% (see next entry once decided). Rotation rule for uneven class sizes and absent students is not yet decided.

## D-005 · behavior · Two kinds of recitation: scheduled vs probe
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Agreement:** There are two recitation kinds. (1) **Rotation (scheduled)** recitation is graded 0-3 and feeds the 30% recitation part of readiness. (2) **Probe** recitation (a student the AI flagged as suspicious, added by the instructor) does **not** change the recitation score. It only verifies the flagged item(s): if the student fails to defend the answer, their correct answer on that flagged item is **revoked and marked incorrect** (quiz score drops); if they defend it, the answer stands and nothing changes.
- **Implications:** each student has about one rotation grade, so the 30% is derived from that grade. An answer needs a "revoked" state, so the quiz score must be computed from answers, not stored as a fixed number. A student whose rotation week coincides with a flag needs a rule (open).
- **Open (not yet decided):** how a 0-3 rotation grade converts to the 30 points; what counts as "failed to defend" on a probe; behavior when a flagged student's rotation week is the same week.

## D-006 · behavior · Missed and excused rotation recitation
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Agreement:** A missed rotation recitation scores **0** for the recitation part (e.g. quiz 80%, recitation 0 gives 0.70 x 80 = 56% readiness). If the student has a reasonable excuse, the instructor can mark them **excused**, which moves them to a dedicated dashboard section ("makeup recitations") so the instructor can recite them later once available. Excused students are not penalized while pending.
- **Open:** what readiness shows for an excused student while the makeup is pending (hide the recitation part, or show "pending"); conversion of a 0-3 grade into the 30 points (not yet stated).

## D-007 · arch · Recitation grade to points: non-linear table (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Options considered:** 1. linear (grade / 3 x 30) · 2. non-linear custom table · 3. linear with instructor-adjustable weights.
- **Decision:** **Option 2, non-linear table.** Readiness = 0.70 x quiz% + recitation points, where recitation points come from a fixed table. `ASSUMPTION:` the table values are the example values I gave: 3 -> 30, 2 -> 24, 1 -> 12, 0 -> 0. The developer has chosen the approach but has not yet confirmed these exact numbers; confirm before the readiness slice is built. Table lives in one place in code so it is easy to change.
- **Cost accepted:** the computation is more complex and harder to explain to students than a linear rule.

## D-008 · open · Parked from grill round 1
- **Date:** 2026-11-18 · **Status:** open · **Source:** grill
- Confirm the exact 0-3 point table (D-007).
- Readiness display for an excused student while the makeup is pending (D-006).
- What counts as "failed to defend" for a probe (D-005).
- Rotation rule for uneven class sizes (e.g. 32 students / 5 weeks) and students who join late or miss a quiz (D-004).
- A flagged student whose rotation week is the same week (D-005).
- Not yet covered: data/schema, auth, tech stack, timer and sure/not-sure, the "suspicious" flag definition, email notifications, AI overview and readiness summary, testing, security, hosting.

## D-009 · tech · Stack: React + Express + Supabase (Tier 1)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "AI-integrated web application", stack added)
- **Options considered:** A. React (frontend) + Node/Express (API) + Supabase (Postgres + Auth) · B. React + Supabase only (RLS + Edge Functions) · C. Next.js + Supabase.
- **Decision:** **A.** TypeScript throughout, TailwindCSS for styling, Supabase Auth for login (Express verifies Supabase tokens). B was rejected by the developer because it hides the learning (logic in RLS/SQL instead of code they write). C was considered but rejected because the developer follows FullStackOpen (React + Express) and wants to learn the raw React/Express concepts rather than Next.js abstractions.
- **Cost accepted (discussed, developer chose A knowing it):** two deployments (frontend + backend), Supabase tokens must be verified manually in Express, and more initial setup than B or C. Developer may skip some CSS learning because of Tailwind (note for notes.md, not blocking).
- **Open:** hosting (D-010 pending) and how the AI is run (local model vs. hosted).

## D-010 · arch · Hosting: hybrid, backend and AI local for now (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md, clarified)
- **Context:** Students must use the app for the week 1 quiz. The AI is a local model, so it cannot be reached from a hosted backend.
- **Decision:** Frontend on Cloudflare, database and auth on hosted Supabase, **Express backend and the AI run on the developer's own machine, temporarily**. The quiz is **scheduled** (fixed open and close time, end of each week), so the developer starts the server only for the quiz window and while the AI finishes its tasks. `ASSUMPTION:` students reach the local backend through a tunnel (e.g. Cloudflare Tunnel) or the campus network; the method is not yet chosen.
- **Cost accepted:** the quiz and all AI features are unavailable whenever the developer's PC is off or offline; the quiz window depends on the PC staying on and connected.
- **Changes REQUIREMENTS.md:** the quiz is opened on a fixed schedule (open and close time), not only by the instructor pressing a button. Whether the instructor can also open/close it manually is not yet decided.
- **Open:** tunnel vs LAN; what happens to answers if the backend dies mid-quiz; later move to hosted backend (Render/Railway) + hosted AI.

## D-011 · behavior · Quiz timer and leaving mid-quiz
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "timer for each quiz", clarified)
- **Agreement:** Each question has a **strict timer** based on a difficulty tag (easy / medium / hard) set by the instructor per question. When it reaches zero the quiz moves to the next question and the unanswered question is marked **wrong** (the student must "lock in" an answer in time). The app tracks answer time per question. If a student refreshes or leaves mid-quiz they get a warning; if they confirm, they are **kicked out** of the quiz. The instructor can **re-open the quiz for a specific student** when the reason is reasonable (e.g. internet problems).
- **ASSUMPTION:** ideal time per difficulty is unknown to the developer. Starting defaults (to be tuned from real data): easy 45s, medium 75s, hard 120s, stored as configuration, not hard-coded in many places.
- **Open:** whole-quiz timer (developer said "both" but only described per-question; total may simply be the sum of the question timers); what re-open does (resume vs restart, fresh timer); rule for what is saved when kicked out; the timer must be enforced by the server, not only the browser.
- **Naming:** developer said the app name should perhaps be "Lock In Bro" instead of "Locked In Bro"; not final. Parked as a naming detail.

## D-012 · behavior · Re-opening a quiz for a student
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Agreement:** When the instructor re-opens a quiz for a kicked-out student, the student **resumes at the next unanswered question** (earlier answers are kept) with a **fresh timer**. Re-opens are **limited per student** and carry a **penalty** (to deter refreshing on purpose to look at questions).
- **ASSUMPTION:** the question the student was on when kicked out is treated as seen and marked wrong, so they resume at the following one (resume at 7 if they left on 6). Without this, refreshing would give a free look at a question.
- **Cost accepted:** the rules are stricter on students who have real connection problems.
- **Open:** the limit (how many re-opens per quiz or per term) and the penalty (score deduction, flag, or lower weight); both not yet specified. Penalties should be recorded as data (so the instructor can see who was re-opened).

## D-013 · behavior · Re-open limit and penalty
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (refines D-012)
- **Agreement:** The re-open limit is **per student per term**. The penalty is a **1-point deduction** on that quiz, which comes from the question the student was on when they left: it is skipped (they resume at the next item) and counts as wrong. Before re-opening, the instructor **tags whether to deduct points or not** for that student.
- **ASSUMPTION:** `deduct = no` means the skipped question is NOT marked wrong; the student gets that question again with a fresh timer. Needs confirmation.
- **Open:** the number of re-opens allowed per term (`ASSUMPTION` default 2, to be confirmed).

## D-014 · behavior · "No deduction" re-open means the skipped question is excluded
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (resolves the ASSUMPTION in D-013)
- **Decision:** On a re-open tagged **no deduction**, the question the student was on is **skipped and excluded from their score** (that quiz is graded out of 9, not 10). On a re-open tagged **deduct**, it is marked wrong (graded out of 10). Either way the student resumes at the next question with a fresh timer.
- **Implication:** scores must be computed as correct / graded questions, not correct / 10 or correct / 50; each answer needs a status (correct, wrong, revoked, excluded). The 50-question readiness total can be fewer than 50 for some students.

## D-015 · data · Core entities and relationships (first pass)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Decision:**
  - `users` (role: instructor | student; identity from Supabase Auth).
  - `classes`: each has **one instructor** (`instructor_id`, one-to-many). All sections of a course live under **one class** and share the same question bank.
  - `enrollments`: junction between students and classes (many-to-many).
  - `topics`: belong to **one class** (`class_id`, one-to-many). One topic = one week; about 10 questions.
  - `questions`: belong to one topic (`topic_id`), carry a difficulty tag (easy/medium/hard) that sets the timer (D-011).
  - `choices`: belong to one question (`question_id`), 4 per question, one correct.
  - `attempts`: one student's try at one topic's quiz; **one attempt per student per topic** (unique constraint). Re-opening **resumes the same attempt** (D-012) rather than creating a new one, and the attempt records its status (in progress, kicked out, submitted).
  - `answers`: belong to an attempt and a question; hold the chosen choice, time taken, and a status (correct, wrong, revoked, excluded per D-005/D-014).
- **Not yet modeled:** recitations (rotation and probe), flags for suspicious answers, re-open events and the per-term count (D-013), excused/makeup state (D-006), sure/not-sure.
- **Note:** a new term probably needs a new class (or a copy of the old one); not decided.

## D-016 · arch · "Suspicious" flag rule: fraction of the timer limit (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "AI's Role: Recitation", changed)
- **Options considered:** A. below X% of the class median for the item · B. below X% of the item's timer limit · C. both A and B.
- **Decision:** **B.** An answer is flagged as suspicious if its time is below X% of that question's timer limit (the limit comes from the easy/medium/hard tag, D-011). It is plain code/SQL computed after the quiz closes, **not an AI judgment**. The class median was rejected partly because if most of the class guesses or shares answers, the median is itself fast and the rule stops catching anything.
- **ASSUMPTION:** X = 20% (e.g. under 24s on a 120s hard question). To be tuned from real data; stored as configuration.
- **Cost accepted (discussed):** the rule ignores how hard the item turned out to be in practice, and the percentage needs tuning.
- **Open:** whether fast *wrong* answers are flagged for probes (probes only revoke correct answers, D-005) or only shown in the overview.

## D-017 · behavior · Visibility of flags vs. who can be probed
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (resolves the open point in D-016)
- **Agreement:** The instructor sees **all** suspicious answers (fast correct and fast wrong) on the dashboard. A **probe recitation** can only be run for a **correct** flagged answer, since a probe's only effect is to confirm or revoke that answer (D-005). Fast wrong answers are informational.

## D-018 · arch · AI provider: hosted API for recitation questions, local for the rest (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "AI's Role", refined)
- **Options considered:** 1. all local behind a swappable function · 2. recitation questions on a hosted API (direct), overview and readiness summary local · 3. MCP exposing the app to a hosted model (e.g. Gemini).
- **Decision:** **Option 2.** Recitation question generation calls a hosted model API directly from the Express backend (`ASSUMPTION:` OpenAI, since the developer already has a key; Gemini is an alternative). The class overview and per-student readiness summary use the local model. All AI calls go through **one function per feature** so the provider can be swapped by changing one file. MCP is deferred until after the MVP.
- **Why it is acceptable:** the question bank is a **mock exam**, not the real exam, so sending question text to a hosted model does not leak the actual exam (developer's statement).
- **Rules:** never send student names, emails or identifiers to a hosted API (use anonymous ids or none); the API key lives only in the backend `.env`, never in the React code; the instructor can edit every generated recitation question before use (developer's rule).
- **Cost accepted (discussed):** free-tier limits are unknown and may not be enough; the hosted provider may use sent data for training depending on the account setting, so student answer patterns should stay anonymous.
- **Open:** confirm the actual free-tier limits in the OpenAI dashboard; fallback if the hosted API fails or the limit is hit.

## D-019 · behavior · Rotation recitation challenges, probe recitation probes
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "Recitation", changed)
- **Agreement:** The two recitation kinds are **different in purpose and in questions**. A **rotation** recitation **challenges** the student on the week's topic (graded 0-3, feeds the 30%, D-005/D-007). A **probe** recitation **probes** a specific flagged correct answer (confirm or revoke, D-005). The developer is unsure about the number of questions per student and thinks 2 or 3.
- **ASSUMPTION:** rotation recitation = **3 questions**, each right or wrong, so the 0-3 grade equals the number answered correctly. A probe = 1-2 questions per flagged answer. To be confirmed.
- **Open:** what the rotation challenge is about (the topic in general, or tied to the student's own answers); the number of probe questions; the "skip similar items so other students don't get the same question" rule from REQUIREMENTS.md (to be reconciled with rotation, since challenges may not depend on a student's own correct items).

## D-020 · behavior · Rotation questions are about the week's topic, not the student's own answers (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "skip similar items", changed)
- **Options considered:** (a) general scenario questions on the week's topic, same style for every rotation student · (b) built from each student's own answers (weakest or fastest items).
- **Decision:** **(a).** Rotation recitation questions come from the week's topic, in the style of the instructor's exam. Option (b) is covered by the probe recitation (D-019), so it is not needed here. The "skip items other students already got right" rule from REQUIREMENTS.md therefore no longer applies to rotation recitation.
- **Cost noted (discussed in the grill, not stated by the developer):** because questions are not tied to a student's own items, rotation students recite on different days and could share the questions. Mitigation to decide later: generate a pool of different questions per topic, or vary the question per student.
- **Open:** the mitigation above; whether probe questions still need a "skip duplicates" rule.

## D-021 · scope · Sure / not-sure confidence feature removed
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "sure / not sure", dropped)
- **Agreement:** The "sure / not sure" choice before each answer is **out of the MVP**. Reason (developer): every student recites in rotation and suspicious answers are probed (D-004, D-005, D-019), so the verification the feature would give is already covered. The `answers` table (D-015) does not need a confidence column. May be revisited after the MVP.

## D-022 · arch · AI's role: generate text from facts computed by code
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "AI's Role: Overview / Readiness Summary", refined)
- **Agreement:** **Code computes every number** (counts, scores, flags, grades, strongest and weakest students); **the AI only turns those facts into text** and never decides a grade or a flag. AI features: (1) **class overview note**: after each quiz, code finds the most-missed questions and the wrong choices students picked most, and the local AI writes a short note on why (e.g. likely confusion); (2) **readiness summary**: code lists a student's weak topics and the local AI writes the explanation for the student; (3) **recitation question generation** (hosted API, D-018). No AI question-bank drafting or AI recitation grading in the MVP.
- **Phasing:** recitation question generation is built in the **last phase**; the developer needs that exact feature by **2026-12-19**, while the rest of the running app targets **2026-12-14** (D-002).
- **Cost accepted:** AI output is advisory text only; the instructor can edit generated recitation questions (D-018).

## D-023 · scope · Email notification: quiz-open only
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "notification via email", clarified)
- **Agreement:** The only email in the MVP is sent to the class's students **at the exact moment a scheduled quiz opens**. If the instructor's PC (and so the backend) is off at that time, the quiz cannot open and no email is sent; the developer accepts this (consistent with D-010).
- **Open:** whether a late start (PC turned on after the scheduled time) still sends the email; which email-sending service to use; what happens if sending fails for some students.

## D-024 · behavior · Accounts: everyone logs in with Supabase Auth; students self-register and join by class code
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill (supersedes the "students log in with student number + school email, registered manually" idea, which would let one student sign in as another)
- **Agreement:** Both instructors and students **register and log in through Supabase Auth**. Students join a class with the **class code** the instructor provides (D-002). The instructor does not pre-register students.
- **Open:** how the instructor role is assigned (a student must not be able to sign up as an instructor); whether the school email domain is required and verified; where the student number is stored and whether it must be unique.

## D-025 · arch · Instructor role assignment: manual promotion (Tier 2)
- **Date:** 2026-11-18 · **Status:** accepted · **Source:** grill
- **Options considered:** A. manual promotion in the database · B. email allowlist · C. instructor invite code.
- **Decision:** **A.** Every sign-up is a `student`. The developer promotes instructor accounts manually (Supabase dashboard or SQL). B (allowlist) is the planned upgrade if more instructors are needed. The role must be stored where users cannot edit it (not user-editable metadata), and the **Express backend checks the role on every instructor-only endpoint**; hiding buttons in React is not security.
- **Cost accepted:** a manual step per new instructor; fine because the developer expects to be the only instructor for now.

## D-026 · behavior · Readiness is shown as a percentage only (no pass/fail cutoff)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "show readiness in percentage", confirmed)
- **Agreement:** Readiness is displayed as a **percentage only**. There is no "ready / not ready" cutoff in the MVP; the 70% used in the grill was an example. Worked example: 30/50 correct, rotation grade 3 gives 0.70 x 60 + 30 = 72.
- **Note from the developer:** with the current weights, a grade of 3 on the rotation recitation lifts almost everyone high, so the point table (D-007, values still an `ASSUMPTION`) should be reconsidered before the readiness slice is built.

## D-027 · arch · Testing approach: unit tests plus API tests (Tier 2)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill
- **Options considered:** A. unit tests on calculations only · B. A + API tests of the Express routes · C. manual only.
- **Decision:** **B**, following the FullStackOpen testing sections. Automated tests cover the pure calculations (readiness, score with revoked/excluded answers, suspicious rule, grade table, weekly rotation split) and the Express routes (including role checks: a student is rejected from instructor routes). The developer also wants to test React; that is **welcome but stretch**, after the backend tests. End-to-end tests are parked.
- **Note:** the developer has used Postman before, which is manual API testing. Supertest tests the same routes automatically and repeatably.
- **Cost accepted (not stated by the developer, noted):** more setup time (test runner, test data or a test database) and time to learn, within a 26-day deadline.

## D-028 · constraint · Scale and concurrency
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill
- **Agreement:** Expected load is small: about **15-30 students** per class, all possibly opening and submitting at the same time. At this size CPU and database writes are not the bottleneck; **no batching**. The real risks are the developer's **internet connection and PC** being the single points of failure (already accepted in D-010).
- **Design rules:** (1) **save each answer to the database as it is made**, not at the end, so a crash or kick-out loses at most one answer and resuming works (D-012); (2) **the server's clock decides** whether an answer arrived before its timer ran out; (3) races are prevented by the **database** (unique constraints, atomic updates, transactions), not by hoping requests do not overlap. Planned race cases: double submit of the same answer (`UNIQUE (attempt_id, question_id)`), timer expiry vs. submit, the per-term re-open counter (D-013), and the scheduler sending the quiz-open email twice.
- **Open:** the exact tool for each race case (decided when the slice is built).

## D-029 · open · Parked from grill rounds 3-4
- **Date:** 2026-11-19 · **Status:** open · **Source:** grill
- Question bank "upload" format (CSV, JSON, or a form in the app) and how the instructor edits an existing question.
- Class code rules (length, can it be regenerated, can a student leave a class).
- Email: late start behavior, email-sending service, failure handling (D-023).
- Data still unmodeled: recitations (rotation and probe), flags, re-open events and per-term count, excused/makeup state, weekly rotation assignment for uneven class sizes.
- Point table values (D-007) must be re-tuned before the readiness slice (D-026); timer values and the 20% flag threshold are tuned from real data.
- Mitigation for rotation questions being shared (D-020); hosted-API free-tier limits and fallback (D-018).
- Security basics beyond roles (D-025): input validation, how secrets are kept, rate limiting on login.
- App name: "Locked In Bro" or "Lock In Bro".

## D-030 · scope · Question bank input: manual form for the MVP
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (REQUIREMENTS.md "upload question banks", clarified)
- **Agreement:** The instructor enters and edits questions through a **form in the app**, one question at a time, per topic (question text, 4 choices, correct choice, easy/medium/hard tag, topic/week). The mock exam currently lives in Google Docs. **Importing/parsing a document is a nice-to-have after the MVP.** If built later, the safe design is parse (AI-assisted or by a fixed template) and then an **instructor review screen** before anything is saved.

## D-031 · data · Leaving or removal is soft: keep the data, hide the student (Tier 2)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill
- **Options considered:** hard cascade delete (`ON DELETE CASCADE`) vs. soft removal.
- **Decision:** **Soft removal.** When a student leaves or the instructor removes them, the enrollment is **marked** (status: active / left / removed, with a date) and the student can no longer see or enter the class. Their attempts, answers, penalties, re-open counts, flags and recitation grades are **kept, not deleted**. If they join again with the class code, they keep their data as it was. The instructor can remove students.
- **Why:** hard cascade would let a student wipe a failed probe or penalty by leaving and rejoining, and an instructor's mistaken removal would be unrecoverable.
- **Implications:** `enrollments` carries a status; there is one enrollment per (class, student) that is reactivated on rejoin (`UNIQUE (class_id, student_id)`); every query that builds the class overview, the weekly rotation split and the roster must filter on active students.
- **Open:** whether a student **removed by the instructor** can rejoin through the class code on their own; whether hidden students count in the class overview numbers.

## D-032 · behavior · Rejoining after leaving or removal needs instructor approval
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (refines D-031)
- **Agreement:** A student who **left on their own** or was **removed by the instructor** cannot rejoin by entering the class code. The instructor must **re-admit them manually**. On re-admission the student gets their old data back (D-031).
- **Open:** whether the student sees a "ask your instructor" message only, or can send a rejoin request that appears in the instructor's dashboard (a pending state).

## D-033 · behavior · Rotation assignment is random and stored
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (fills the open point in D-004 and D-008)
- **Agreement:** Each active student is **randomly assigned** to one of the 5 weeks for their rotation recitation. Late joiners are also assigned randomly, into weeks that are still unfilled. The instructor can swap any assigned student (D-004).
- **ASSUMPTION:** group sizes stay balanced, differing by at most 1 (32 students gives sizes 7, 7, 6, 6, 6). The assignment is **stored in the database** (a week on the enrollment) when made, not recomputed, so it does not change from one page load to the next. The random function must be injectable or seedable so the assignment can be tested.
- **Open:** the exact rule for a late joiner when earlier weeks are already past (see next question); what happens to the open slot when a student leaves.

## D-034 · behavior · Late joiners: upcoming weeks only, strict quizzes
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (resolves D-033 open point)
- **Agreement:** A student who joins late is randomly assigned a rotation week among the **upcoming weeks only**. Quizzes from earlier weeks that they missed score **0** (they count in the 50-item total; they are not excluded). The instructor gives any makeup session **personally, outside the app**. Reason (developer): the app is an exam reviewer and per-week quizzes are kept strict.
- **Open:** whether the instructor can record the result of an offline makeup in the app (override a score or recitation grade), or whether the 0 stays.

## D-035 · behavior · Score overrides are separate records (stretch)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill (resolves D-034 open point)
- **Agreement:** The in-app score for a missed quiz **stays 0**; the instructor computes makeup grades manually in their own grade sheets. An **instructor override** of a quiz score or recitation grade is a possible addition (so the student sees an updated readiness), marked **stretch**, after the core slices.
- **Design rule:** because scores are computed from answers (D-005, D-014), an override is **not an UPDATE on a stored score**. It is a separate record (student, topic or recitation, new value, who set it, when, optional note). The readiness calculation checks for an override first, and the original answers/grades are never overwritten. Only instructor accounts can create overrides (role check, D-025).

## D-036 · constraint · Correct answers never reach the browser
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** grill
- **Agreement:** For each question the server sends only the **question text and the choices** (with their ids). The `is_correct` flag of each choice is **never sent** to the student's browser; correctness is checked **on the server when the student locks in** an answer ("never trust the client").
- **Implication:** the React app must not read the question tables directly from Supabase with the public key, or a student could fetch `is_correct` from the browser. Rule: row-level security enabled with no student read access to the correct-answer data, and Express (using the Supabase service key, kept only in the backend `.env`) is the only path to the question tables; React uses Supabase only for Auth.
- **Open:** whether the lock-in response tells the student right or wrong immediately, or only after the quiz closes; when correct answers are revealed, if ever. _(Resolved by D-038.)_

## D-037 · behavior · Instructor opens and closes the quiz manually
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (answers the open point in D-010)
- **Agreement:** The instructor can **manually open and close** each quiz; the developer says this is the ideal. This partly changes D-010 (fixed schedule). The quiz-open email (D-023) is sent when the instructor opens it.
- **Open:** is the fixed open/close time dropped entirely, or kept as an optional schedule next to the manual buttons? If the PC is off at the scheduled time (D-010) a manual button is the fallback.

## D-037a · behavior · Fixed schedule dropped; manual open/close only
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-037; supersedes the "scheduled quiz" part of D-010)
- **Decision:** The fixed open/close time is **dropped**. The quiz opens and closes only when the instructor presses the button. The email (D-023) is sent at the moment the instructor opens it. No scheduler, so the "scheduler sends the email twice" race (D-028) becomes "instructor double-clicks open" (guard with an atomic status change).
- **Implication:** the PC only needs to be on while the instructor is opening/closing and while students take the quiz.

## D-038 · behavior · Answers are revealed only after the quiz closes
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-036)
- **Agreement:** Locking in an answer does **not** tell the student right or wrong. After the quiz is **closed**, students see which answers were right or wrong, plus their score. Reason: avoid cheating while others are still taking it. The server still never sends `is_correct` while the quiz is open (D-036).
- **Implication:** the review endpoint must refuse while the quiz is open (API test).

## D-039 · behavior · A quiz is locked once it has been opened
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review
- **Agreement:** Once a topic's quiz has been **opened**, its questions and choices **cannot be edited** (or deleted). This avoids rewriting what past answers were graded against.
- **Open:** a mistaken question found after opening has no fix path in the app (workaround: excluded status per question, or an override); not decided.

## D-040 · behavior · Leaving a rotation slot leaves it empty
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-033)
- **Agreement:** When a student leaves, the rotation assignment of the others stays as it was; the slot is **emptied** and nothing else is rebalanced. Weekly group sizes may then differ by more than 1.

## D-042 · behavior · Recitation point table confirmed (supersedes the values in D-007)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves D-041)
- **Decision:** grade 3 → **30**, 2 → **18**, 1 → **8**, 0 → **0** (kept in one place in code, D-007). Readiness = 0.70 × quiz% + points, so a perfect student can still reach 100%. A 20-point maximum was considered and rejected because the best possible readiness would cap at 90%.
- **Cost accepted (developer):** a grade of 3 still lifts almost everyone; the developer says this is by design, because recitation is meant to carry a lot of weight.
- **Example:** 30/50 quiz and grade 3 → 0.70 × 60 + 30 = 72; 80% quiz and grade 0 → 56.

## D-041 · open → resolved by D-042 · Recitation point table must be retuned
- **Date:** 2026-11-19 · **Status:** resolved (D-042) · **Source:** PRD review (D-007, D-026)
- **Agreement:** The developer confirms the table (3→30, 2→24, 1→12, 0→0) is **too generous** because a grade of 3 gives 30 points. New values are not yet chosen. Must be decided before the readiness slice.

## D-043 · behavior · Class code and leaving a class
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (fills D-029 "class code rules"; extends D-031/D-032)
- **Agreement:** The class code is **at most 6 characters**. A student **cannot leave a class on their own**; they can **request to leave**, and the instructor **approves or declines** it. On approval the enrollment becomes `left` (soft removal, data kept, D-031). The instructor can still remove students directly.
- **Implication:** `enrollments` needs a pending state (e.g. `leave_requested`); the instructor dashboard needs a list of leave requests. A pending request does not change anything until approved.
- **Open:** whether the code can be regenerated; whether the code is generated by the app (ASSUMPTION: random, unique, uppercase letters and digits); whether rejoin after `left` is a request too (D-032 open).

## D-044 · behavior · No limit on re-opens (supersedes the limit in D-013)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review
- **Decision:** There is **no cap** on how many times the instructor can re-open a quiz for a student. The instructor's judgment and the deduct / no-deduct tag (D-013, D-014) are the only controls. Every re-open is still **recorded** (student, quiz, when, deduct or not) so the instructor can see who was re-opened often.
- **Effect on other entries:** the "per-term re-open counter" race case in D-028 disappears; the `ASSUMPTION` default of 2 in D-013 is dropped.
- **Cost accepted (not stated by the developer, noted):** a student could refresh on purpose repeatedly to look at questions, and only the instructor's attention stops them. The recorded re-open history is what makes that visible.

## D-045 · behavior · Probe outcome is the instructor's pass/fail judgment
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves "failed to defend" in D-005/D-008)
- **Decision:** After a probe, the instructor records a single **pass or fail** for the flagged answer. **Fail** → the answer becomes `revoked` (counts wrong, D-005). **Pass** → the answer stands. No automatic rule such as "all questions right" or a minimum count; the instructor decides in the moment. The rest of D-005 and D-019 stays as it is.
- **Consequence:** the app stores the outcome (who, when, pass/fail), not per-question grades for probes. The number of probe questions (ASSUMPTION 1-2) is only a guide for the instructor and the AI generator.

## D-046 · behavior · Excused student's readiness shows "pending"
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-006)
- **Decision:** While a makeup recitation is pending, the student's readiness is shown as **"pending"**, not as a partial percentage. Once the instructor grades the makeup (0-3), the normal readiness (D-042) is shown.
- **ASSUMPTION:** "pending" replaces the whole readiness number (not only the recitation part); the quiz score and per-week results are still visible. Confirm if you want the quiz-only part shown too.

## D-047 · behavior · AI generation failure: error and manual entry
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the fallback open point in D-018)
- **Decision:** If recitation question generation fails (API error, free-tier limit, no internet), the app **shows a clear error** and lets the instructor **type the questions manually**. No automatic retry and no fallback to the local model. This also means manual question entry is the base feature and AI generation is an add-on (slice 7 already works without AI).

## D-048 · behavior · Quiz-open email is optional and best-effort
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves failure handling in D-023)
- **Decision:** The email is **optional**. If sending fails for some or all students, the quiz **still opens**; nothing is retried and nothing blocks. The developer announces the quiz personally anyway. Failures can be logged on the backend for the developer, but no UI is needed.
- **Open:** the email-sending service is still undecided; it is chosen when the email slice (13) is built. This slice stays droppable (D-002).

## D-049 · behavior · Rejoin is a request the instructor approves
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-032; extends D-043)
- **Decision:** A student who left or was removed can send a **rejoin request** (from the class code screen). It appears in the instructor dashboard next to leave requests. **Approve** → enrollment becomes active again with all old data (D-031). **Decline** → stays out. Leave and rejoin requests share one pending-requests list.
- **Implication:** `enrollments.status` ∈ {active, leave_requested, left, removed, rejoin_requested}. A rejoining student keeps their old rotation week if it is still upcoming; otherwise ASSUMPTION: assigned randomly among upcoming weeks (D-034).

## D-050 · data · Recitation tables: one session row, questions belong to one session
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (developer designed; resolves the mitigation open in D-020)
- **Decision:** `recitations` = **one row per recitation session of one student**, rotation and probe in the same table (flag `isProbe`/`isRotation`), with `user_id`, `class_id`, a timestamp (`timestamptz`), `score` (0-3, rotation) and `status` (pass/fail, probe). `recitation_questions` is a separate table; **each question belongs to exactly one recitation** (`recitation_id`, one-to-many). The same question text is never asked to two students; the same *idea* may be reworded per student. The score lives only on `recitations`, never per question.
- **Consequence for the AI generator (D-018):** it must produce **a different set of questions per student**, not a shared pool.
- **Open (to design):** how a probe points to the answer it checks; rotation week/topic on the row; excused/makeup/missed state; whether `score` and `status` are one nullable column pair or one `result` field.

## D-051 · data · Flag lives on answers; probe points to its answer (refines D-050)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (developer raised the redundancy; AI proposed the fix; developer agreed)
- **Decision:** (1) The suspicious flag is a property of **one student's answer** (`answers`), not of a question. (2) `recitations` drops `isProbe`/`isRotation`; it gets a nullable `answer_id` pointing to `answers`. **`answer_id` set → probe of that answer; empty → rotation.** (3) The question of a probed answer is found through `answers.question_id`; `recitations` does not store `question_id`.
- **Behavior (developer's emphasis):** a flagged answer is **not wrong** after the quiz; it keeps its points. Only a **failed probe** sets it to `revoked` (D-005, D-045). A pass leaves it as is. The flag itself is never cleared; the probe outcome lives on the recitation row.
- **A flag is only a candidate:** a probe row exists only when the instructor adds it (D-004, D-017).
- **Open:** is the flag stored on `answers` (`is_flagged`) or computed from time and limit when needed (D-016, threshold X is config)?

## D-052 · data · Suspicious flag is computed, not stored (resolves D-051 open point)
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review
- **Decision:** There is **no `is_flagged` column**. An answer is flagged when `time_taken < X% × timer limit of its question's difficulty` (X = 20% ASSUMPTION, limits easy 45s / medium 75s / hard 120s, all config; D-011, D-016). Computed by code when needed (dashboard, probe candidates). `answers.time_taken` must always be stored.
- **Why (developer):** the threshold will be tuned, so flags must follow the config. 
- **Cost accepted (AI-noted):** changing the threshold or timer limits changes flags on past quizzes too; a student flagged or not flagged earlier can change. Flags already acted on are not affected: a probe row (`answer_id`) keeps existing.

## D-053 · data · Recitation state, excused quiz, makeup score upload stays stretch
- **Date:** 2026-11-19 · **Status:** accepted · **Source:** PRD review (AI recommendation, developer approved; resolves excused/missed state in D-006, D-046; supersedes the `score`/`status` columns of D-050)
- **Decision (recitations):** `recitations` gets a `state` ∈ {scheduled, done, missed, excused}, separate from the result. `score` (0-3) is set only for a rotation with `state = done`; `passed` (true/false, nullable) is the outcome of a probe. `missed` → 0 recitation points (D-006), `excused` → readiness "pending" (D-046), `done` with `score = 0` is different from `missed`. The instructor can edit `state` at any time (e.g. `missed` → `excused` when a letter arrives).
- **Decision (quiz):** the instructor can mark a missed quiz **excused**. An excused attempt is **excluded** from the score like D-014: score = correct / graded questions (e.g. out of 40, not 50). A missed quiz with no excuse stays 0 (D-034). The instructor can switch between the two by editing `attempts.status` (add `excused`).
- **Stretch (unchanged, D-035):** uploading the score from an offline makeup quiz, and changing `excused` → `done` with that score, is a separate override record and **stays stretch**. For the MVP the developer records makeup scores in their own grade sheet.
- **Cost accepted:** an excused student's readiness rests on fewer items (e.g. 40) permanently in the MVP, so each quiz weighs more for them.
- **Open:** whether changes to `state` and `attempts.status` are logged (who, when) or just overwritten.

## D-054 · data · Re-opens are stored in a `reopen_events` table
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (Tier 2; options: 1 separate table · 2 counter columns on attempts · 3 only on answers)
- **Decision:** **Option 1.** New table `reopen_events(id, attempt_id, left_on_question_id, deduct, reopened_by, reopened_at timestamptz)`, one row per re-open. The count per student is a `COUNT` over their attempts' events; no limit (D-044). The skipped question's `answers` row still gets its status (D-013, D-014).
- **Why (developer):** the extra table and query are light work and the history is needed. Option 2 was rejected (loses history); option 3 was not enough alone (records the skipped question, not the re-open).
- **Cost accepted:** one more table and a join; a re-open writes to two places (event + skipped answer), so both must happen in one transaction (D-028).
- **Open:** see the question raised right after this entry about whether a skipped question is always `wrong`.

## D-055 · behavior · A skipped question is always wrong; the instructor can correct it afterward (supersedes D-014 and the deduct tag of D-013)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (developer: "we have a misunderstanding during the grill")
- **Decision:** Any question the student does not answer in time is marked **wrong**, whatever the reason: timer ran out, skipped, browser refresh, lost internet. On a re-open the student resumes at the **next** question with a fresh timer (D-012). There is **no "deduct / no deduct" tag** and no "excluded" outcome for re-opens; the quiz stays graded out of 10.
- **Instructor correction:** a student can message the instructor with a reason, and the instructor can **edit that answer from wrong to correct** afterward.
- **Why (developer):** every question is timed, so a skipped question is the same as any unanswered one; reasons are handled by the instructor after the fact, not by a tag set before.
- **Effects:** D-014's rule (excluded, out of 9) no longer applies to re-opens (an *excused quiz* is still excluded, D-053). `reopen_events.deduct` (D-054) is dropped. Each re-open now costs the student one question, which is the deterrent (D-044).
- **Open:** how the instructor's correction is stored: overwrite `answers.status` or keep history (who, when, reason). Same open point as D-053 (logging status edits) and D-035 (overrides are separate records).

## D-056 · data · Instructor edits overwrite; no history kept
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (Tier 2; options: A overwrite · B overwrite plus history table; resolves open points in D-053 and D-055)
- **Decision:** **A.** When the instructor edits an answer's status (`wrong` → `correct`, D-055), a recitation's `state` (e.g. `missed` → `excused`, D-053) or an attempt's `status` (e.g. `submitted` → `excused`), the field is **overwritten**. No history table, no reason note. The developer: "I don't need to store a history."
- **`ASSUMPTION`:** the rule applies to all three fields, not only answers (the question covered all of them and the developer did not limit it).
- **Cost accepted (AI-noted, not stated by the developer):** the original `wrong` / `missed` value and the reason are lost; the app cannot later show why a student has a point or how often corrections were granted. The instructor's own records (messages, letters) are the only evidence.
- **Not affected:** offline makeup score uploads (stretch, D-035) remain separate records if built.

## D-057 · data · Rotation week lives on `recitations.topic_id`; dropped from `enrollments` (supersedes the `ASSUMPTION` in D-033)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (developer)
- **Decision:** `enrollments` has **no `rotation_week`**. When the random assignment is made (D-033), the app creates each student's **rotation recitation row** at once with `state = scheduled` and `topic_id` pointing to the week's topic. The weekly list is the rows of that topic; swapping a student edits that row. `topic_id` was chosen over a week number because a week number alone does not say which class it belongs to (developer's reason).
- **Rule:** a rotation row has `topic_id` set and `answer_id` empty; a probe row has `answer_id` set (its topic is reached through answer → question → topic) and `topic_id` empty. Exactly one of the two is set; a database `CHECK` enforces it.
- **Open:** `recitations.class_id` is now also derivable through `topic_id` / `answer_id`; keep or drop.

## D-058 · data · `recitations` has no `class_id`
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-057)
- **Decision:** `recitations.class_id` is **dropped**. A rotation row gets its class from `topic_id` → `topics.class_id`; a probe row from `answer_id` → `answers` → `questions` → `topics.class_id`. One copy of the fact, so no two columns can disagree.
- **Cost accepted (AI-noted, not stated by the developer):** listing a class's probes needs a longer join (answer → question → topic), which is fine at 15-30 students per class (D-028) but must be written correctly once, e.g. as a database view or one query helper.

## D-059 · arch · Reachability: Cloudflare Tunnel (Tier 2, resolves the tunnel-vs-LAN open point in D-010)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Options considered:** A. Cloudflare Tunnel from the developer's PC · B. campus network only · C. hosted backend (Docker, Coolify or similar).
- **Decision:** **A.** `cloudflared` runs on the developer's PC next to Express and exposes it at a public HTTPS address; no router changes. The Cloudflare frontend calls that address.
- **Why not B:** students at home cannot reach it, and an HTTPS frontend cannot call a plain `http` backend (mixed content). **Why not C:** a hosted server cannot reach the local AI model (D-010).
- **Cost accepted (AI-noted, the developer chose A without stating one):** the quiz is down if the PC sleeps or the Wi-Fi drops (already accepted in D-010); a stable address needs a domain in Cloudflare.
- **Open:** does the developer own a domain? If not, a free "quick" tunnel gives a new random address each run, which breaks the frontend's backend URL every time; also what happens to answers if the tunnel drops mid-quiz (D-028: each answer is saved as made, so at most one is lost).

## D-060 · arch · The developer's own domain gives the tunnel a stable address (resolves the open point in D-059)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Agreement:** The developer owns a domain and will use it for the deployment. A **named Cloudflare Tunnel** on that domain gives the backend a fixed HTTPS address, so the frontend's backend URL does not change between runs. The frontend can also use the same domain.
- **ASSUMPTION:** the domain's DNS is (or will be) managed by Cloudflare, which a named tunnel requires. To check when slice 1 starts.

## D-061 · behavior · At zero the student presses "Next question" (changes the auto-advance in D-011)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Decision:** When a question's timer reaches zero, the **lock-in button is disabled** and the student is prompted to press **"Next question"**. The quiz no longer moves on by itself. The unanswered question is wrong (D-055). The server still rejects any late lock-in even if the browser is modified; the disabled button is convenience, not security (D-028, D-036).
- **ASSUMPTION (the developer did not say what happens if the student never presses it):** the server marks the question wrong **when its time expires**, not when the student presses; the next question and its timer start only when the student presses "Next question" (the server records when it was served); if a student stops pressing, the attempt stays `in progress` until the instructor closes the quiz, and all unanswered questions then become wrong.
- **Cost (AI-noted):** a student can delay starting the next question and the quiz has no overall time limit until the instructor closes it. The student cannot see the next question while delaying, so it is no advantage on the question itself. A whole-quiz limit is still open (D-011).

## D-062 · behavior · No whole-quiz timer; only per-question timers
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (resolves the whole-quiz-timer open point in D-011 and D-061)
- **Decision:** A quiz has **no fixed total duration**. Only each question has a timer, from its difficulty tag (D-011). Total time is just the sum of the questions a student goes through, plus any delay before pressing "Next question" (D-061).

## D-063 · constraint · Performance target: lock-in responds within 3 seconds
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Agreement:** Pressing "lock in" must get a response within **3 seconds**, with up to 30 students submitting at the same time, through the tunnel to the developer's PC. Beyond 3 seconds the app is considered broken.
- **Open:** whether network delay counts against the student's timer (see the grace-period question raised in the PRD review).

## D-064 · behavior · 2-second grace period for late lock-ins (resolves the open point in D-063)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Decision:** The server accepts a lock-in that **arrives up to 2 seconds after** the question's timer limit (grace period). After limit + 2 s it is rejected and the question is wrong (D-055, D-061). The grace period is **not shown** to the student: the on-screen timer still ends at the limit and the lock-in button is disabled at zero (D-061); the grace only absorbs network delay for a press made before zero. The value is stored as configuration, like the timer limits.
- **Developer's reasoning:** the extra 2 seconds is internal and only used when the conditions are met.
- **Cost accepted (AI-noted; the developer was unsure of the cost):** a modified browser that ignores the disabled button can still get up to 2 extra seconds per question. Fast-answer flags (D-016, D-052) are unaffected, since they depend on short times.

## D-065 · constraint · Security basics for the API
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (fills the security open point in D-029; builds on D-025, D-036)
- **Agreement:** (1) **Role check on every instructor route**, on the server, from the role stored in the database (D-025). (2) **Ownership check on every student route**: a student can only touch their own attempts, answers and results; wherever possible the server finds the attempt from the logged-in user and the topic instead of accepting an attempt id from the client (prevents IDOR; found by the developer's own check "the attempt's student_id must match the logged-in user"). (3) **Validate input on the server**: types, lengths, the choice must belong to the question, the question must belong to the attempt's quiz, the quiz must be open. (4) Database queries use parameters, never string-built SQL. (5) Secrets (service key, AI keys) only in the backend `.env`, never in React or in git. (6) **Login rate limiting is left to Supabase Auth** (it has built-in limits on its auth endpoints; exact numbers to be checked in its docs).
- **Tests (D-027):** API tests for "student token on an instructor route → 403" and "student sends another student's attempt → rejected".
- **Open:** rate limiting on the Express routes themselves (not decided); the exact input limits (e.g. maximum question text length).

## D-066 · arch · Tests run against a local Postgres in Docker (Tier 2, resolves the test-database point in D-027)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Options considered:** A. second hosted Supabase project · B. local Postgres in Docker · C. mocked database.
- **Decision:** **B.** API tests run against a local Postgres container, reset before each run. The developer's reason: production data must never be touched by tests. A mock (C) was not chosen because the race protections and the `CHECK` on `recitations` live in the database (D-028, D-057).
- **ASSUMPTION:** plain Postgres (not the full Supabase CLI stack), so Supabase Auth is not present in tests: the test setup supplies a fake logged-in user (a test token or a replaced token check). The schema is created by migration files that are used for both the test database and Supabase, so both have the same tables and constraints.
- **Cost accepted (AI-noted, not stated by the developer):** Docker and migrations setup time; plain Postgres can differ from Supabase (the `auth` schema and row-level security policies are not tested there), so the role checks in Express carry the security tests, not RLS.

## D-067 · arch · Tests run against the full local Supabase stack (supersedes the plain-Postgres assumption in D-066)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (developer: a test setup should mirror production)
- **Decision:** API tests run against the **full local Supabase stack** (Supabase CLI, `supabase start`, in Docker): real Postgres, real Supabase Auth, real row-level security. The database is reset before each run, and the schema comes from the Supabase CLI migrations, which are also applied to the hosted project. D-066's choice of a local, disposable database stays; only the plain-Postgres assumption is replaced.
- **Gain:** the role checks, the ownership checks (D-065) and the row-level security that keeps `is_correct` away from students (D-036) can all be tested for real.
- **Cost accepted (AI-noted; the developer did not state one):** heavier setup (several containers, more RAM, slower startup, Docker Desktop must run on Windows) on a PC that also runs Express, the tunnel and the local AI on quiz days; stop the stack with `supabase stop` when not testing.

## D-068 · scope · Real quiz dates
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review
- **Agreement:** The **first real quiz is on 2026-12-19** (week 1). The **second quiz** is on **2026-12-26 or 2026-12-28** if the students commit to answering then; otherwise on **2027-01-04**. Not decided: the dates of weeks 3-5 (the developer has to ask the students first).
- **Implication:** the build deadline of 2026-12-14 (D-002) leaves five days before the first quiz. Readiness (after the week 5 quiz) is not needed until weeks later, so the later slices have more time than the first ones.
- **Open:** when the recitation for a quiz happens (same day or the next meeting, per REQUIREMENTS.md), which decides which recitation slices must exist by 2026-12-19; D-022 says recitation question generation is needed by that date.

## D-069 · scope · Recitation is at the next meeting; first recitation is in the first week of January (supersedes the 2026-12-19 date for recitation in D-002 and D-022)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** PRD review (resolves the open point in D-068)
- **Agreement:** A recitation happens at the **next meeting after its quiz**, not the same day. The week 1 quiz is on 2026-12-19, so the first recitation is in the **first week of January 2027** (exact day not given). The quiz slices must be working by 2026-12-19; the recitation slices (rotation list, grading, probe, question generation) must be working by the **first January recitation**, not by 2026-12-19.
- **Effect:** "recitation question generation by 2026-12-19" (D-022) and "stretch limit 2026-12-19" (D-002) no longer apply to recitation; they apply to the first quiz. The recitation deadline is now the first week of January (to be confirmed with the exact date).
- **Open:** the exact date of the first recitation; the dates of weeks 3-5 (D-068).

## D-070 · arch · Repo layout: two sibling folders `client/` and `server/` (Tier 2)
- **Date:** 2026-11-20 · **Status:** accepted · **Source:** issue 01 (build)
- **Options considered:** A. sibling folders, each with its own `package.json` · B. npm workspaces monorepo · C. single package.
- **Decision:** **A.** `client/` (Vite + React + TS + Tailwind, deployed to Cloudflare) and `server/` (Express + TS, run locally per D-010). Matches D-009's two deployments.
- **Cost accepted (developer):** two separate `npm install`s and two dev servers to run. Turborepo was raised as a fix and parked: it sits on top of workspaces (option B) and is more setup than two small packages need; a root `concurrently` script is the lighter alternative if needed.

## D-071 · data · How the `public.users` row is created at signup: DB trigger (Tier 2)
- **Date:** 2026-11-21 · **Status:** accepted · **Source:** issue 01, step 2
- **Context:** the browser registers directly with Supabase Auth (D-009), so Express never sees the signup. `public.users` (id → `auth.users`, `u_role` DEFAULT 'student', D-025) needs a row per account. RLS is on with no policies (browser cannot touch the table; only Express with the service_role key can).
- **Options considered:** A. Postgres trigger on `auth.users` · B. Express upserts lazily on first authenticated request · C. register through Express with the Supabase admin API.
- **Decision:** **A.** A trigger inserts the `public.users` row right after each `auth.users` insert, so a signup can never exist without a role row.
- **Cost accepted (developer):** this bit of logic lives in the database (SQL migration), less visible than TypeScript and harder to debug/test. (The role *check* still lives in Express, D-025.)

## D-072 · arch · Client auth error handling: wrapper functions throw (Tier 2)
- **Date:** 2026-11-21 · **Status:** accepted · **Source:** issue 01, step 3
- **Options considered:** A. wrappers check `error` and `throw` it; the form uses try/catch · B. wrappers return `{ data, error }` untouched and the caller checks · C. a typed Result (`{ ok: true, session } | { ok: false, message }`).
- **Decision:** **A.** `register`/`login` in `client/src/auth.ts` throw Supabase's error; the form catches it and shows `error.message`. The developer chose "throw and show the error to the user"; the code was written by the AI at the developer's request (read-later in Gaps).
- **Cost accepted (AI-noted):** callers can forget the try/catch and the compiler will not warn them; a thrown error is untyped (`unknown` in catch).

## D-073 · arch · Token verification in Express: `supabase.auth.getClaims()` (Tier 2)
- **Date:** 2026-11-22 · **Status:** accepted (ASSUMPTION, see below) · **Source:** issue 01, step 4
- **Options considered:** A. `getClaims(token)` (local verify with asymmetric keys, falls back to the Auth server with a shared secret) · B. `getUser(token)` (Auth-server round trip every request) · C. verify yourself with `jose` + JWKS · D. legacy shared secret (HS256).
- **Decision:** `ASSUMPTION:` **A**, chosen by the AI because the developer asked for a reference implementation without picking. It works in both signing modes and needs the least code. The developer can overrule it when they rewrite the middleware.
- **Role source:** the role is read from the `users` table on every authenticated request (D-025), not from token claims.
- **Cost accepted (AI-noted):** less visibility into what "verified" means (C would show it); one DB query per authenticated request; `res.locals.user` is loosely typed.

## D-074: Class code: up to 10 chars, format left to the developer (supersedes the 6-char limit in D-043)
- **Status:** accepted · **Date:** 2026-11-29 · **Tier:** 2 · **Type:** data · **Source:** session
- **Chose:** Class code: up to 10 chars, format left to the developer (supersedes the 6-char limit in D-043) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-075: Course owner role: no DB CHECK; Express requireRole('instructor') enforces it (Tier 2)
- **Status:** accepted · **Date:** 2026-11-29 · **Tier:** 2 · **Type:** data · **Source:** session
- **Chose:** Course owner role: no DB CHECK; Express requireRole('instructor') enforces it (Tier 2) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-076: Course code stays UNIQUE (one course per code)
- **Status:** accepted · **Date:** 2026-12-01 · **Tier:** 2 · **Type:** data · **Source:** session
- **Chose:** Course code stays UNIQUE (one course per code) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-077: Server test runner: Vitest + supertest (Tier 2)
- **Status:** accepted · **Date:** 2026-12-01 · **Tier:** 2 · **Type:** tech · **Source:** session
- **Chose:** Server test runner: Vitest + supertest (Tier 2) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-078: Server tests hit a real separate Supabase test project (admin-created users, real tokens) (Tier 2)
- **Status:** accepted · **Date:** 2026-12-02 · **Tier:** 2 · **Type:** tech · **Source:** session
- **Chose:** Server tests hit a real separate Supabase test project (admin-created users, real tokens) (Tier 2) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-079: API contract: frontend matches backend (POST /courses {name,code}, POST /courses/join {join_code}, /me u_role); dev adds GET /courses
- **Status:** accepted · **Date:** 2026-12-02 · **Tier:** 2 · **Type:** arch · **Source:** session
- **Chose:** API contract: frontend matches backend (POST /courses {name,code}, POST /courses/join {join_code}, /me u_role); dev adds GET /courses · **Why:** - · **Accepted cost:** - · **Read:** -

## D-080: Frontend split: dev writes the data layer (api.ts, requests, responses, state wiring) at L1; AI supplies styling/markup snippets for dev to paste (Tier 2)
- **Status:** accepted · **Date:** 2026-12-02 · **Tier:** 2 · **Type:** scope · **Source:** session
- **Chose:** Frontend split: dev writes the data layer (api.ts, requests, responses, state wiring) at L1; AI supplies styling/markup snippets for dev to paste (Tier 2) · **Why:** - · **Accepted cost:** - · **Read:** -

## D-081: AI provider: OpenAI API for all three AI features; no local model (supersedes the local-model part of D-018 and "local AI" in D-022)
- **Status:** accepted · **Date:** 2026-12-11 · **Tier:** 2 · **Type:** arch · **Source:** session (developer now has an OpenAI API key)
- **Chose:** the class overview note, the per-student weak-topic summary and recitation question generation all call the OpenAI API from the Express backend, one function per feature (kept from D-018). The D-018 rules now cover all three: no names, emails, student numbers or ids sent; key only in backend `.env`; instructor edits generated questions. · **Why:** the developer now has an OpenAI API key; no local model to set up or run on the same PC (D-067). · **Accepted cost:** per-call spending; student answer patterns (anonymous) now leave the machine for the summary feature too; the AI features need internet and fail if OpenAI is down (fallback message, D-047). · **Open:** which OpenAI model; monthly spending limit. D-010's reason for running the backend locally ("the AI is a local model") no longer holds; whether to move the backend is not decided here. · **Read:** https://platform.openai.com/docs/api-reference

## D-082: OpenAI model: one large model from the free-token (data sharing) eligible list for all three AI features, name in `.env` `OPENAI_MODEL` (resolves the model question in D-081)
- **Status:** accepted · **Date:** 2026-12-11 · **Tier:** 2 · **Type:** tech · **Source:** /learn-decide
- **Options considered:** A. one small eligible model for all · B. large model for recitation questions, small for overview and summary · C. one large eligible model for all.
- **Chose:** **C.** The exact model is picked from the account's data sharing page (eligible larger-model group, 250k free tokens/day at Usage Tier 1–2) and set in `OPENAI_MODEL`; changing it needs no code change. · **Why:** AI runs in weekly bursts (after each quiz: 1 overview + ~40 summaries; recitation generation on demand), about 60–70k tokens on the busiest day, so the free daily limit covers it; one model means one thing to test (developer). · **Accepted cost:** being close to the daily limit on quiz day; traffic over the limit is billed against the $5 credit; all prompts can be used for training (data sharing on), so prompts stay anonymous (D-018); the free program can end with 30 days' notice. · **Fallback:** if near the limit, move to option B by adding a second model setting. · **Open:** set a monthly budget limit on the OpenAI account. · **Read:** https://platform.openai.com/docs/models · https://platform.openai.com/docs/guides/rate-limits

## D-083: Quiz open/close: conditional UPDATE (WHERE status = expected) + DB trigger locking questions/choices once opened
- **Status:** accepted · **Date:** 2026-12-16 · **Tier:** 2 · **Type:** data · **Source:** issue-04
- **Chose:** Conditional UPDATE ... WHERE id=$1 AND status='draft'|'open'; 0 rows = already transitioned -> idempotent no-op. BEFORE INSERT/UPDATE trigger on questions/choices rejects when topic.status <> 'draft' (options: read-then-write in Express; Postgres function with SELECT FOR UPDATE; conditional UPDATE + trigger) · **Why:** One statement is atomic in Postgres; no app-level race window; trigger guards the lock even if a future route forgets · **Accepted cost:** Trigger logic lives in SQL (less visible than TS); one-way draft->open->closed (re-open per student is issue 07) · **Read:** https://www.postgresql.org/docs/current/plpgsql-trigger.html
