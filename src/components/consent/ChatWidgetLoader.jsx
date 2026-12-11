"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { useConsent, useConsentReady } from "@/components/consent/ConsentProvider";
import { CONSENT_STORAGE_KEY, isAllowed, parseRecord } from "@/lib/cookieConsent.mjs";
import { shouldBlockChatTracking } from "@/lib/chatTrackingGuard.mjs";

function analyticsAllowedNow() {
  try {
    return isAllowed(parseRecord(window.localStorage.getItem(CONSENT_STORAGE_KEY)), "analytics");
  } catch {
    return false;
  }
}

/**
 * Loads OrmiTech's own chat widget (served by the OrmiTech API).
 *
 * The chat window itself is a service the visitor asks for. The widget also contains optional visitor analytics
 * (page views, time on page, a random ID kept in localStorage). It has no data-attribute to turn that off, so two
 * guards stand in front of it until the visitor allows analytics:
 *   1. Before the widget script is added, the page sets `window.__ormitechTracking`, the widget's own "already
 *      tracking" flag, so its analytics never start and no visitor ID is stored.
 *   2. A fetch guard drops the widget's analytics request (`/api/v1/public/chat/track`), reading the saved consent
 *      at call time, as a safety net should the widget change how it decides to start.
 * If the visitor allows analytics later, the widget starts tracking on the next full page load.
 * Production behaviour of these guards still needs a live check; see the PR description.
 */
export default function ChatWidgetLoader({ src, widgetId }) {
  const ready = useConsentReady();
  const { analytics } = useConsent();
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!analytics) window.__ormitechTracking = true;
    setArmed(true);
  }, [ready, analytics]);

  useEffect(() => {
    if (!ready || typeof window.fetch !== "function") return undefined;
    const original = window.fetch;
    const guarded = function guardedFetch(input, init) {
      if (shouldBlockChatTracking(input, init, analyticsAllowedNow())) {
        return Promise.resolve(new Response(null, { status: 204 }));
      }
      return original.call(this, input, init);
    };
    window.fetch = guarded;
    return () => {
      if (window.fetch === guarded) window.fetch = original;
    };
  }, [ready]);

  if (!armed) return null;
  return <Script src={src} data-widget-id={widgetId} strategy="afterInteractive" />;
}
