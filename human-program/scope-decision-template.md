# Scope decision — stay out of the heaviest regimes by design

**Human-owned decision, recorded like an ADR.** The cheapest compliance is the regime you
*don't* trigger. Decide early what regulated data you will **not** ingest, keep it out by a
guardrail, and stay "overlay-ready" if you ever must adopt it.

Copy this per decision (e.g. CJIS, HIPAA, PCI).

---

## Decision: `<regime, e.g. CJIS / HIPAA / PCI>` — IN or OUT of scope for v1

**Date:** `<>` · **Decider:** `<name>` · **Status:** Accepted

### Context
What triggers this regime, and what data in/near the project could trigger it.

### Decision
- **In / Out of scope:** `<OUT, by design>`.
- **Why it's defensible:** e.g. "the platform does not ingest `<regulated data>`; user-supplied
  `<X>` is `<lower-class metadata>`, not `<regulated class>`; the `<partner/agency>` handles the
  regulated data on their side; our boundary is `<Y>`."
- **Deferred, not refused:** if required later, the path is `<the overlay — e.g. the cloud
  provider's compliant control package / region>` — an overlay, not a re-platform.

### Guardrail (what keeps it true over time)
Any future feature that would store/process/transmit `<regulated data>` is a **scope-change
trigger** → stop + escalate for review before build. Default: keep it out. (Wire this to the
frozen-paths/escalation mechanism.)

### Why safe to defer
- The hosting/stack already supports the overlay (no re-platform).
- The data-classification spine segregates data classes; the regulated data would be a new class.
- Existing crypto / MFA / audit already overlap much of the regime's requirements.

### Consequences
- Unblocks the engineering/compliance work that the undecided scope would have clouded.
- Confirmation from `<the authority who can actually decide — e.g. the partner>` is a
  nice-to-have, not a blocker; if they say otherwise, this decision is superseded and the overlay triggers.

### Related
Link the controls, the data classification, and the partner agreement this rests on.
