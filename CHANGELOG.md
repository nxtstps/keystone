# Changelog — Nxt AI Compliance Keystone

Keystone is versioned with semver. A project pins the version it installed (in its
`COMPLIANCE.md`) and re-syncs when it moves. Breaking changes to a gate = a major bump.

## 2.0.0 — 2026-12-15
Fixes found adopting Keystone mid-project on a Next.js app with a `src/` folder (SouthLake CRM).
**Major** because a wider scan can raise an installed project's ratchet counts (a gate change).

**Upgrade:** copy the changed files, run `node .keystone/scripts/keystone-ratchet.mjs --list`,
review any new hits (fix them, or accept them in `COMPLIANCE.md`), then `--update` once and
commit. Re-wire the headers with the new options (below).

- **`src/` layouts are scanned.** The ratchet and the semgrep rules now cover `src/app/api`,
  `src/pages/api` and `src/lib/server`, not only top-level `app/api`, `pages/api` and `lib/server`.
- **`nosemgrep` can't hide a finding:** semgrep runs with `--disable-nosem` (an inline comment
  is a self-serve override).
- **Tier filter for semgrep:** the Tier-2 rules (PII in logs, mutation without audit) are
  excluded unless `TIER2: "true"`; before, a Tier-1 project ran every rule.
- **Semgrep ratchets too:** on PRs it reports only findings the PR adds (`--baseline-commit`),
  so mid-project adoption doesn't block on findings already on the base branch.
- **First adoption works:** when the base has no `.keystone/` yet, the adopting PR's own rules,
  ratchet and baseline are used (once). Afterwards everything still comes from the base.
- **Secret scan without a licence:** `gitleaks-action` needs a paid licence for
  organization-owned repos; the template now runs the pinned, checksum-checked gitleaks binary.
- **Headers template** takes options: extra `connect`/`media` origins (e.g. Supabase),
  `allowDevices` (microphone/camera for apps that record or capture), and `dev` (adds
  `'unsafe-eval'` and `ws:` for `next dev` only; the plain template broke `next dev`). Adds
  `object-src 'none'` and `media-src`.
- **Headers check** now requires `next.config` to *return* the headers, not just mention them,
  and skips `node_modules`.
- CI Node 20 → 24 (match the project's version).

## 1.0.3 — 2026-12-15
- **Frozen-paths job fails CLOSED on a diff error.** A failed `git diff` inside a process
  substitution yielded an empty change list and silently passed; now the diff is captured to a
  file with its exit code checked (and `git merge-base` is verified first), failing the job if
  git can't produce the diff.

## 1.0.2 — 2026-12-15
Close three more subtle CI-gate-bypass vectors found by the adversarial security review (defense
in depth on top of the CODEOWNERS backstop):
- **`.semgrepignore`** is now restored from the base ref (or removed) before semgrep runs, and
  semgrep runs with `--x-ignore-semgrepignore-files` — a PR can't exclude its own files.
- **Frozen-path diff** uses `--no-renames` so a rename lists both the old (frozen) and new path,
  and `core.quotePath=false -z` (NUL-separated) so path quoting can't dodge the regex.
- `.semgrepignore` and `.github/CODEOWNERS` added to the always-frozen gate-file set + CODEOWNERS.

## 1.0.1 — 2026-12-15
Harden the gates against the thing Keystone itself warns about — a PR author bypassing the gate.
(Caught by an automated security review of the 1.0.0 push; Keystone dogfooding its own
"no self-serve override" principle.)
- **Ratchet** reads its baseline from the **base ref** in CI (`KEYSTONE_BASELINE_FILE`), so a PR
  can't pass by raising its own baseline; the workflow runs the script + rules from the base too.
- **Frozen-paths** job reads the pattern list from the **base commit** and treats any change to
  the gate's own files (`.frozen-paths`, the workflow, `.keystone/`, the baseline) as a
  frozen-path hit.
- **New `enforce/CODEOWNERS`** template + guidance: CI is always author-editable, so the real
  backstop for the gate files is CODEOWNERS + branch protection. Documented in the workflow,
  the frozen-paths principle, and the install steps.

## 1.0.0 — 2026-12-15
- Initial release. Engineering slice: `KEYSTONE.md` entry procedure; the three tiers; the
  `principles/` patterns; the `enforce/` gates (CI workflow, semgrep rules, ratchet,
  Supabase RLS template, Next.js security headers, PR template + security checklist,
  frozen-paths example); the pre-launch + Tier-2 readiness checklists; the `adopt/` guides.
- Human-program **companion stub**: NIST-800-53 program model, counsel/insurance/DPA
  playbook, scope-decision template. Flagged as human-owned; to be deepened in 1.1.
- Target stack: Next.js / Postgres / Supabase / Vercel / GitHub.
