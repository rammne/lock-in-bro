# Learning Notes

## Gaps to revisit
| Concept | Where it showed up | Resource | Status | Streak | Next review |
|---|---|---|---|---|---|
| TypeScript type system (beyond basics) | Chosen stack, 2026-11-18 | TypeScript Handbook (typescriptlang.org/docs) | Not started | 0 | - |
| Preventing race conditions with the database (unique constraints, atomic updates, transactions) | Grill round 4, scale area, 2026-11-19. Developer knows the concept, wants to handle it properly | PostgreSQL docs: "Constraints" and "Transaction Isolation" (postgresql.org/docs) | Learning | 0 | - |
| Relationship cardinality (one-to-many vs many-to-many) and when a junction table is needed | Grill round 2, data entities, 2026-11-18 | PostgreSQL tutorial "Table Basics" / "Foreign Keys" (postgresql.org/docs) | Learning | 0 | - |
| Automated testing (unit tests, what to test) | Grill round 4, testing area, 2026-11-18. Developer only does manual testing | Vitest docs "Getting Started" (vitest.dev); FullStackOpen part 4 (testing the backend) | Not started | 0 | - |
| Never trust client input: why the role comes from a DB default / server, not the request (privilege escalation) | Issue 01 step 2, 2026-11-20. Developer gave the integrity reason but not the security reason | OWASP "Broken Access Control" (owasp.org); Postgres docs "Default Values" | Learning | 0 | - |
| Postgres column syntax: `DEFAULT` in CREATE TABLE vs `SET DEFAULT` in ALTER TABLE | Issue 01 step 2, 2026-11-20 | PostgreSQL docs: "CREATE TABLE", "ALTER TABLE" | Learning | 0 | - |
| Supabase anon key (public) vs service_role key (secret) and Row Level Security as the real gate | Issue 01 step 2, 2026-11-20. Developer thought "whoever has the API key" is protected | Supabase docs "Row Level Security"; PostgreSQL docs "Row Security Policies" | Learning | 0 | - |
| Error-handling strategy: throw vs return-error vs Result type; supabase-js returns errors instead of throwing | Issue 01 step 3, 2026-11-21. AI wrote `auth.ts` at developer's request (read later, re-derive) | MDN "try...catch"; Supabase JS reference `auth.signUp` | Read later | 0 | - |
| Express middleware (req, res, next), 401 vs 403, JWT verification vs decoding, role from DB not token | Issue 01 step 4, 2026-11-22. AI wrote reference `server/src/middleware/auth.ts` + `supabase.ts` (D-073 assumption); developer will rewrite it from scratch | Express docs "Writing middleware"; MDN HTTP 401 / 403; Supabase "JWT Signing Keys" | Read later, re-derive | 0 | - |
| Manually testing auth endpoints with a real token (login via Supabase API, curl with Bearer header) | session | - | open | 0 | 2026-11-29 |
| What an HTTP request carries: the Bearer token holds only the user id, not the role; client-side checks fail because anyone can send the request directly (curl/DevTools) | session | - | open | 0 | 2026-12-02 |
| Frontend API contract (api.ts types/paths) was written by AI on request (escape); revisit: keeping client types in sync with server responses | session | - | open | 0 | 2026-12-02 |
| Supabase user_metadata vs server-only data: the updateUser() attack path; the real guard is who can write the table (RLS, secret key), not that the server is hidden | session | - | open | 0 | 2026-12-11 |
| Never trust the client: why correctness checks and scoring live on the server | session | - | open | 0 | 2026-12-12 |
| Computed vs stored score: why a stored score goes stale when correctness changes (issue 02 teach-back Q2, skipped) | session | - | open | 0 | 2026-12-12 |
| CORS: server tells the browser which origins may read responses; dev .env (localhost) vs prod origin | session | - | open | 0 | 2026-12-16 |
| Client-server communication over HTTP: fetch request anatomy, headers, middleware order, status codes, API contract | session | - | open | 0 | 2026-12-16 |
| Check-then-act race on ONE row: SELECT-then-UPDATE vs a single conditional UPDATE (row lock + re-check of WHERE) | session | - | reviewing | 1 | 2026-12-21 |

## Journal
_(one entry per session, newest at the bottom)_

### 2026-11-18
- Set up learning workspace. Chose TypeScript (D to be logged in the grill). Level 2, examples-first. Deadline 2026-12-14.
