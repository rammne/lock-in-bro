---
id: 03
title: A student on another device completes the quiz through the deployed app
status: backlog
blocked-by: [02]
timebox: 3h
prd-ref: slice 1 · D-010, D-059, D-060
---

## 🎯 Goal
When done, a student on a different device (phone, other network) can register, join, take the quiz and see the score through the public app.

## ✅ Done when
- [ ] I can demo: from my phone on mobile data, open the Cloudflare URL → register → join → take the quiz → see the score.
- [ ] Checks: the service key exists only in the backend `.env`; frontend build contains no secrets; CORS allows only the frontend origin.
- [ ] I can explain: the path of a request from phone → Cloudflare → tunnel → my PC → Supabase, and what breaks when the PC is off.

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
