// The footer newsletter box talks to the OrmiTech API (POST /api/v1/public/newsletter/subscribe). Plain .mjs so `node --test` can run it.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const NEWSLETTER_CONSENT = "Product updates & AI automation tips. No spam.";

/** Trimmed address, or null when it cannot be an email. The API validates again; this only saves a round trip. */
export function cleanEmail(value) {
  const email = typeof value === "string" ? value.trim() : "";
  return email.length > 0 && email.length <= 254 && EMAIL.test(email) ? email : null;
}

/**
 * Sends the address to the API. Resolves only when the API accepted it; otherwise throws an Error whose message is safe to show.
 * `fetchImpl` and `apiUrl` are injectable for tests.
 */
export async function subscribeToNewsletter({ email, website = "", apiUrl, fetchImpl = fetch }) {
  const address = cleanEmail(email);
  if (!address) throw new Error("Enter a valid email address.");
  let response;
  try {
    response = await fetchImpl(`${apiUrl}/api/v1/public/newsletter/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: address, website })
    });
  } catch {
    throw new Error("Could not reach OrmiTech. Check your connection and try again.");
  }
  const body = await response.json().catch(() => null);
  if (response.ok && body?.data?.accepted === true) return;
  if (response.status === 429) throw new Error("Too many attempts. Please try again in a few minutes.");
  if (response.status === 400) throw new Error(body?.error?.details?.[0]?.messages?.[0] || "Enter a valid email address.");
  throw new Error("Subscribing is not available right now. Please try again later.");
}
