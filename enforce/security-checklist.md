# Keystone security checklist (per change)

Run this on any change that touches data, authorization, money, auth, or user-affecting
behavior. **An honest "N/A — because X" is fine; a blank or a reflexive "yes" is not.** The
checklist is a prompt to *look*, not a box to tick.

## 1. Authorization
- [ ] Every new/changed read and write is gated by the policy layer (`can()`), not an inline role check.
- [ ] The server — not the client's claimed role — makes the decision.
- [ ] A user cannot read or act on **another** user's / another tenant's data (you tested this as an authenticated request, not just a unit test).

## 2. Input & output
- [ ] Every new/changed route validates its input against a schema; invalid input is rejected, not coerced.
- [ ] Responses are shaped by a serializer; no internal/sensitive column ships by default; no `select *` to the client.

## 3. Data at rest
- [ ] New tables: RLS enabled + minimal grants, in the same migration.
- [ ] Migration is additive; no committed migration was edited; destructive changes were human-gated.
- [ ] (Tier 2) New sensitive fields are classified; handling (audit, serialize, encrypt, access) follows the class.

## 4. Audit & logs
- [ ] Create/update/delete on user-affecting data writes an audit event (who/what/when).
- [ ] No secret or PII in application/operational logs.
- [ ] (Tier 2) Sensitive-data access and mutation are audited; the trail is immutable.

## 5. Auth & abuse
- [ ] Sensitive endpoints (login/signup/reset) are rate-limited and non-enumerating.
- [ ] (Tier 2) Privileged access enforces MFA/AAL2 at the API boundary; a recovery path exists.
- [ ] Any anti-abuse change (CAPTCHA, lockout) was tested across the **whole** auth surface, not just the one endpoint.

## 6. Secrets & config
- [ ] No new secret in code/logs/committed env; `.env*` gitignored.
- [ ] Any live config/flag changed was read + recorded first; nothing parked "off but inert".
- [ ] Required security config fails closed when missing.

## 7. Claims & blast radius
- [ ] No copy/marketing claims a certification the project doesn't hold ("aligned with", not "compliant/certified").
- [ ] Anything hard to reverse or outward-facing (delete, send, publish, pay, weaken a control) was confirmed first; least-destructive option used.
- [ ] (Tier 2) No frozen path touched without human escalation.
