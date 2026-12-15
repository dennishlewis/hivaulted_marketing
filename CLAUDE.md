# Rules for Claude sessions in this repo

Follow the team's engineering playbook (kept outside this repo) for release checks, code review, smoke tests and lessons. This file holds the rules for this repo. Where they differ, the stricter rule wins.

## Before you start
- `git fetch origin`, then work in a new branch or worktree cut from `origin/main`. Never build on leftover local edits.
- Read `README.md` and `CLOUDFLARE.md`.

## Rules
- Every change goes through a branch and a pull request, with an independent review before merge. Never push to `main` directly.
- Deploy only committed, reviewed code. `npm run deploy:staging` is the Test deploy. `npm run deploy:cloudflare` deploys the live site and needs the repo owner's explicit yes for that release.
- This repository is **public**. Never commit secrets, webhook URLs, customer data, internal notes or client details. Keep the Make webhook URLs server-side only (never `NEXT_PUBLIC_`).
- Form tests use test addresses only; never send email to real people from a test.

## Checks before a pull request
- `npm ci`
- `npm run lint`
- `npm run build`

Put the commands and results in the pull request, plus a staging URL check when the change is visible.
