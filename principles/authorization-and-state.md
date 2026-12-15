# Authorization & state changes

**Tier 1+.**

## Authorization goes through one function

Every authorization decision runs through a **single policy function** — `can(actor, action,
resource)` — that is the *final* authority. Not an inline check scattered through routes.

```ts
// GOOD
if (!can(ctx, "case:read", caseId)) return forbidden();

// BAD — inline role check as the final authority
if (ctx.user.role === "admin") { /* ... */ }   // drifts, gets copied wrong, bypassed
```

**Why:** inline checks spread, diverge, and are the single most common source of
privilege-escalation bugs. One function is one place to get right, to test, and to audit. A
real escalation chain reachable from public signup is exactly what this prevents.

**Watch:** client-side role values are a convenience, never an authority — the server decides.
Role *names* also drift between layers (a client enum ≠ a DB enum); compare like for like.

**Enforced by:** semgrep flags inline role comparisons used as a final gate; the ratchet
baselines existing ones and blocks new ones.

## State changes go through one function

Status/lifecycle changes run through a **single `transition()`** (or equivalent state machine),
never an inline `.update({ status })`. The transition function is where the legal-move check,
the audit write, and any side effects live — atomically.

**Why:** scattered status writes skip the rules and the audit trail, and produce impossible
states. One choke point keeps the lifecycle honest and logged.

**Enforced by:** semgrep flags direct status updates outside the transition layer (ratcheted).

## The shape
Organize server logic so these are structural, not optional: a thin route → a service that
composes a **policy** layer (authz) and a **repository** layer (data access), with a
**serializer** on the way out (see data-protection). When authz, data access, and
serialization each have one home, the gates have one place to check.
