# Nxt AI Compliance Keystone

**The company security + compliance standard every tech project is built to.** Hand it to an
AI (or an engineer) at the start of a project or in the middle of one, and the project gets
brought up to — and held at — a consistent, tiered, *enforced* security and compliance bar.

- **AI starts here:** [`KEYSTONE.md`](KEYSTONE.md). That one file tells an agent how to
  classify the project, install the gates, build to the patterns, and verify.
- **Tiered** — controls scale to the project's risk: Tier 0 (public/no-data), Tier 1
  (standard/user-data), Tier 2 (sensitive/regulated). You apply one tier, not everything.
- **Enforced, not advised** — Keystone ships real CI gates, semgrep rules, DB/header
  templates, a ratchet, and checklists. The standard is held by machinery, not memory.

## The one rule
**"Aligned with," never "compliant" or "certified."** Keystone makes a project build to the
standard and be ready to prove it. Compliance is earned through implementation + external
attestation. A false compliance claim is a liability, not a feature.

## Target stack (v1.0)
Next.js · Postgres · Supabase · Vercel · GitHub. The `enforce/` assets are concrete for this
stack; `principles/` are stack-agnostic and port to any stack (e.g. GCP/Cloud SQL).

## What's in here
| Path | What |
|---|---|
| [`KEYSTONE.md`](KEYSTONE.md) | The AI entry file — the operating procedure. |
| [`tiers/`](tiers/) | What each tier turns on, concretely. |
| [`principles/`](principles/) | The patterns + the *why* (stack-agnostic). |
| [`enforce/`](enforce/) | **The actual gates** — CI, semgrep, ratchet, DB/header templates, PR checklist, frozen-paths. |
| [`checklists/`](checklists/) | Pre-launch security review + the Tier-2 readiness gate. |
| [`human-program/`](human-program/) | The companion: the compliance work **no tool can finish** (counsel, insurance, DPAs, NIST register, pen test). |
| [`adopt/`](adopt/) | Quickstart + mid-project adoption guide. |

## Adopt it
- **New project:** paste this repo's link (or `KEYSTONE.md`) to your AI, or read
  [`adopt/QUICKSTART.md`](adopt/QUICKSTART.md).
- **Existing project:** [`adopt/mid-project-adoption.md`](adopt/mid-project-adoption.md) — the
  ratchet-from-current method (baseline what's there, block new, burn down).
- **Pin a version.** Record the Keystone version a project installed (see [`VERSION`](VERSION))
  in the project's `COMPLIANCE.md`. Don't copy-fork and diverge — re-sync when the standard moves.

## Provenance
Distilled from the security + compliance posture a real regulated GovTech platform landed on:
CI-enforced authorization/audit/data-isolation laws, data classification, hash-chained audit,
RLS-on-by-default, input-validation ratchets, scope-by-design, the two-gate readiness model,
and the sign/fix/decide compliance program. The lessons are generalized; the domain specifics
are not carried over.
