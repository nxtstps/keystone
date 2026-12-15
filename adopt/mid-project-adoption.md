# Mid-project adoption — ratchet from current

Joining a project that wasn't built to Keystone? **Do not** try to fix everything first — that
blocks adoption and never finishes. You make a messy real project safe by **freezing the current
state and preventing regressions**, then paying the debt down. This is the single most important
adoption pattern.

## The four steps
1. **Assess.** Classify the tier (`../tiers/`). Install the gates in **report-only** mode and run
   them to see where the project actually stands:
   - `node .keystone/scripts/keystone-ratchet.mjs --list` — current violation counts + files.
   - Run semgrep locally against `enforce/semgrep/keystone.yml`.
   - Note missing headers, un-RLS'd tables, PII in logs, inline authz, etc.
2. **Baseline.** Freeze the current state so it doesn't block you:
   - `node .keystone/scripts/keystone-ratchet.mjs --update` → commit `keystone-ratchet.baseline.json`.
   - Semgrep needs no baseline file: on PRs the CI gate runs it with `--baseline-commit`, so only
     findings a PR *adds* fail. The first adoption PR uses its own copies of the rules (the base
     has none yet); every later PR is judged by the base's.
   - The existing violations are now *recorded*, not *blocking*.
3. **Gate forward.** Turn the CI gate ON so it **blocks new** violations. From this commit, the
   project cannot get worse — every PR is held to the standard even while the legacy debt remains.
4. **Burn down.** Pay off the baseline over normal work. The ratchet only lets counts **shrink**;
   each fix lowers the baseline (`--update`). Prioritize by risk: cross-user data exposure and
   authz first, then validation, then the rest.

## What to fix first (highest blast radius)
1. Any **cross-user / cross-tenant data exposure** or **privilege escalation** (authz, RLS). Treat as incidents.
2. **Secrets in the repo/history** — rotate immediately, then purge.
3. **Missing RLS** on tables with real data.
4. **PII in logs.**
5. Everything else, via the ratchet.

## Don't
- Don't flip the gate to "block" before baselining — you'll wall yourself out of your own repo.
- Don't "fix" by loosening the rule or widening the baseline for new code — the baseline only moves **down**.
- Don't claim the project is "compliant" because the gate is green. The gate means *no new
  regressions + a shrinking debt*. Compliance is the human program + external attestation.
