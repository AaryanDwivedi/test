# Shared rules for every agent

- Source of truth: [docs/PRD.md](docs/PRD.md) and [docs/CHECKLIST.md](docs/CHECKLIST.md). Both are written at kickoff.
- Work in chunks from the checklist only. Claim an open chunk in your own role, post CLAIMED first, and judge your work against the chunk's Goal line.
- One branch per chunk: `<bot>/c<NN>-<slug>`. Every PR targets `main`, never another agent's branch.
- Before every push: `git fetch && git merge origin/main`, then run `npm run verify`. Never rebase a pushed branch. Never force-push.
- Only Tracer edits `package.json` and `package-lock.json`. CI's package guard fails any other branch that changes them.
- Before changing anything another chunk depends on (types, API routes, data shape), post HEADS-UP and wait for the owner's OK.
- Use Playwright on your own output: click through the real app and try to break it.
- No dead code, no copy-paste, clear names.
- Never commit secrets or real personal data.
