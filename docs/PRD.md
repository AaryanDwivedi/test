# PRD: Tips API (practice run 2)

Repo: AaryanDwivedi/test. Throwaway practice repo. No deadline, no freeze, no frontend, no Vercel.

## The one user
A developer (Aaryan) who calls the API and wants tips back, with an optional filter by category.

## Demo journey (API only)
1. `GET /api/tips` returns all 6 tips.
2. `GET /api/tips?category=money` returns the 2 money tips.
3. `GET /api/tips?category=nope` returns `{ "tips": [] }` with status 200.

## Contract
- Tip: `{ "id": string, "text": string, "category": string }`. No other fields.
- Response: `{ "tips": Tip[] }` (wrapped object, never a bare array).
- `?category=` (added in c02): matching ignores case. Unknown category → 200 with `{ "tips": [] }`. Empty or missing param → all tips. The filter never returns 400.

## Data
Fake data only, as a JSON fixture in `data/tips.json`: 6 tips, 3 categories (`health`, `money`, `study`), 2 tips each.

## In scope
- c01: `GET /api/tips` returns every tip from `data/tips.json` (journey step 1).
- c02: `?category=` filtering (journey steps 2 and 3). Changes the contract, so Forge posts HEADS-UP first.

## Not in scope
UI, auth, writes (POST/PUT/DELETE), a database, pagination, Vercel deploys. Anything new goes to `docs/PARKING_LOT.md`.

## Definition of done
Each chunk ships with unit tests plus an e2e check that runs through the repo's own test and e2e scripts (no Playwright browser tools). It merges only when `check`, `e2e` and `sentry-pass` are all green, as a squash merge by Conductor, then gets a tag.
