# Quickstart — adopt Keystone on a project

## If you're an AI
Read [`../KEYSTONE.md`](../KEYSTONE.md) and follow it: classify the tier → install that tier's
`enforce/` assets into this project → build to the `principles/` → verify at the gates. That file
is the whole procedure.

## If you're a human handing this to an AI
Paste this at the start of a project (or mid-project):

> Adopt the Nxt AI Compliance Keystone standard (`<link to the keystone repo>`). Read its
> `KEYSTONE.md`, classify this project's tier, install that tier's gates into our repo, and build
> to its principles. If joining mid-project, use the ratchet-from-current method
> (`adopt/mid-project-adoption.md`). Report the tier you chose and why, and the gates you installed.

## New project — the short path
1. Classify the tier (Tier 0 / 1 / 2) — see `../tiers/`. Record it in a `COMPLIANCE.md` with the Keystone version.
2. Copy that tier's `enforce/` assets into the repo:
   - `enforce/next/security-headers.ts` → wire into `next.config`.
   - `enforce/github/workflows/keystone-security.yml` → `.github/workflows/` (keep your tier's jobs).
   - `enforce/semgrep/keystone.yml` + `enforce/scripts/keystone-ratchet.mjs` → `.keystone/` (Tier 1+).
   - `enforce/PULL_REQUEST_TEMPLATE.md` → `.github/`; `enforce/security-checklist.md` → the repo.
   - Tier 2: `enforce/.frozen-paths.example` → `.frozen-paths`.
3. `node .keystone/scripts/keystone-ratchet.mjs --update` to set the initial baseline (should be 0 on a clean start).
4. Build to `../principles/`. Open PRs with the template; the CI gate is the wall.
5. Before launch: `../checklists/pre-launch-security.md` (+ the Tier-2 gate if Tier 2).

## Tier 2 — also
Open the `../human-program/` companion and start the external long-leads (counsel, insurance,
DPAs) **now**, in parallel. The pen test comes last, on the near-final surface.
