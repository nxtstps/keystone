# Data protection

## Input validation on every route (Tier 1+)
Validate every request's input against a schema (Zod) **before** using it; reject invalid
input, don't coerce it.

```ts
const Body = z.object({ caseId: z.string().uuid(), note: z.string().max(5000) });
const parsed = Body.safeParse(await readJson(req));
if (!parsed.success) return badRequest();
```
**Why:** unvalidated input is injection, type-confusion, and logic-bug surface. A schema at the
boundary is the cheapest, highest-leverage control there is. **Enforced:** semgrep flags
handlers that read a body/query without a validator; ratcheted toward zero.

## RLS on + minimal grants, in the same migration (Tier 1+, Postgres/Supabase)
Every new table in a client-reachable schema ships **`ENABLE ROW LEVEL SECURITY`** *and*
`REVOKE ALL ... FROM anon, authenticated` plus the minimal `GRANT` — **in the migration that
creates it.** See `enforce/supabase/0000_keystone_rls_template.sql`.
**Why:** default grants let any JWT read **every column** of a table directly through the data
API (PostgREST), bypassing your app's serializers entirely. A table created without RLS-on is
exposed from the first second it exists. **Enforced:** a migration lint / semgrep rule flags a
`create table` without RLS-on + revoke in the same file.

## Serializers / field minimization (Tier 1+)
Responses are shaped by a **per-surface serializer**, never `select *` straight to the client.
A table's internal or sensitive columns are excluded **by default**; a surface opts fields in.
**Why:** "it wasn't in the UI" is not protection — the field still shipped in the JSON. Minimize
at the serialization boundary so an internal note or a determination rationale can't leak.

## Data classification (Tier 2)
Classify sensitive data explicitly (e.g. **Class A** = most sensitive / safety-critical,
**Class B** = sensitive). The classification **drives handling**: Class A/B fields get audited
access, field-minimized serialization, encryption where warranted, and named access. Make the
classification visible in the schema/types so new code inherits the handling.
**Why:** you cannot protect consistently what you have not named. Classification is the hook
every other sensitive-data control hangs on — and the thing that keeps a new feature from
quietly handling regulated data as if it were ordinary.
