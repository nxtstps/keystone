# Auth & sessions

## Sessions & tokens (Tier 1+)
- Use a vetted auth provider / library; don't hand-roll crypto or session handling.
- Server decides identity and role on every request; the client's claimed role is never the
  authority (see authorization-and-state).
- Cookies: `HttpOnly`, `Secure`, `SameSite`. Bearer tokens: short-lived, scoped, never logged.
- **Know your model's blast radius.** If sessions are client-held (localStorage/bearer, no
  server-readable cookie), then **same-origin code can read the token** — which is a concrete
  reason to keep untrusted/marketing code on a *different origin* than the app (origin
  isolation). Decide and document the model.

## Rate-limit the sensitive endpoints (Tier 1+)
Login, signup, password-reset, and other abuse-prone or expensive endpoints are rate-limited.
Keep responses **constant-time and non-enumerating**: "if this account exists, we sent a link"
— never reveal whether an account/email exists. Don't let a reset or lockout mechanism become a
way for a third party to deny someone access to their own account.

## MFA / step-up at the API boundary (Tier 2)
Privileged and admin access requires multi-factor (AAL2). Enforce it **at the API boundary**,
not only in the UI shell — a stolen AAL1 token must not be able to call privileged APIs
directly. Provide a real recovery path (recovery codes + an admin reset) so a lost device
isn't a permanent lockout; today's missing recovery path is tomorrow's support emergency.

## CAPTCHA / anti-abuse (Tier 1/2, as needed)
If you add a CAPTCHA, wire it on **every** path it must guard, not just signup. A classic
outage: enabling CAPTCHA on the provider turns it on for *login too*, and every existing user
is locked out. Test the whole auth surface after any anti-abuse change.
