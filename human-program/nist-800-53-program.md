# NIST 800-53 (or chosen framework) — the program model

**Human-owned (CISO + engineering).** A v1.0 stub of the *approach*, not a filled register.

## The reframe that saves months
For most teams, "do NIST" is **not** a build-from-scratch project — it's **sign / fix / decide**:
- **Sign** — most control evidence is policy + documents (ISP, SSP, IR plan, RoPA, retention
  schedule) that need writing/approving + signatures, not invention.
- **Fix** — a minority are *engineering* controls that live in code (access control, audit,
  input validation, boundary protection). **These are exactly the Keystone engineering slice** —
  the gates you already installed are the evidence.
- **Decide** — a few are scope questions (which frameworks apply at all — see
  `scope-decision-template.md`).

So the control framework is mostly closing out a mostly-complete picture, not starting one.

## Two columns, two owners (don't conflate them)
- **Execution = proven** — the engineering reality: is the control actually implemented and
  demonstrable? *(Owned by engineering / the AI; this is what the Keystone gates prove.)*
- **Status = assessed** — the compliance grade an assessor/CISO assigns. *(Owned by a human.)*

A control can be *proven in code* but *not yet assessed green* — and that's fine. Keep the two
columns separate so "we built it" never masquerades as "an auditor accepted it."

## How Keystone plugs in
Map each framework control to the Keystone control that satisfies its engineering part:
- Access control → the policy layer (`can()`) + RLS (`authorization-and-state`, `data-protection`).
- Audit → the audit trail + immutability (`audit-and-logging`).
- System integrity / config → the CI gates, ratchet, frozen paths (`frozen-paths-and-change-safety`).
- Identification/authn → MFA/AAL2 (`auth-and-sessions`).
- Boundary protection → headers, origin isolation, the front door.
- Contingency → backups + a restore drill.

Keep **one** register (a tracker), pin a version, and don't copy it into every project.

## What to fill in per project (the stub's TODOs)
- [ ] Pick the framework(s) actually in scope (NIST 800-53 / SOC 2 / sector overlays).
- [ ] Map controls → Keystone engineering evidence (the table above, expanded).
- [ ] Draft/adopt the document stack (counsel owns wording).
- [ ] Assign the assessed-status owner (CISO).
