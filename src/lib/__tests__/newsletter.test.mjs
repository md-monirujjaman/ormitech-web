import test from "node:test";
import assert from "node:assert/strict";
import { cleanEmail, subscribeToNewsletter } from "../newsletter.mjs";

const reply = (status, body) => async () => ({ ok: status >= 200 && status < 300, status, json: async () => body });
const run = (fetchImpl, email = " Jane@Example.com ") => subscribeToNewsletter({ email, apiUrl: "https://api.test", fetchImpl });

test("cleanEmail trims and rejects what cannot be an email", () => {
  assert.equal(cleanEmail("  a@b.co "), "a@b.co");
  for (const bad of ["", "   ", "a@b", "no-at.com", "a b@c.de", null, undefined, 5, `${"a".repeat(250)}@b.co`]) assert.equal(cleanEmail(bad), null);
});

test("posts the trimmed address and the honeypot to the API and resolves on accepted", async () => {
  let call;
  await run(async (url, init) => { call = { url, init }; return { ok: true, status: 200, json: async () => ({ data: { accepted: true } }) }; });
  assert.equal(call.url, "https://api.test/api/v1/public/newsletter/subscribe");
  assert.equal(call.init.method, "POST");
  assert.deepEqual(JSON.parse(call.init.body), { email: "Jane@Example.com", website: "" });
});

test("an invalid address is refused without calling the API", async () => {
  let called = false;
  await assert.rejects(run(async () => { called = true; }, "nope"), /valid email/);
  assert.equal(called, false);
});

test("a 200 that does not say accepted is not a success", async () => {
  await assert.rejects(run(reply(200, { data: {} })), /not available/);
  await assert.rejects(run(reply(200, null)), /not available/);
});

test("errors are honest: rate limit, validation, server, network", async () => {
  await assert.rejects(run(reply(429, {})), /Too many attempts/);
  await assert.rejects(run(reply(400, { error: { details: [{ messages: ["Enter a valid email address."] }] } })), /valid email/);
  await assert.rejects(run(reply(503, {})), /not available right now/);
  await assert.rejects(run(async () => { throw new TypeError("Failed to fetch"); }), /Could not reach OrmiTech/);
});
