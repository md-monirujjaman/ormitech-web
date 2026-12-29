import assert from "node:assert/strict";
import { test } from "node:test";
import { addLine, countOf, lineKey, MAX_LINES, parseCart, removeLine, setQuantity } from "../cartItems.mjs";

test("adding the same product and choice again raises its quantity, another choice is its own line", () => {
  let items = addLine([], { code: "CR-1", option: "Blue", quantity: 1 });
  items = addLine(items, { code: "cr-1", option: "Blue", quantity: 2 });
  items = addLine(items, { code: "CR-1", option: "Plain", quantity: 1 });
  assert.equal(items.length, 2);
  assert.equal(countOf(items), 4);
  assert.equal(countOf(removeLine(items, lineKey(items[0]))), 1);
  assert.equal(setQuantity(items, lineKey(items[0]), 500)[0].quantity, 100);
});

test("a full cart takes no new line, and broken stored text is an empty cart", () => {
  const full = Array.from({ length: MAX_LINES }, (_, index) => ({ code: `P${index}`, quantity: 1 }));
  assert.equal(addLine(full, { code: "extra", quantity: 1 }).length, MAX_LINES);
  assert.deepEqual(parseCart("nonsense"), []);
  assert.deepEqual(parseCart('{"code":"x"}'), []);
  assert.deepEqual(parseCart('[{"code":"x","quantity":-3},null,{}]'), [{ code: "x", quantity: 1 }]);
});
