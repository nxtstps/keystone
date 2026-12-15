# Tier 0 — Public / No-Data

**Applies when:** the project stores/processes **no** personal data, **no** user accounts, and
**no** authentication. Marketing sites, static docs, brochureware, internal tools with no PII.

If any user account, personal data, or auth exists, you are at least **Tier 1** — stop and use
that tier.

Tier 0 is the floor **every** project meets (Tiers 1 and 2 include it).

## Controls this tier turns on

| Control | How Keystone enforces it | Asset |
|---|---|---|
| **Security headers** on every response | HSTS, X-Content-Type-Options, X-Frame-Options/`frame-ancestors`, Referrer-Policy, Permissions-Policy, a CSP. | `enforce/next/security-headers.ts` |
| **Secrets hygiene** | No secrets in code, logs, or committed env files; secret-scanning in CI; `.env*` gitignored. | CI gate (secret-scan job) + `principles/secrets-and-config.md` |
| **Dependency hygiene** | `npm audit` (high/critical) + lockfile committed; pin external scripts to exact versions. | CI gate (dep-audit job) |
| **No silent tracking** | No third-party analytics/ad/tracking without a stated reason; prefer privacy-preserving. | `security-checklist.md` |
| **Honest claims** | No "compliant/certified/secure" marketing claim the project cannot back. | The one rule (`KEYSTONE.md`) |
| **Baseline CI** | The project builds and the Keystone security workflow runs on every PR. | `enforce/github/workflows/keystone-security.yml` |

## Install (Tier 0)
1. `enforce/next/security-headers.ts` → wire into `next.config`.
2. `enforce/github/workflows/keystone-security.yml` → `.github/workflows/` (the Tier-0 jobs:
   secret-scan, dep-audit, headers-check run for everyone).
3. `enforce/PULL_REQUEST_TEMPLATE.md` + `enforce/security-checklist.md`.
4. Confirm `.env*` is gitignored; no secrets in the repo history.

## Verify
- CI green; headers present on a real response (curl the deployed URL).
- `checklists/pre-launch-security.md` (the Tier-0 section) before launch.

Tier 0 is small on purpose. The point is that *even a brochure site* ships headers, keeps
secrets out of git, and does not lie about its posture.
