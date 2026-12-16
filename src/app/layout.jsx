import "@/styles/globals.css";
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

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.ormitechit.com"),
  title: {
    default: "OrmiTech — AI-Powered Customer Communication",
    template: "%s | OrmiTech"
  },
  description: "One workspace for customer conversations across Facebook, Instagram, WhatsApp and your website — powered by AI and backed by your team.",
  openGraph: {
    title: "OrmiTech — Every conversation. One powerful workspace.",
    description: "Unify conversations, automate with AI and hand over to humans when it matters.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.ormitechit.com",
    siteName: "OrmiTech",
    type: "website",
    images: [{ url: "/images/ormitech-dashboard.webp", width: 1483, height: 1061, alt: "OrmiTech unified inbox showing customer conversations across channels" }]
  },
  twitter: { card: "summary_large_image", title: "OrmiTech: Every conversation. One powerful workspace.", images: ["/images/ormitech-dashboard.webp"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icons/icon1.png", type: "image/png", sizes: "96x96" }
    ],
    apple: [{ url: "/icons/apple-icon.png" }]
  },
  appleWebApp: {
    title: "OrmiTech"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the page as "intro about to play" before first paint, so the home page does not flash behind the intro video. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
      </head>
      <body>
        <ConsentProvider>
          <SmoothScroll />
          <PageTransition />
          <IntroVideo />
          {children}
          <OrganizationJsonLd />
          <GoogleAnalytics />
          <MarketingOnly>
            <AnnouncementPopup />
            <ChatWidgetLoader src="https://api.ormitechit.com/api/v1/public/chat/widget.js" widgetId="wk_qtW3TW8WoEijkWotWme6alyH" />
          </MarketingOnly>
          <CookieBanner />
        </ConsentProvider>
      </body>
    </html>
  );
}