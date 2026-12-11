---
id: 01
title: Register, log in, create a class, join with a code (tracer bullet)
status: done
blocked-by: []
timebox: 3h
prd-ref: slice 0a · US1, US3 · FR1, FR2
---

## 🎯 Goal
When done, an instructor can create a class and a student can register, log in and join it with the class code, end to end.

## ✅ Done when
- [x] I can demo: register as student A → log in → instructor (promoted manually) creates a class and sees a code (≤6 chars) → student A enters the code and sees the class.
- [x] Tests pass: a student token gets 403 on an instructor route; joining with a wrong code fails; joining twice does not create a duplicate enrollment.
- [x] I can explain (teach-back): why the role is stored where users cannot edit it, and why Express checks the role on every instructor route.

## 🚫 Out of scope
- Leave/remove/rejoin requests (issues 20-22)
- Class code regeneration (open in FR2)
- Deployment to Cloudflare/tunnel (issue 03)
- Student number storage (open)

## Layers touched
UI: register/login/join/create-class pages · API: Express auth middleware, role check, create/join endpoints · Logic: code generation · DB: users(role), classes, enrollments (UNIQUE class+student)

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Supabase Auth, every sign-up = student | 1 | decided | D-024, D-025 |
| Frontend talks to Supabase only for Auth | 1 | decided | D-009 |
| Class code format/generation: ≤10 chars, dev decides format | 2 | decided | D-043, D-074 |
| Course owner role enforced in Express, not a DB CHECK | 2 | decided | D-075 |
| Course code stays UNIQUE | 2 | decided | D-076 |
| Server test runner: Vitest + supertest | 2 | decided | D-077 |
| Tests use a real, separate Supabase test project | 2 | decided | D-078 |

## Teaching intensity
Scaffolding (Vite/React/Tailwind/Express/TS config, Supabase project): routine. Auth + role check, schema for users/classes/enrollments: deliberate.

## Learning objectives
Auth vs authorization, JWT verification on the server, service key vs anon key, unique constraints.

## Predictions (before building): hardest part / time estimate
- Hardest: anything database-related (no prior experience). React/Express familiar but rusty.
- Time estimate: not given (timebox 3h).

## Plan (agreed 2026-11-20)
1. Scaffold (routine) · 2. Schema (you) · 3. Register + login UI · 4. Express auth middleware + role check (you) · 5. Create class + code generation, decide D-043 (you) · 6. Join by code (you) · 7. Tests (written alongside 4-6)

## 🅿️ Parked
- Extra Issue 01 test edge cases: 400 on missing name/code/join_code, instructor 403 on POST /courses/join, offline unit tests for server/src/lib/joinCode.ts.

## Notes / what I learned (after)
- 2026-12-12: Rebuilt fresh at L3. 10/10 server tests green against the test project; demo confirmed on dev.
- Join code: 6 chars from a 31-char unambiguous alphabet; collisions handled by insert + UNIQUE + retry (no check-then-insert race).
- Duplicate joins blocked by the composite PK (course_id, user_id); 23505 -> alreadyEnrolled.
- Teach-back: role must live where only the secret key can write (public.users, RLS no policies); user_metadata is writable via supabase.auth.updateUser(). Gap logged.
- Old DBs need supabase/migrations/001_align_issue01.sql.
