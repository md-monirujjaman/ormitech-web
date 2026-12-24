/** @type {import('next').NextConfig} */

// Kept in sync with appLinks.app in src/data/site.js. next.config.js cannot import from src, so the
// default is repeated here rather than shared.
const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.ormitechit.com").replace(/\/+$/, "");

// Content-Security-Policy, Report-Only for now: it only reports violations (via the browser devtools console; no
// report-uri is wired up yet), it never blocks anything. The known gap before this can be enforced is the inline
// GA bootstrap script and the JSON-LD <script type="application/ld+json"> tags (OrganizationJsonLd, FaqJsonLd,
// blog post JSON-LD) — inline <script> elements are governed by script-src regardless of their `type`, and this
// policy has no 'unsafe-inline' and no nonce for them on purpose, so Report-Only will show exactly those
// violations. See docs/security-headers.md for what to do with the reports and how to enforce safely (nonce via
// middleware, or hashing the two is fragile here because gaMeasurementId and the JSON-LD payload differ per
// build/page).
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' https: data:",
  "connect-src 'self' https://api.ormitechit.com https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com",
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'"
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=()" },
  { key: "Content-Security-Policy-Report-Only", value: CSP_REPORT_ONLY }
];

const nextConfig = {
  // No `X-Powered-By: Next.js` header: visitors need not know what the site runs on.
  poweredByHeader: false,
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Pull only the icons and components that are used out of these barrel packages, so less JavaScript ships to phones.
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "@thesvg/react"]
  },
  // Accounts live in the client app. This site used to carry its own login, signup and forgot-password
  // pages; those are gone, and the paths stay only as redirects so old links and bookmarks still work.
  // Next.js forwards the query string, so /signup?plan=growth keeps its plan.
  async redirects() {
    return [
      { source: "/login", destination: `${appUrl}/login`, permanent: true },
      { source: "/signup", destination: `${appUrl}/register`, permanent: true },
      { source: "/register", destination: `${appUrl}/register`, permanent: true },
      { source: "/forgot-password", destination: `${appUrl}/forgot-password`, permanent: true },
      // Old addresses Search Console still asks for. 301, not the 308 that `permanent` sends.
      { source: "/blog/ai-handover-to-human-support", destination: "/blog/human-handover-ai-chatbot", statusCode: 301 },
      { source: "/blog/whatsapp-business-api-bangladesh-guide", destination: "/blog/whatsapp-business-api-vs-app", statusCode: 301 },
      { source: "/lead-order-management", destination: "/product/lead-order-management", statusCode: 301 },
      { source: "/product/whatsapp-business-api", destination: "/solutions/whatsapp-ai-chatbot", statusCode: 301 },
      { source: "/product/whatsapp", destination: "/solutions/whatsapp-ai-chatbot", statusCode: 301 },
      { source: "/refund", destination: "/refund-policy", statusCode: 301 },
      { source: "/delivery", destination: "/delivery-policy", statusCode: 301 }
    ];
  }
};

module.exports = nextConfig;
