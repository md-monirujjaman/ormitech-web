# Security response headers (next.config.js)

Added in `headers()`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy:
strict-origin-when-cross-origin`, `Strict-Transport-Security: max-age=63072000; includeSubDomains`,
`Permissions-Policy: geolocation=(), camera=(), microphone=()`, and `Content-Security-Policy-Report-Only`,
applied to every path (`/:path*`).

## Why Report-Only, and the known gap
CSP is in **Report-Only** mode: it can only report a violation (to the browser's own devtools console right
now — no `report-to`/`report-uri` collector is wired up), never block anything. Nothing can break from this as
shipped. It is deliberately missing `'unsafe-inline'` and any nonce for `script-src`, so Report-Only **will**
show violations for:
- The inline GA bootstrap script (`src/components/analytics/GoogleAnalytics.jsx`, the `ga4-init` `<Script>`).
- Every `<script type="application/ld+json">` tag (`OrganizationJsonLd`, `FaqJsonLd`, blog post JSON-LD, the
  per-page `seo/JsonLd.jsx`) — CSP's `script-src` governs any `<script>` element regardless of its `type`.

These are expected, not a regression — the point of Report-Only is to see them before deciding how to close them,
rather than guess. Both differ per build or per page (`gaMeasurementId` is a build-time env var; JSON-LD payloads
are page data), so a fixed `sha256-...` hash in this file would be fragile and need updating on drift that is
easy to miss. The durable fix is a per-request nonce, generated in middleware (Next 16 calls this file
`proxy.ts`) and threaded into both the CSP header and the two script locations — a larger, separate change.
Before enforcing:
1. Deploy this as-is; watch devtools consoles across the site for a few days (homepage, blog, storefront
   `/p/[token]`, `/solutions/*`) for *other* violations beyond the two known ones above.
2. Build the nonce plumbing for the GA script and JSON-LD, or decide to drop GA's inline bootstrap in favor of
   `next/third-parties`' `GoogleAnalytics` component (which Next can wire with the same nonce support).
3. Only then change `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.

## Verifying a change locally
```bash
npm run build && npm run start   # PORT=3099 npm run start to avoid clashing with :3000
curl -sD - -o /dev/null http://localhost:3099/ | grep -i content-security
```
`node --test src/security-headers.test.mjs` checks the header set without needing a running server; it's what
CI runs.
