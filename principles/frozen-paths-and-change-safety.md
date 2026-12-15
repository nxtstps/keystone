# Frozen paths & change safety

## Freeze the highest-risk files (Tier 2)
Some files are so load-bearing that a careless edit is a catastrophe: eligibility/benefit logic,
regulated field maps, the auth/crypto core, committed database migrations. List them in
`.frozen-paths` (see `enforce/.frozen-paths.example`). Changing one requires **human
escalation** — it is not something the author (human or AI) approves for themselves.

Enforce it two ways, so it doesn't depend on anyone remembering:
- a **CI gate** fails any PR whose diff touches a frozen path;
- a **pre-write hook** blocks the edit before it happens (matters when an agent runs with
  permissions bypassed).

There is **no self-serve override** — no label, no magic token. A gate the actor can lift for
themselves is a speed bump. Escalation is the system working, not a failure.

**This applies to the gates themselves.** A CI workflow is editable by the PR that changes it, so
a PR could weaken `.frozen-paths`, raise the ratchet baseline, or edit the workflow *in the same
PR* and sail through. Close that hole: (1) have the gate read its config (frozen-paths list,
baseline, rules) from the **base commit**, not the PR tree; (2) treat any change to the gate's
own files as a frozen-path hit; and (3) back it with **CODEOWNERS + branch protection** on those
files (`enforce/CODEOWNERS`) — the required human reviewer is the real wall, because CI alone is
always author-editable.

## Migrations are additive; never edit a committed one (Tier 1+)
A new migration is normal work. **Editing a committed migration is not** — it causes drift that
silently breaks every future deploy. Destructive migrations (`DROP`/`TRUNCATE`/`DELETE`/
`ALTER ... DROP`/type-narrowing) are human-gated; additive ones can flow. Verify a migration
actually applied to the target after merge — "the tests passed" is not "the column exists."

## Show-before-run + append-only logs for sensitive ops (Tier 2)
For production/sensitive operations (data changes, config flips, access grants): **show the
exact command/change before running it**, get a go, and record it in an **append-only change
log** (correct by adding a new row, never by editing an old one). Leave approvals and one-time
codes to a human. The log is your evidence of what was done, by whom, and when.

## Review the costly-to-reverse (all tiers)
Before anything hard to undo or outward-facing — deleting data, sending on someone's behalf,
publishing, a payment, weakening a control — look at the target and confirm. Prefer the least
destructive option that does the job (archive over hard-delete) and say which you used.
