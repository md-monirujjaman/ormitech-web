import assert from "node:assert/strict";
import { test } from "node:test";
import { goneChoices, pairOf, splitPairs } from "./choicePairs.mjs";

const options = ["M / Black", "M / Blue", "L / Black", "L / Blue"];
const pairs = splitPairs(options, "Size / Colour");

test("splits a size and its colours, and leaves any other product alone", () => {
  assert.deepEqual(pairs, { firstName: "Size", secondName: "Colour", firsts: ["M", "L"], seconds: ["Black", "Blue"] });
  assert.equal(splitPairs(["S", "M"], "Size"), null);
  assert.equal(splitPairs(["S / M", "L"], "Size / Colour"), null);
  assert.equal(splitPairs([], "Size / Colour"), null);
  assert.equal(pairOf("L", ""), "");
});

test("crosses out what is not left in the chosen size", () => {
  assert.deepEqual(goneChoices(pairs, options, ["M / Blue"], "M"), { firsts: [], seconds: ["Blue"] });
  assert.deepEqual(goneChoices(pairs, options, ["M / Blue"], "L"), { firsts: [], seconds: [] });
  assert.deepEqual(goneChoices(pairs, options, ["M / Blue"], ""), { firsts: [], seconds: [] });
  assert.deepEqual(goneChoices(pairs, options, ["M / Blue", "M / Black"], ""), { firsts: ["M"], seconds: [] });
  assert.deepEqual(goneChoices(pairs, options.slice(0, 3), [], "L"), { firsts: [], seconds: ["Blue"] });
});
