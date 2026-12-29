import assert from "node:assert/strict";
import { test } from "node:test";
import { shopFilters } from "./shopFilters.mjs";

test("keeps valid filters and drops the rest", () => {
  assert.deepEqual(shopFilters({ q: " whey ", minPrice: "100", maxPrice: "-5", stock: "yes", sort: "price_asc" }), { q: "whey", category: "", minPrice: "100", maxPrice: "", stock: "", sort: "price_asc" });
});
