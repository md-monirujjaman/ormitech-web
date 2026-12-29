import "@/styles/globals.css";
import { headers } from "next/headers";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import CookieBanner from "@/components/consent/CookieBanner";
import ChatWidgetLoader from "@/components/consent/ChatWidgetLoader";
import MarketingOnly from "@/components/common/MarketingOnly";
import AnnouncementPopup from "@/components/common/AnnouncementPopup";
import SmoothScroll from "@/components/common/SmoothScroll";
import PageTransition from "@/components/common/PageTransition";
import IntroVideo from "@/components/common/IntroVideo";
import { INTRO_BOOT_SCRIPT } from "@/lib/introVideo.mjs";
import OrganizationJsonLd from "@/components/ui/OrganizationJsonLd";
import { apiUrl } from "@/data/site";

// Public widget key (embedded in the page by design). Override per environment, e.g. staging.
const chatWidgetId = process.env.NEXT_PUBLIC_CHAT_WIDGET_ID || "wk_qtW3TW8WoEijkWotWme6alyH";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.ormitechit.com"),
  title: {
    default: "OrmiTech IT — AI-Powered Customer Communication",
    template: "%s | OrmiTech IT"
  },
  description: "One workspace for customer conversations across Facebook, Instagram, WhatsApp and your website — powered by AI and backed by your team.",
  openGraph: {
    title: "OrmiTech — Every conversation. One powerful workspace.",
    description: "Unify conversations, automate with AI and hand over to humans when it matters.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.ormitechit.com",
    siteName: "OrmiTech IT",
    type: "website",
    images: [{ url: "/images/ormitech-dashboard.webp", width: 1483, height: 1061, alt: "OrmiTech unified inbox showing customer conversations across channels" }]
  },
  twitter: { card: "summary_large_image", title: "OrmiTech: Every conversation. One powerful workspace.", images: ["/images/ormitech-dashboard.webp"] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: {
    icon: [
      { url: "/icons/icon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icons/icon1.png", type: "image/png", sizes: "96x96" },
      { url: "/icons/web-app-manifest-192x192.png", type: "image/png", sizes: "192x192" }
    ],
    apple: [{ url: "/icons/apple-icon.png" }]
  },
  appleWebApp: {
    title: "OrmiTech IT"
  }
};

export default async function RootLayout({ children }) {
  // Reading the nonce also makes every page render per request, which the nonce needs (src/proxy.js).
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the page as "intro about to play" before first paint, so the home page does not flash behind the intro video. */}
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <OrganizationJsonLd />
      </head>
      <body>
        <ConsentProvider>
          <MarketingOnly>
            <SmoothScroll />
            <PageTransition />
            <IntroVideo />
          </MarketingOnly>
          {children}
          <GoogleAnalytics />
          <MarketingOnly>
            <AnnouncementPopup />
            <ChatWidgetLoader src={`${apiUrl}/api/v1/public/chat/widget.js`} widgetId={chatWidgetId} />
          </MarketingOnly>
          <CookieBanner />
        </ConsentProvider>
      </body>
    </html>
  );
}