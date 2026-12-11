// Pure rules for the cookie-consent record. No browser APIs are used here, so the logic is unit-tested in Node;
// the React provider (src/components/consent/ConsentProvider.jsx) wires it to localStorage.

/**
 * Bump this whenever the categories or the cookies/storage described in the cookie settings change in a way that
 * needs a new decision. A stored record with a different version is treated as "no decision yet".
 */
export const CONSENT_VERSION = "2026-12-11";

export const CONSENT_STORAGE_KEY = "ormitech_cookie_consent";

/**
 * Optional categories. Strictly necessary storage is not listed: it is always on and not a choice.
 * Marketing is deliberately absent: this site sets no marketing cookies, and no category is shown that has nothing in it.
 */
export const OPTIONAL_CATEGORIES = ["analytics"];

/** The record saved for a decision, or null when the choices are not booleans. */
export function createRecord(choices, now = new Date()) {
  if (!choices || typeof choices !== "object") return null;
  const record = { v: CONSENT_VERSION, ts: now.toISOString() };
  for (const category of OPTIONAL_CATEGORIES) {
    if (typeof choices[category] !== "boolean") return null;
    record[category] = choices[category];
  }
  return record;
}

/** Parses a stored value. Anything unreadable, malformed or from an older consent version means "no decision". */
export function parseRecord(raw) {
  if (typeof raw !== "string" || !raw) return null;
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== "object" || value.v !== CONSENT_VERSION) return null;
  if (typeof value.ts !== "string" || Number.isNaN(Date.parse(value.ts))) return null;
  for (const category of OPTIONAL_CATEGORIES) {
    if (typeof value[category] !== "boolean") return null;
  }
  return value;
}

export const acceptAllChoices = () => Object.fromEntries(OPTIONAL_CATEGORIES.map(category => [category, true]));
export const rejectAllChoices = () => Object.fromEntries(OPTIONAL_CATEGORIES.map(category => [category, false]));

/** True only when the person explicitly allowed this category. No record, or a refusal, is false. */
export function isAllowed(record, category) {
  return Boolean(record && record[category] === true);
}

/** First-party cookies Google Analytics 4 sets for a measurement ID such as G-ABC123XYZ: `_ga` and `_ga_ABC123XYZ`. */
export function gaCookieNames(measurementId) {
  const names = ["_ga", "_gid", "_gat"];
  const suffix = typeof measurementId === "string" ? measurementId.replace(/^G-/, "") : "";
  if (suffix) names.push(`_ga_${suffix}`);
  return names;
}
