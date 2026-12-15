// Nxt AI Compliance Keystone — security headers (all tiers, Next.js)
//
// Wire into next.config.(ts|js):  async headers() { return securityHeaders(); }
// Tighten the CSP per project: prefer nonces/hashes over 'unsafe-inline' once the app allows it,
// and add only the exact external origins the app needs (analytics, fonts, APIs).

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",          // TODO: move to nonce/hash; drop 'unsafe-inline'
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",                          // + your API origins
  "form-action 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",                      // clickjacking defense
].join("; ");

const HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: csp },
];

export function securityHeaders() {
  return [{ source: "/:path*", headers: HEADERS }];
}

export default securityHeaders;
