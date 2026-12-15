# Audit & logging

## Audit the mutations (Tier 1+)
Every create/update/delete to user-affecting data writes an **audit event**: who (actor), what
(action + resource), when, and the outcome. Route it through one `logEvent()`-style function so
it is consistent and can't be forgotten per-call.
**Why:** when something goes wrong — a wrong deletion, an unauthorized access, a dispute — the
audit trail is the only record of what actually happened. No trail, no answer.

## Hash-chain it, immutably (Tier 2)
At Tier 2 the audit trail is **tamper-evident and append-only**: each event chains to the prior
(a hash chain), and immutability is enforced **in the database (triggers)**, not just in app
code. Service roles that bypass row-level security must still not be able to edit or delete
audit rows.
**Why:** for regulated/safety data, "we log it" isn't enough — you must be able to show the log
*wasn't altered*. An audit trail an admin can quietly edit is not evidence.
**Note:** don't async-seal a hash chain in a way that races with writes — it will false-flag
tampering. Seal synchronously within the write.

## Never log secrets or PII (all tiers)
Application/operational logs must never contain secrets, tokens, passwords, or PII (emails,
names, sensitive fields). Personal/sensitive context belongs in the **audit trail** (access-
controlled), not in stdout/log aggregation.
```ts
logger.info("account.approved", { reason });        // GOOD — no identity
logger.info("account.approved", { email });         // BAD — PII in logs
```
**Why:** logs are copied, shipped to third parties, and widely readable. A PII leak into logs is
a breach that no amount of app-layer access control contains. **Enforced:** semgrep flags
logging calls whose payload includes known-PII keys (ratcheted).
