# Tier 2 — readiness gate (closed → open to real users)

A Tier-2 project runs **two gates**. You do not skip from one to the other.

- **Gate 1 — live but CLOSED:** the system is deployed and exercisable, but **no real
  user data** — signups closed, demo/synthetic data only. You can build, prove, and demo here
  safely because nothing real is at risk.
- **Gate 2 — OPEN to real users:** only after **every** item below is met (or explicitly
  accepted as a risk by a named owner). Crossing this line is a deliberate, logged decision —
  never a default, never an AI's call alone.

The AI installs and can verify the **engineering** items. The **human** items it can only
surface — they are owned by a person (founder/CISO/counsel) and cannot be checked off in code.

## Engineering (AI can verify)
- [ ] All Tier-1 + Tier-2 controls in place and their gates green.
- [ ] Data classification complete; sensitive access/mutation audited; audit immutable (DB-enforced).
- [ ] MFA/AAL2 at the API boundary; recovery path; no account-enumeration.
- [ ] Frozen paths + escalation active.
- [ ] Encryption in transit + at rest; field-level where warranted; keys managed.
- [ ] Input validation ratchet at 0 (or a documented, accepted remainder).
- [ ] A seeded "break-glass" test: confirm the worst-case cross-user / privilege-escalation paths are closed.

## Human-owned (AI surfaces, a person signs)
- [ ] **External penetration test** passed on the **near-final surface** (not an early skeleton). Findings triaged + critical/high fixed.
- [ ] **Legal counsel** has reviewed the terms, privacy policy, and any beta/user agreement; wording is "aligned with", not overclaiming.
- [ ] **Cyber insurance** bound (posture report provided to the broker).
- [ ] **DPAs signed** with every sub-processor touching sensitive data; the **sub-processor register** is current.
- [ ] **Scope decisions** recorded (e.g. CJIS/HIPAA applicability — in/out, and the guardrail that keeps it so). See `../human-program/scope-decision-template.md`.
- [ ] **The control register** (NIST-800-53 or chosen framework) reviewed; engineering slice proven, assessed status owned by the CISO. See `../human-program/nist-800-53-program.md`.
- [ ] A named person has **explicitly authorized** opening to real users, and it's logged.

> If any human item is "accepted as risk" rather than done, that acceptance is written down,
> owned by a name, and time-boxed. Silence is not acceptance.
