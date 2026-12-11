import test from "node:test";
import assert from "node:assert/strict";
import {
  CONSENT_VERSION,
  acceptAllChoices,
  createRecord,
  gaCookieNames,
  isAllowed,
  parseRecord,
  rejectAllChoices
} from "../cookieConsent.mjs";

const at = new Date("2026-12-11T10:00:00.000Z");

test("accepting all allows analytics and stores version and timestamp", () => {
  const record = createRecord(acceptAllChoices(), at);
  assert.deepEqual(record, { v: CONSENT_VERSION, ts: "2026-12-11T10:00:00.000Z", analytics: true });
  assert.equal(isAllowed(record, "analytics"), true);
});

test("rejecting all refuses every optional category", () => {
  const record = createRecord(rejectAllChoices(), at);
  assert.equal(record.analytics, false);
  assert.equal(isAllowed(record, "analytics"), false);
});

test("no record means nothing optional is allowed (closing the banner is not consent)", () => {
  assert.equal(isAllowed(null, "analytics"), false);
  assert.equal(isAllowed(undefined, "analytics"), false);
});

test("a record survives a round trip through storage", () => {
  const record = createRecord({ analytics: true }, at);
  assert.deepEqual(parseRecord(JSON.stringify(record)), record);
});

test("a record from another consent version is ignored, so consent is asked for again", () => {
  const old = JSON.stringify({ v: "2020-01-01", ts: at.toISOString(), analytics: true });
  assert.equal(parseRecord(old), null);
});

test("unreadable or incomplete values are treated as no decision", () => {
  assert.equal(parseRecord(""), null);
  assert.equal(parseRecord("not json"), null);
  assert.equal(parseRecord("null"), null);
  assert.equal(parseRecord(JSON.stringify({ v: CONSENT_VERSION, ts: at.toISOString() })), null);
  assert.equal(parseRecord(JSON.stringify({ v: CONSENT_VERSION, ts: "nope", analytics: true })), null);
  assert.equal(parseRecord(JSON.stringify({ v: CONSENT_VERSION, ts: at.toISOString(), analytics: "yes" })), null);
});

test("createRecord refuses choices that are not explicit booleans", () => {
  assert.equal(createRecord({}, at), null);
  assert.equal(createRecord({ analytics: "true" }, at), null);
  assert.equal(createRecord(null, at), null);
});

test("GA cookie names include the per-property cookie", () => {
  assert.deepEqual(gaCookieNames("G-HFH88XV2FG"), ["_ga", "_gid", "_gat", "_ga_HFH88XV2FG"]);
  assert.deepEqual(gaCookieNames(undefined), ["_ga", "_gid", "_gat"]);
});
