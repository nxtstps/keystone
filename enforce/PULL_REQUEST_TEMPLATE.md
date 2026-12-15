<!-- Copy to the project's .github/PULL_REQUEST_TEMPLATE.md -->

## What & why
<!-- One or two sentences. For an untracked fix: what was wrong, what "done" looks like. -->

## Keystone security checklist
Complete honestly. "N/A" is a valid answer *with a reason*; a blank is not. Full list +
guidance: `security-checklist.md`.

- [ ] **AuthZ** — any new/changed access goes through the policy layer (`can()`), not an inline role check.
- [ ] **Input** — every new/changed route validates its input against a schema before use.
- [ ] **Data** — new tables ship RLS-on + minimal grants in the same migration; responses go through a serializer (no `select *` to the client).
- [ ] **Audit** — create/update/delete on user-affecting data writes an audit event.
- [ ] **Secrets/logs** — no secret or PII in code, logs, or committed env.
- [ ] **Tier 2 only** — sensitive data classified; sensitive mutations audited; no frozen path touched without escalation.
- [ ] **Claims** — nothing here claims a certification/compliance the project doesn't hold ("aligned with", not "compliant").
- [ ] **Gates green** — the Keystone Security workflow passes (secret-scan, dep-audit, semgrep, ratchet).

## Tests / evidence
<!-- What you ran. For data/authz changes: the authenticated test that another user CANNOT read/act. -->
