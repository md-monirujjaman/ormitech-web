"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { gaMeasurementId } from "@/data/site";
import {
  CONSENT_STORAGE_KEY,
  acceptAllChoices,
  createRecord,
  gaCookieNames,
  isAllowed,
  parseRecord,
  rejectAllChoices
} from "@/lib/cookieConsent.mjs";

/**
 * Cookie consent state for the whole site.
 *
 * - The decision lives in localStorage under CONSENT_STORAGE_KEY (version + timestamp + one boolean per optional category).
 *   That record is strictly necessary: it only remembers the choice.
 * - `status` is "unknown" until the browser has read storage (and on the server), "none" when no valid decision exists
 *   (never decided, cleared, or an older consent version) and "decided" otherwise. Closing the banner never decides.
 * - Optional scripts and storage (Google Analytics, the chat widget's visitor analytics) read `isAllowed` from here and
 *   must not start before it is true.
 */

const listeners = new Set();
let cachedRaw;
let cachedRecord = null;

function readRecord() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedRecord = parseRecord(raw);
  }
  return cachedRecord;
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = event => {
    if (event.key === CONSENT_STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeRecord(record) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage is blocked: the choice cannot be remembered, so it only holds until this page is closed.
    cachedRaw = JSON.stringify(record);
    cachedRecord = record;
  }
  listeners.forEach(listener => listener());
}

/** Removes what the optional analytics may have stored: Google Analytics cookies and the chat widget's visitor id. */
function clearAnalyticsFootprint() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [undefined, host, `.${host}`];
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join(".")}`);
  for (const name of gaCookieNames(gaMeasurementId)) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
  try {
    for (const storage of [window.localStorage, window.sessionStorage]) {
      for (const key of Object.keys(storage)) {
        if (/^ormitech_(vid|sid|ref|hooks)_/.test(key)) storage.removeItem(key);
      }
    }
  } catch {
    // Storage blocked: nothing was stored.
  }
}

const ConsentContext = createContext(null);

export function ConsentProvider({ children }) {
  const record = useSyncExternalStore(subscribe, readRecord, () => undefined);
  const [panel, setPanel] = useState("closed"); // closed | settings
  const status = record === undefined ? "unknown" : record === null ? "none" : "decided";
  const analytics = isAllowed(record, "analytics");

  const decide = useCallback(choices => {
    const previous = readRecord();
    const next = createRecord(choices);
    if (!next) return;
    const withdrawing = isAllowed(previous, "analytics") && !next.analytics;
    writeRecord(next);
    setPanel("closed");
    if (!next.analytics) {
      window[`ga-disable-${gaMeasurementId}`] = true;
      clearAnalyticsFootprint();
    }
    // Scripts that are already running cannot be stopped from here, so withdrawing reloads the page without them.
    if (withdrawing) window.location.reload();
  }, []);

  const value = useMemo(
    () => ({
      status,
      record: record ?? null,
      analytics,
      panelOpen: panel === "settings",
      acceptAll: () => decide(acceptAllChoices()),
      rejectAll: () => decide(rejectAllChoices()),
      save: choices => decide(choices),
      openSettings: () => setPanel("settings"),
      closeSettings: () => setPanel("closed")
    }),
    [status, record, analytics, panel, decide]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const value = useContext(ConsentContext);
  if (!value) throw new Error("useConsent must be used inside <ConsentProvider>");
  return value;
}

/** True once the browser has read the stored decision (false on the server and during hydration). */
export function useConsentReady() {
  const { status } = useConsent();
  return status !== "unknown";
}
