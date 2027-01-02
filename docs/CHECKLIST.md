# Checklist: Tips API (practice run 2)

Status values: `todo → claimed → building → review → merged` (or `blocked`). The owner sets its row to `merged` inside the chunk's own PR.

| #   | Chunk                         | Owner | Files it owns                                  | Depends on | Acceptance test    | Status |
|-----|-------------------------------|-------|------------------------------------------------|------------|--------------------|--------|
| c01 | List all tips from fixture    | Forge | app/api/tips/*, data/tips.json, unit tests for the route | c00 (merged) | e2e/c01.spec.ts | merged |
| c02 | Filter tips by `?category=`   | Forge | app/api/tips/*, unit tests for the route (contract change) | c01 | e2e/c02.spec.ts | todo |

## Goal lines
- **c01:** `GET /api/tips` returns 200 with `{ "tips": [...] }`, holding all 6 tips from `data/tips.json` (3 categories × 2), each with exactly `id`, `text` and `category`.
- **c02:** `?category=money` returns the 2 money tips (case-insensitive, so `MONEY` works too). `?category=nope` returns 200 with `{ "tips": [] }`. Empty or missing param returns all 6. Never returns 400. Forge posts HEADS-UP before changing the contract.

## Tests
- Sentry writes `e2e/cNN.spec.ts` before any code exists, using the repo's own e2e script (free-port runner).
- Unit tests and e2e run through the repo's own `test` and `e2e` scripts. No Playwright browser tools.

## Merge and tag
Squash merge by Conductor only when `check`, `e2e` and `sentry-pass` are green and the PR is up to date with main. Tags: c01 → `v0.1-tips-list`, c02 → `v0.2-tips-category`.
