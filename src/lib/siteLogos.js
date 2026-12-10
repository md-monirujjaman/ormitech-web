import { apiUrl } from "@/data/site";

// The "Trusted by" logos the admin panel manages, read from the OrmiTech API. When none are uploaded (or the API cannot answer) this returns an
// empty list and the strip keeps its built-in placeholder marks. Refreshed about a minute after a change.
export const LOGOS_REVALIDATE_SECONDS = 60;

export async function getSiteLogos() {
  try {
    const response = await fetch(`${apiUrl}/api/v1/site-logos`, { headers: { Accept: "application/json" }, next: { revalidate: LOGOS_REVALIDATE_SECONDS, tags: ["site-logos"] }, signal: AbortSignal.timeout(4000) });
    if (!response.ok) return [];
    const data = (await response.json())?.data;
    return Array.isArray(data) ? data.filter(logo => typeof logo?.id === "string" && typeof logo?.url === "string") : [];
  } catch {
    return [];
  }
}
