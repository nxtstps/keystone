# Tier 2 — Sensitive / Regulated

**Applies when:** the project touches **regulated or specially-sensitive data** — health/medical,
criminal-justice, financial/payment, biometric, precise location, data about children,
immigration status, survivor/abuse/safety data, or anything whose exposure could **physically
endanger** a person or carry legal/regulatory weight.

Tier 2 **includes all of Tier 1 and Tier 0**, and adds the controls that regulators, auditors,
insurers, and a pen-tester will look for — and that a real person's safety may depend on.

## Controls this tier adds

| Control | What good looks like | Where |
|---|---|---|
| **Data classification** | Sensitive fields are explicitly classified (e.g. Class A / Class B). Classification drives handling: what is logged, serialized, encrypted, access-gated. | `principles/data-protection.md` |
| **Immutable, hash-chained audit** | Audit events are tamper-evident (hash-chained) and cannot be edited or deleted — enforced in the DB (triggers), not just app code. Every sensitive-data access and mutation is logged. | `principles/audit-and-logging.md` |
| **MFA / step-up auth** | Multi-factor enforced for privileged/admin access (AAL2), enforced at the **API boundary**, not just the UI shell. | `principles/auth-and-sessions.md` |
| **Named / field-level access** | Access to the most sensitive fields is restricted to named roles/people and logged; "who can see this, and did they" is answerable. | `principles/data-protection.md` |
| **Frozen paths + escalation** | The highest-risk files (eligibility logic, field maps, auth core, committed migrations) are frozen: changing one requires human escalation, enforced by a CI gate + a pre-write hook. A gate the actor can lift for themselves is not a gate. | `principles/frozen-paths-and-change-safety.md`, `enforce/.frozen-paths.example` |
| **Two-gate readiness** | Gate 1: live but **closed** (no real users, demo data only). Gate 2: open to real users only **after** the controls below are met **and an external pen test passes**. You do not flip from closed to open without clearing the gate. | `checklists/tier-2-readiness-gate.md` |
| **Scope-by-design** | Decide early what regulated data you will **not** ingest, to stay out of the heaviest regimes (e.g. CJIS/HIPAA) unless required; keep it out by a guardrail; stay "overlay-ready" if you must adopt it later. Record the decision. | `human-program/scope-decision-template.md` |
| **Sub-processor register + DPAs** | Every third party that touches sensitive data is in a register with a signed DPA; the highest-sensitivity outbound flows (e.g. OCR of documents) are reviewed before they ship. | `human-program/counsel-insurance-dpa-playbook.md` |
| **Encryption posture** | In transit (TLS) and at rest; sensitive field-level encryption where warranted; keys managed, not in code. | `principles/secrets-and-config.md` |
| **NIST-800-53 register** | Controls mapped and tracked ("sign / fix / decide, not create"); the engineering slice proven, the assessed status owned by a human (CISO). | `human-program/nist-800-53-program.md` |
| **External validation** | An independent **pen test** (and, as the business requires, SOC 2 / sector frameworks) on the near-final surface — the point-in-time step, timed late, not early. | `human-program/` |

## Install (Tier 2) — Tier 1 plus:
1. Turn on the Tier-2 semgrep rules (PII-in-logs, missing audit on sensitive mutation, raw grant).
2. `enforce/.frozen-paths.example` → `.frozen-paths` + the frozen-paths CI gate + pre-write hook.
3. Stand up the data-classification + hash-chained audit patterns (principles/).
4. Open the **human-program** companion — counsel, insurance, DPAs, the NIST register, pen test.
   **These are human-owned; the AI installs the engineering gates and surfaces the rest.**

## Verify
- Everything in Tier 1, **plus** the full `checklists/tier-2-readiness-gate.md` cleared before
  opening to real users — including the items only a human can sign off.
- The project stays at **Gate 1 (closed, demo data)** until that gate is cleared.

## Honesty at this tier
A Tier-2 project is where a false "we're HIPAA compliant" claim does real harm. Keep to
"aligned with," surface what is not yet done, and never let the engineering gates masquerade
as the human attestations they cannot replace.
