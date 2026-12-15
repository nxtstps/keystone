# Tier 1 — Standard / User Data

**Applies when:** the project has **user accounts, authentication, or stores ordinary personal
data** (names, emails, profiles, ordinary app content) — the typical SaaS app — but **not**
regulated/specially-sensitive data (if it does, you are **Tier 2**).

Tier 1 **includes all of Tier 0**, and adds the controls that stop the common, serious ways a
normal app leaks or lets the wrong person act.

## Controls this tier adds

| Control | What good looks like | Keystone enforcement | Where |
|---|---|---|---|
| **One authorization layer** | Every authz decision goes through a single `can()`-style policy function. No inline role checks (`if (user.role === 'admin')`) as the final authority — they drift and get bypassed. | semgrep flags inline role checks as final authority; the ratchet baselines + blocks new ones. | `principles/authorization-and-state.md` |
| **Input validation on every route** | Every API route validates its input against a schema (Zod) before use; reject, don't coerce. | semgrep flags handlers that read `req`/body without a validator; ratcheted to 0. | `principles/data-protection.md` |
| **RLS on + minimal grants** | Every new Postgres table ships `ENABLE RLS` **and** `REVOKE`/minimal `GRANT` **in the same migration**. Default grants let any JWT read every column via the data API. | semgrep + a migration lint flag a `create table` in `public` without RLS-on in the same file. | `enforce/supabase/` |
| **Field minimization** | API responses are shaped by a per-surface serializer, not `select *`. A table's internal columns never reach the client by default. | `security-checklist.md` + pattern. | `principles/data-protection.md` |
| **Audit the mutations** | Every create/update/delete to user-affecting data writes an audit event (who, what, when). | pattern + checklist (hash-chaining is Tier 2). | `principles/audit-and-logging.md` |
| **Auth & session hygiene** | Proper session handling; rate-limit auth + sensitive endpoints; constant-time, no account enumeration; secure cookies / token handling. | `principles/auth-and-sessions.md` + checklist. | — |
| **Privacy baseline** | A real privacy policy + terms; a data-deletion path; cookie/consent handled honestly. | `security-checklist.md` | `human-program/` (wording = human/counsel) |
| **The ratchet** | Pre-existing issues are baselined; **no new** authz/validation/RLS violations can land. | `enforce/scripts/keystone-ratchet.mjs`. | `adopt/mid-project-adoption.md` |

## Install (Tier 1) — Tier 0 plus:
1. `enforce/semgrep/keystone.yml` (Tier-1 rules active) + the CI gate's semgrep + ratchet jobs.
2. `enforce/scripts/keystone-ratchet.mjs` + commit a baseline (`keystone-ratchet.baseline.json`).
3. `enforce/supabase/0000_keystone_rls_template.sql` as the pattern for every new table.
4. Adopt the `can()` authorization layer and the per-route validator pattern (principles/).

## Verify
- CI green incl. semgrep + ratchet; ratchet count not rising.
- `checklists/pre-launch-security.md` (Tier-1 section) before launch — includes an authenticated
  test that a user **cannot** read or act on another user's data (the test the unit tests miss).
