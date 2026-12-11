"use client";

import Script from "next/script";
import { Suspense } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { gaMeasurementId } from "@/data/site";
import AnalyticsPageview from "./AnalyticsPageview";

// Loads gtag.js and initializes GA4, but only after the visitor has allowed analytics cookies. Until then (no choice,
// Reject All, or a withdrawn choice) no Google Analytics script is requested at all.
export default function GoogleAnalytics() {
  const { analytics } = useConsent();
  if (!analytics) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaMeasurementId}');
        `}
      </Script>
      <Suspense fallback={null}>
        <AnalyticsPageview />
      </Suspense>
    </>
  );
}
