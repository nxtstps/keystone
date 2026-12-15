# Principles — the patterns and the why

The `enforce/` gates catch what a machine can check. These principles are the rest — the
patterns to build to, and the reasoning that keeps you from the failures a gate cannot see.
Apply the ones your **tier** turns on (see `tiers/`).

## The enforcement philosophy (why Keystone ships gates, not just advice)

Four lessons, learned the expensive way, that shape everything here:

1. **A rule in prose is a speed bump; a gate in CI is a wall.** Every control that matters is
   enforced by something that *fails the build*, not by someone remembering a doc. If a
   requirement only lives in a README, assume it will be violated — and move it into a gate.

2. **A gate the actor can lift for themselves is not a gate.** No self-serve override, no magic
   commit token, no "I'll skip CI this once." The highest-risk changes require a *different
   person* to approve (escalation), not the author's own say-so.

3. **Ratchet from where you are.** You almost never start clean. Baseline the current
   violations so they don't block you, then make the gate **block new ones** and burn the
   baseline down. Counts may shrink, never grow. This is what makes a messy real project safe
   without a stop-the-world rewrite.

4. **Single source, enforced once.** A rule copied into three docs drifts in three directions.
   State each rule in exactly one place, enforce it in exactly one gate, and link to it.

Everything else is the application of these to a specific risk.

## The patterns
- [`authorization-and-state.md`](authorization-and-state.md) — one `can()` for authz; one
  `transition()` for state changes. No inline role checks or inline status writes.
- [`data-protection.md`](data-protection.md) — classification, input validation, RLS + grants,
  serializers / field minimization.
- [`audit-and-logging.md`](audit-and-logging.md) — audit the mutations; hash-chain at Tier 2;
  never log secrets or PII.
- [`auth-and-sessions.md`](auth-and-sessions.md) — sessions, MFA/AAL2, rate-limits,
  no-enumeration, step-up at the API boundary.
- [`secrets-and-config.md`](secrets-and-config.md) — secrets never in code/logs; config
  discipline; capture-before-overwrite; encryption posture.
- [`frozen-paths-and-change-safety.md`](frozen-paths-and-change-safety.md) — freeze the
  highest-risk files; escalate to change them; additive migrations; show-before-run.
