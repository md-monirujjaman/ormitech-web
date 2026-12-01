// Pure helpers for the add-ons section of the pricing page. The data comes from `GET /public/plans`.

/** Keeps only well-formed add-ons from the API answer; anything else is dropped so a bad row never breaks the page. */
export function normalizeAddons(data) {
  if (!data || !Array.isArray(data.addons)) return [];
  const planNames = new Map(
    Array.isArray(data.plans) ? data.plans.filter(p => p && typeof p.slug === "string").map(p => [p.slug, typeof p.name === "string" ? p.name : p.slug]) : []
  );
  return data.addons
    .filter(a => a && typeof a.key === "string" && typeof a.name === "string" && a.name.trim() !== "")
    .map(a => ({
      key: a.key,
      name: a.name,
      description: typeof a.description === "string" ? a.description : "",
      priceUsd: a.priceUsd === null || a.priceUsd === undefined || a.priceUsd === "" || !Number.isFinite(Number(a.priceUsd)) ? null : Number(a.priceUsd),
      includedIn: (Array.isArray(a.includedInPlans) ? a.includedInPlans : []).filter(s => typeof s === "string").map(s => planNames.get(s) ?? s)
    }));
}

/** "$5" / "$4.50", or null when the add-on has no public price. */
export function formatAddonPrice(priceUsd) {
  if (priceUsd === null || !Number.isFinite(priceUsd)) return null;
  return `$${Number.isInteger(priceUsd) ? priceUsd : priceUsd.toFixed(2)}`;
}
