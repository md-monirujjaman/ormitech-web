"use client";

import Script from "next/script";
import { Suspense, useEffect } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { gaMeasurementId } from "@/data/site";
import AnalyticsPageview from "./AnalyticsPageview";

// What Google's inline snippet does, from the bundle: the Content-Security-Policy then needs no exception for it.
function StartGtag() {
  useEffect(() => {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js reads the `arguments` object itself; an array is ignored.
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaMeasurementId);
  }, []);
  return null;
}

// Loads gtag.js and initializes GA4, but only after the visitor has allowed analytics cookies. Until then (no choice,
// Reject All, or a withdrawn choice) no Google Analytics script is requested at all.
export default function GoogleAnalytics() {
  const { analytics } = useConsent();
  if (!analytics) return null;

  return (
    <>
      <StartGtag />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
      <Suspense fallback={null}>
        <AnalyticsPageview />
      </Suspense>
    </>
  );
}
