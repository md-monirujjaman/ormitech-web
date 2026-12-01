import assert from "node:assert/strict";
import { test } from "node:test";
import { formatAddonPrice, normalizeAddons } from "../addons.mjs";

test("normalizeAddons maps plan slugs to names and parses prices", () => {
  const out = normalizeAddons({
    plans: [{ slug: "growth", name: "Growth" }],
    addons: [{ key: "leads", name: "Leads", description: "d", priceUsd: "5.00", includedInPlans: ["growth", "pro"] }]
  });
  assert.deepEqual(out, [{ key: "leads", name: "Leads", description: "d", priceUsd: 5, includedIn: ["Growth", "pro"] }]);
});

test("normalizeAddons keeps a missing price as null and drops malformed rows", () => {
  const out = normalizeAddons({ addons: [{ key: "a", name: "A" }, { key: 1, name: "bad" }, null, { key: "b", name: " " }] });
  assert.equal(out.length, 1);
  assert.equal(out[0].priceUsd, null);
  assert.deepEqual(out[0].includedIn, []);
});

test("normalizeAddons returns [] for anything unusable", () => {
  for (const bad of [null, undefined, {}, { addons: "x" }, "x"]) assert.deepEqual(normalizeAddons(bad), []);
});

test("formatAddonPrice", () => {
  assert.equal(formatAddonPrice(5), "$5");
  assert.equal(formatAddonPrice(4.5), "$4.50");
  assert.equal(formatAddonPrice(null), null);
});
