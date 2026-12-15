// Nxt AI Compliance Keystone — security headers (all tiers, Next.js)
//
// Wire into next.config.(ts|js):
//   async headers() { return securityHeaders({ connect: [process.env.NEXT_PUBLIC_SUPABASE_URL], dev: process.env.NODE_ENV !== "production" }); }
// Tighten the CSP per project: prefer nonces/hashes over 'unsafe-inline' once the app allows it,
// and add only the exact external origins the app needs (APIs, analytics, fonts, storage).
// Record any change from this template in the project's COMPLIANCE.md.

type Options = {
  /** Extra origins the browser may call (e.g. the Supabase URL). Paths are stripped to the origin. */
  connect?: (string | undefined)[];
  /** Extra origins for images and media (e.g. a storage bucket the screens load from directly). */
  media?: (string | undefined)[];
  /** Device features the app's own pages use, e.g. ["microphone"] for voice notes, ["camera"] for photo capture. */
  allowDevices?: ("camera" | "microphone" | "geolocation")[];
  /** true only in `next dev`: React's dev tooling needs 'unsafe-eval' and the dev server uses websockets. */
  dev?: boolean;
};

const origins = (list: (string | undefined)[] = []) =>
  list.filter((u): u is string => !!u).map((u) => new URL(u).origin).join(" ");

export function contentSecurityPolicy({ connect, media, dev = false }: Options = {}): string {
  const c = origins(connect);
  const m = origins(media);
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`, // TODO: move to nonce/hash; drop 'unsafe-inline'
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${m ? ` ${m}` : ""}`,
    `media-src 'self' blob:${m ? ` ${m}` : ""}`,
    "font-src 'self'",
    `connect-src 'self'${c ? ` ${c}` : ""}${dev ? " ws:" : ""}`, // add wss:// origins if the app uses websockets (e.g. Supabase Realtime)
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",                      // clickjacking defense
  ].join("; ");
}

export function securityHeaders(opts: Options = {}) {
  const allowed = new Set(opts.allowDevices ?? []);
  const feature = (f: "camera" | "microphone" | "geolocation") => `${f}=${allowed.has(f) ? "(self)" : "()"}`;
  const headers = [
    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: [feature("camera"), feature("microphone"), feature("geolocation")].join(", ") },
    { key: "Content-Security-Policy", value: contentSecurityPolicy(opts) },
  ];
  return [{ source: "/:path*", headers }];
}

export default securityHeaders;
