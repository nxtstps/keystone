# Changelog — Nxt AI Compliance Keystone

Keystone is versioned with semver. A project pins the version it installed (in its
`COMPLIANCE.md`) and re-syncs when it moves. Breaking changes to a gate = a major bump.

## 1.0.0 — 2026-12-15
- Initial release. Engineering slice: `KEYSTONE.md` entry procedure; the three tiers; the
  `principles/` patterns; the `enforce/` gates (CI workflow, semgrep rules, ratchet,
  Supabase RLS template, Next.js security headers, PR template + security checklist,
  frozen-paths example); the pre-launch + Tier-2 readiness checklists; the `adopt/` guides.
- Human-program **companion stub**: NIST-800-53 program model, counsel/insurance/DPA
  playbook, scope-decision template. Flagged as human-owned; to be deepened in 1.1.
- Target stack: Next.js / Postgres / Supabase / Vercel / GitHub.
