# Nxt AI Compliance Keystone — AI entry file (read this first)

You are an AI agent working on a software project. **Keystone is the security + compliance
standard this company builds every project to.** Your job is to bring this project up to —
and keep it at — the Keystone standard, whether you are starting it or joining it mid-flight.

Keystone is **tiered**: a marketing site should not carry the controls of a health-data app.
So you do not apply everything — you classify the project, then apply **that tier's** controls.

Keystone **ships the enforcement, not just the advice.** You will install real CI gates,
semgrep rules, database and header templates, and checklists into the project's own repo, so
the standard is held by machinery, not by anyone remembering it. A rule in prose is a speed
bump; a gate in CI is a wall. Prefer the wall every time.

**Target stack (v1.0):** Next.js · Postgres · Supabase · Vercel · GitHub. The `enforce/`
assets are concrete for this stack. The `principles/` are stack-agnostic and carry to any
stack (e.g. GCP/Cloud SQL) — port the gates, keep the principles.

---

## The one rule that governs everything

> **"Aligned with," never "compliant" or "certified."** Keystone makes a project *build to
> the standard and be ready to prove it.* It does not make anything compliant — compliance is
> earned through implementation plus external attestation (audit, pen test, counsel). Never
> let the project's copy, README, or marketing claim a certification it does not hold. This is
> a security control: a false compliance claim is a liability.

---

## STEP 1 — Classify the tier (do this before touching anything)

Answer honestly about the data and blast radius. Pick the **highest** tier any answer triggers.

- **Does the project store/process ANY personal data, user accounts, or authentication?**
  - No → **Tier 0 (Public / No-Data)**.
  - Yes → at least **Tier 1 (Standard / User Data)**.
- **Does it touch REGULATED or specially-sensitive data?** — health/medical, criminal-justice,
  financial/payment, biometric, precise location, data about children, immigration status,
  survivor/abuse/safety data, or anything whose exposure could physically endanger a person.
  - Yes → **Tier 2 (Sensitive / Regulated)**.

Tiers are **cumulative**: Tier 2 includes everything in Tier 1 and Tier 0.

Then open **`tiers/tier-<n>-*.md`** — it lists exactly which controls and which `enforce/`
assets that tier turns on. **State the tier and the reason in the project (a `COMPLIANCE.md`
or the PR), so the choice is visible and can be challenged.** When unsure between two tiers,
pick the higher one and say why.

---

## STEP 2 — Install that tier's gates (into the PROJECT's repo)

Copy the tier's `enforce/` assets into the project and wire them up. For the full stack this is:

1. **CI gate** — `enforce/github/workflows/keystone-security.yml` → the project's
   `.github/workflows/`. It runs secret-scan, dependency-audit, semgrep, and (Tier 1+) the
   ratchet. This is the wall.
2. **Static rules** — `enforce/semgrep/keystone.yml` → the project (referenced by the CI gate).
3. **Ratchet (Tier 1+)** — `enforce/scripts/keystone-ratchet.mjs` + a committed baseline, so
   pre-existing issues are frozen in place and **no new ones** can land. (See mid-project below.)
4. **Database (Tier 1+, Supabase/Postgres)** — adopt `enforce/supabase/` : every new table
   ships **RLS enabled + minimal grants in the same migration** (default grants are forgeable).
5. **Headers (all tiers, Next.js)** — `enforce/next/security-headers.ts` into `next.config`.
6. **PR discipline** — `enforce/PULL_REQUEST_TEMPLATE.md` + `enforce/security-checklist.md`.
7. **Frozen paths (Tier 2)** — `enforce/.frozen-paths.example` → `.frozen-paths`, listing the
   files that may only change by human escalation.
8. **Protect the gate itself** — `enforce/CODEOWNERS` → `.github/CODEOWNERS`, and turn on branch
   protection with "Require review from Code Owners" on the gate files (workflow, `.keystone/`,
   the baseline, `.frozen-paths`). A CI gate a PR author can edit is not a gate; the required
   reviewer is the real backstop. (The gate jobs also read their config from the base commit as
   defense in depth.)

Pin the Keystone **version** you installed in the project's `COMPLIANCE.md` (see `VERSION`),
so the project can be re-synced when the standard moves. **Do not copy-fork and diverge.**

---

## STEP 3 — Build to the tier's patterns

As you write code, follow the patterns in **`principles/`** for the controls your tier turns on:
authorization-and-state, data-protection, audit-and-logging, auth-and-sessions,
secrets-and-config, frozen-paths-and-change-safety. The CI gate catches many violations, but
the gate only knows what it is told — the principles are what keep you from the ones it cannot
see. Match the project's existing patterns; don't fight a convention that already meets the bar.

---

## STEP 4 — Verify at the gates (don't claim; check)

- Every PR: the CI gate is green and the `security-checklist.md` is honestly completed.
- Before any launch: run **`checklists/pre-launch-security.md`**.
- **Tier 2 only:** the project does not open to real users until **`checklists/tier-2-readiness-gate.md`**
  is cleared — including the items only a human can finish (counsel, pen test, insurance; see
  `human-program/`). You cannot check those off yourself. Surface them; don't skip them.

Report status with evidence (the gate output, the checklist), never with assertion.

---

## Joining a project mid-flight — ratchet from current, don't boil the ocean

Do **not** try to fix every pre-existing issue before you can start. That blocks adoption and
never happens. Instead:

1. **Assess** — classify the tier; run the gates in report-only mode to see where the project
   actually stands.
2. **Baseline** — commit the current violation set as the ratchet baseline (`enforce/scripts/`
   writes this). Existing issues are now *frozen*, not blocking.
3. **Gate forward** — turn the CI gate on to **block new** violations. From this moment the
   project cannot get worse.
4. **Burn down** — pay off the baseline over time; the ratchet only ever lets the count shrink.

This is how you make a messy real project safe without a stop-the-world rewrite. The ratchet,
not a heroic cleanup, is the mechanism.

---

## What Keystone is NOT

- It is **not** a substitute for a human program. The `human-program/` companion lists the
  work no tool can finish — counsel, insurance, DPAs, external pen test, the NIST register
  sign-offs. You install the engineering gates; **humans own the attestations.**
- It is **not** a certification. See the one rule at the top.
- It is **not** one-size-fits-all. If you apply Tier 2 to a brochure site you have wasted
  effort; if you apply Tier 0 to a health app you have shipped a liability. **Classify first.**
