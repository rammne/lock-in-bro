---
id: 03
title: A student on another device completes the quiz through the deployed app
status: done
blocked-by: [02]
timebox: 3h
prd-ref: slice 1 · D-010, D-059, D-060
---

## 🎯 Goal
When done, a student on a different device (phone, other network) can register, join, take the quiz and see the score through the public app.

## ✅ Done when
- [x] I can demo: from my phone on mobile data, open the Cloudflare URL → register → join → take the quiz → see the score.
- [x] Checks: the service key exists only in the backend `.env`; frontend build contains no secrets; CORS allows only the frontend origin.
- [x] I can explain: the path of a request from phone → Cloudflare → tunnel → my PC → Supabase, and what breaks when the PC is off.

## 🚫 Out of scope
- Hosted backend (post-MVP, D-010)
- Custom-domain polish beyond what the named tunnel needs
- Rate limiting (D-065, later)

## Layers touched
Frontend hosting (Cloudflare) · Tunnel (`cloudflared`) · Express env/CORS config · Supabase hosted project + migrations

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Cloudflare Tunnel exposes Express | 1 | decided | D-059 |
| Named tunnel on own domain (check DNS is on Cloudflare) | 2 | decided, assumption to verify | D-060 |

## Teaching intensity
Mostly deliberate (first encounter with tunnels, CORS, env separation). Account/DNS clicking: routine.

## Learning objectives
Environments and secrets, CORS, reverse tunnels, migrations to a hosted DB.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
- 2026-12-13: Domain lapsed; developer chose to renew it first (keeps D-060 named tunnel) over a quick tunnel or ngrok. Step 3 waits on renewal + nameservers moved to Cloudflare.
- 2026-12-15: Domain rammne.dev bought on Cloudflare Registrar (DNS on Cloudflare = D-060 assumption confirmed). Hostnames: frontend `lockinbro.rammne.dev`, API `lockinbro-api.rammne.dev` (one level deep: free Universal SSL covers only `*.rammne.dev`, not `*.lockinbro.rammne.dev`). Supabase "Confirm email" is ON → signUp now sends `emailRedirectTo: window.location.origin`.
- 2026-12-16: Frontend deploys as a static-assets Worker (Pages is now delegated to Workers) via `npm run deploy` in client/. Prod run = `npm run build && npm run start:prod` + `npm run tunnel` in server/. Phone demo on mobile data passed. Learned: 530/1033 = no tunnel connected; "Failed to fetch" + CORS = API reached but origin not allowed (`npm run dev` loads only `.env` → localhost origin).
- Gaps logged: CORS direction; client-server HTTP request anatomy.
