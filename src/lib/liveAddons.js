import { apiUrl } from "@/data/site";
import { normalizeAddons } from "@/lib/addons.mjs";

// The add-ons on offer, from `GET /public/plans`. The endpoint answers 404 until the API's plan and add-on migration is
// applied; any failure or empty list returns [] and the pricing page simply leaves the Add-ons section out.
export async function getLiveAddons() {
  try {
    const response = await fetch(`${apiUrl}/api/v1/public/plans`, { headers: { Accept: "application/json" }, next: { revalidate: 60, tags: ["pricing"] } });
    if (!response.ok) return [];
    const body = await response.json();
    return normalizeAddons(body?.data ?? body);
  } catch {
    return [];
  }
}
