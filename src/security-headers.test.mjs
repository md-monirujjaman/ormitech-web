import assert from "node:assert/strict";
import { test } from "node:test";
import nextConfig from "../next.config.js";
import { contentSecurityPolicy } from "./lib/csp.mjs";

/** Guards the security response headers (next.config.js) and the Content-Security-Policy (src/lib/csp.mjs) against drift. */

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

const directive = (policy, name) => policy.split("; ").find((part) => part.startsWith(`${name} `)) ?? "";
const policy = contentSecurityPolicy({ nonce: "abc", apiOrigin: "https://api.ormitechit.com" });

test("the policy is set per page view with a nonce, not as a fixed or report-only header", () => {
  assert.ok(!Object.keys(byKey).some((key) => key.startsWith("Content-Security-Policy")));
  assert.match(directive(policy, "script-src"), /'nonce-abc'/);
  assert.doesNotMatch(directive(policy, "script-src"), /unsafe/);
});

test("allows what the site really loads: analytics, the chat widget of its own API, maps and Cloudflare's counter", () => {
  assert.match(directive(policy, "script-src"), /https:\/\/www\.googletagmanager\.com/);
  assert.match(directive(policy, "script-src"), /https:\/\/api\.ormitechit\.com\/api\/v1\/public\/chat\/widget\.js/);
  assert.match(directive(policy, "script-src"), /static\.cloudflareinsights\.com/);
  assert.match(directive(policy, "connect-src"), /https:\/\/api\.ormitechit\.com/);
  // The addresses gtag.js was seen sending page views to.
  for (const host of ["https://*.google-analytics.com", "https://analytics.google.com", "https://stats.g.doubleclick.net", "https://www.google.com"]) {
    assert.ok(directive(policy, "connect-src").split(" ").includes(host), `${host} is missing from connect-src`);
  }
  assert.match(directive(policy, "frame-src"), /maps\.google\.com/);
});

test("staging talks to its own API only, and eval is for development only", () => {
  const staging = contentSecurityPolicy({ nonce: "abc", apiOrigin: "https://stg-api.ormitechit.com" });
  assert.match(staging, /https:\/\/stg-api\.ormitechit\.com/);
  assert.doesNotMatch(staging, /https:\/\/api\.ormitechit\.com/);
  assert.match(contentSecurityPolicy({ nonce: "abc", apiOrigin: "http://localhost:3000", dev: true }), /'unsafe-eval'/);
});

test("does not tell visitors what the site runs on", () => {
  assert.equal(nextConfig.poweredByHeader, false);
});

test("applies to every path, not a narrower subset", () => {
  assert.equal(rules[0].source, "/:path*");
});
