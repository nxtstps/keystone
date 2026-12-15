# Pre-launch security checklist

Run before a launch (or a major surface going live). Scope to the project's **tier**. This is
the "look before you ship" pass; the per-PR `security-checklist.md` is the ongoing one.

## All tiers (Tier 0+)
- [ ] Security headers verified **on a real response** from the deployed URL (curl it), not just present in config.
- [ ] No secrets in the repo or its git history; `.env*` gitignored; CI secret-scan green.
- [ ] Dependencies: no known high/critical; lockfile committed; external scripts pinned to exact versions.
- [ ] No tracking/analytics the privacy posture doesn't disclose.
- [ ] No copy claims a certification/compliance the project doesn't hold.
- [ ] The Keystone CI gate is on and green on the default branch.

## Tier 1+ (user data)
- [ ] Authorization: an authenticated test proves a user **cannot** read or act on another user's data (the test that unit tests miss).
- [ ] Every route validates input; the ratchet count is at baseline or lower.
- [ ] Every table has RLS on + minimal grants; spot-check via the data API that a JWT cannot read a table it shouldn't.
- [ ] Responses are serialized; no internal column leaks in the JSON.
- [ ] Mutations write audit events; a spot-check shows who/what/when.
- [ ] Sensitive endpoints are rate-limited and non-enumerating; password reset can't be used to deny a user access.
- [ ] A privacy policy, terms, and a data-deletion path exist.

## Tier 2 (sensitive/regulated)
Do **not** open to real users until the full `tier-2-readiness-gate.md` is cleared. Highlights:
- [ ] Sensitive data classified; sensitive access + mutations audited; audit trail immutable.
- [ ] MFA/AAL2 enforced at the API boundary for privileged access; recovery path exists.
- [ ] Frozen paths set + the gate + pre-write hook active.
- [ ] Encryption in transit + at rest; field-level where warranted; keys managed.
- [ ] The human-program items are done or explicitly accepted-as-risk by a named owner: counsel review, DPAs, sub-processor register, insurance, the NIST register, and **an external pen test on the near-final surface**.
