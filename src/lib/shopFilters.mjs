/** The product filters in a shop address, cleaned. Empty ones are "", so links and forms can leave them out. */
export function shopFilters(query) {
  const text = key => String(query?.[key] ?? "").trim().slice(0, 80);
  const amount = key => (/^\d{1,8}$/.test(text(key)) ? text(key) : "");
  return {
    q: text("q"),
    category: text("category"),
    minPrice: amount("minPrice"),
    maxPrice: amount("maxPrice"),
    stock: text("stock") === "1" ? "1" : "",
    sort: ["price_asc", "price_desc"].includes(text("sort")) ? text("sort") : ""
  };
}
