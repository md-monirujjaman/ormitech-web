import assert from "node:assert/strict";
import { test } from "node:test";
import nextConfig from "../next.config.js";

/**
 * Guards next.config.js's security response headers against drift: the baseline headers stay present, the CSP
 * stays Report-Only until a deploy's reports have been reviewed (see docs/security-headers.md), and it still
 * allows the hosts this site actually loads from (the widget's own API origin, Google Analytics/Tag Manager).
 */

const rules = await nextConfig.headers();
const [{ headers }] = rules;
const byKey = Object.fromEntries(headers.map((h) => [h.key, h.value]));

test("keeps the baseline headers this site relies on", () => {
  for (const key of ["X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Strict-Transport-Security", "Permissions-Policy"]) {
    assert.ok(key in byKey, `${key} is missing from next.config.js headers()`);
  }
  assert.equal(byKey["X-Content-Type-Options"], "nosniff");
  assert.equal(byKey["X-Frame-Options"], "DENY");
});

test("is still Content-Security-Policy-Report-Only, not Content-Security-Policy", () => {
  assert.ok("Content-Security-Policy-Report-Only" in byKey);
  assert.ok(!("Content-Security-Policy" in byKey), "CSP got switched to enforcing mode without updating this test");
});

test("still allows the embedded chat widget's own API origin and Google Analytics/Tag Manager", () => {
  const csp = byKey["Content-Security-Policy-Report-Only"];
  assert.match(csp, /script-src[^;]*https:\/\/www\.googletagmanager\.com/);
  assert.match(csp, /connect-src[^;]*https:\/\/api\.ormitechit\.com/);
  assert.match(csp, /connect-src[^;]*google-analytics\.com/);
  assert.match(csp, /default-src 'self'/);
});

test("does not tell visitors what the site runs on", () => {
  assert.equal(nextConfig.poweredByHeader, false);
});

test("applies to every path, not a narrower subset", () => {
  assert.equal(rules[0].source, "/:path*");
});
