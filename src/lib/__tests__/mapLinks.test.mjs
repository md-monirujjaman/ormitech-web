import assert from "node:assert/strict";
import { test } from "node:test";
import { EXTRA_CITIES, nextDelay, pickCity, remember } from "../mapLinks.mjs";

const permanent = ["newYork", "london", "dubai", "dhaka", "singapore", "sydney"];

test("every extra city sits inside the 1360 x 450 map and runs to one of the six permanent cities", () => {
  const ids = new Set();
  for (const city of EXTRA_CITIES) {
    assert.ok(city.x > 0 && city.x < 1360 && city.y > 0 && city.y < 450, city.id);
    assert.ok(permanent.includes(city.hub), `${city.id} hub`);
    assert.ok(!permanent.includes(city.id), `${city.id} is not one of the six`);
    assert.ok(!ids.has(city.id), `${city.id} is listed twice`);
    ids.add(city.id);
  }
  assert.ok(EXTRA_CITIES.length >= 8);
});

test("nextDelay stays between 2.2 s and 4.4 s", () => {
  assert.equal(nextDelay(() => 0), 2200);
  assert.equal(nextDelay(() => 0.999999), 4399);
  for (let i = 0; i < 200; i += 1) {
    const wait = nextDelay();
    assert.ok(wait >= 2200 && wait < 4400);
  }
});

test("pickCity never returns a city that is on the map right now", () => {
  const busy = ["tokyo", "lagos"];
  for (let i = 0; i < 200; i += 1) assert.ok(!busy.includes(pickCity(EXTRA_CITIES, busy, [], Math.random).id));
});

test("pickCity avoids the recent cities while there is a choice", () => {
  const recent = EXTRA_CITIES.slice(0, EXTRA_CITIES.length - 1).map((city) => city.id);
  for (let i = 0; i < 50; i += 1) assert.equal(pickCity(EXTRA_CITIES, [], recent, Math.random).id, EXTRA_CITIES.at(-1).id);
});

test("pickCity falls back to a recent city when it is the only one left, and gives null when all are busy", () => {
  const all = EXTRA_CITIES.map((city) => city.id);
  const [only, ...rest] = all;
  assert.equal(pickCity(EXTRA_CITIES, rest, all, Math.random).id, only);
  assert.equal(pickCity(EXTRA_CITIES, all, [], Math.random), null);
  assert.equal(pickCity([], [], [], Math.random), null);
});

test("pickCity handles rng at both edges of [0, 1)", () => {
  assert.equal(pickCity(EXTRA_CITIES, [], [], () => 0).id, EXTRA_CITIES[0].id);
  assert.equal(pickCity(EXTRA_CITIES, [], [], () => 0.999999).id, EXTRA_CITIES.at(-1).id);
});

test("remember keeps the newest last, without repeats, at most `limit` long", () => {
  assert.deepEqual(remember([], "a"), ["a"]);
  assert.deepEqual(remember(["a", "b"], "a"), ["b", "a"]);
  assert.deepEqual(remember(["a", "b", "c", "d"], "e"), ["b", "c", "d", "e"]);
  assert.deepEqual(remember(["a", "b", "c"], "d", 2), ["c", "d"]);
});
