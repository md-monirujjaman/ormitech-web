"use client";

import { useConsent } from "@/components/consent/ConsentProvider";

/** Footer control that reopens the cookie settings so a choice can be changed or withdrawn. */
export default function CookieSettingsButton({ className = "" }) {
  const { openSettings } = useConsent();
  return (
    <button type="button" onClick={openSettings} className={className}>
      Cookie Settings
    </button>
  );
}
