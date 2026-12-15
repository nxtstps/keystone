# Secrets & config

## Secrets never in code, logs, or git (all tiers)
- No secret in source, in a committed `.env`, in logs, or in a URL/query string. `.env*` is
  gitignored from the first commit; verify git history is clean (a secret ever committed is
  compromised — rotate it, don't just delete it).
- Secrets live in the platform's secret store (Vercel/Supabase env, or a secrets manager), not
  in the repo. Reference by name.
- **Enforced:** secret-scanning runs in CI and blocks on a hit.

## Config discipline (Tier 1+)
- **Capture before you overwrite.** Before changing any live config/env value, read and record
  its current value — many stores keep no history, and for a security flag the *prior* value is
  the safety question. Don't park a security flag in an "off but inert" state: the next
  unrelated deploy ships it.
- One source of truth per setting; derive, don't duplicate. A base-URL, a feature flag, a
  provider choice — one place, referenced everywhere.
- Fail closed: if a required security config is missing, refuse to start or deny, don't
  silently run insecure.

## Encryption posture (Tier 2)
- **In transit:** TLS everywhere; HSTS; no mixed content.
- **At rest:** rely on the platform's encryption-at-rest, and add **field-level encryption** for
  the most sensitive data (e.g. a PII envelope key) where exposure would be severe.
- **Keys** are managed (a KMS / secret store), rotated, and never in code. Losing a key must not
  silently fail-open to plaintext; a missing key should refuse the operation.
