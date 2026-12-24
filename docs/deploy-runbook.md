# Deploy rollback runbook

Status: draft for human review. Written by an AI; a human runs every step.

## Current setup (read from repo)
- CI (`.github/workflows/ci.yml`) runs `npm test` on pull requests only (Node 20).
- No deploy workflow exists in this repo. Assumption: deploys are done by a human outside this repo.

## 1. Detect
- Error rate or health check fails after a deploy, or users report a regression.
- Check the error tracker (Sentry/GlitchTip) and the health endpoint.

## 2. Mitigate (rollback)
1. Announce the incident and freeze further merges.
2. Identify the last known good commit on `main`.
3. Revert the bad change with a PR: `git revert <bad-sha>` on a branch, review, merge (human).
4. Redeploy the previous good version using the normal deploy process (human).
5. If a feature flag guards the change, switch it off first (fastest).

## 3. Database changes
- Migrations are expand-then-contract. Never drop or rename in the same release.
- Back out with a new down/forward migration file; never edit applied migrations.

## 4. Verify
- Health check is green, error rate back to baseline, the affected flow works.

## 5. Follow-up
- Write a short post-mortem: cause, timeline, fix, and a test or alert to prevent repeat.
- Secrets: reference by name only; rotate any that were exposed.

## Rules
- Cloud/AWS/production access is read-only for the AI agent; humans apply changes.
