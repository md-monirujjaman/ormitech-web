// Safety net for the OrmiTech chat widget's optional visitor analytics.
//
// The widget (served by the OrmiTech API, not part of this repository) has no data-attribute to switch its visitor
// analytics off. The primary guard is the widget's own "already tracking" flag, set before the script is added (see
// ChatWidgetLoader). This second guard blocks the widget's analytics request itself, so even if the widget changes
// how it decides to start, no analytics event leaves the browser without the visitor's analytics consent.

/** The path of the widget's visitor-analytics endpoint (`<apiBase>/track`, apiBase = <origin>/api/v1/public/chat). */
export const CHAT_TRACK_PATH = "/api/v1/public/chat/track";

/** True when a request is the chat widget's analytics call and analytics is not allowed. */
export function shouldBlockChatTracking(input, init, analyticsAllowed) {
  if (analyticsAllowed) return false;
  let url = "";
  try {
    const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input && typeof input.url === "string" ? input.url : "";
    url = new URL(raw, "https://placeholder.invalid").pathname;
  } catch {
    return false;
  }
  return url.replace(/\/+$/, "") === CHAT_TRACK_PATH;
}
