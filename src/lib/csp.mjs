/**
 * The Content-Security-Policy of one page view. Next.js writes page-specific inline scripts into every page, so they are allowed by a
 * nonce that is new for each request (`src/proxy.js`), never by 'unsafe-inline'. See docs/security-headers.md.
 */
export function contentSecurityPolicy({ nonce, apiOrigin, dev = false }) {
  return [
    "default-src 'self'",
    // Google Analytics (after consent), the OrmiTech chat widget, and Cloudflare Web Analytics, which Cloudflare adds to the page itself.
    `script-src 'self' 'nonce-${nonce}'${dev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com ${apiOrigin}/api/v1/public/chat/widget.js https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' https: data: blob:",
    "media-src 'self' https: blob:",
    `connect-src 'self' ${apiOrigin} https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com https://www.google.com.bd https://cloudflareinsights.com${dev ? " ws:" : ""}`,
    "frame-src https://www.google.com https://maps.google.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'"
  ].join("; ");
}
