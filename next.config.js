/** @type {import('next').NextConfig} */

// Kept in sync with appLinks.app in src/data/site.js. next.config.js cannot import from src, so the
// default is repeated here rather than shared.
const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.ormitechit.com").replace(/\/+$/, "");

// The Content-Security-Policy is not here: it carries a nonce that is new for each page view, so src/proxy.js sets it.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=()" }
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
