# Security response headers

`next.config.js` `headers()` puts these on every path: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
`Strict-Transport-Security`, `Permissions-Policy`.

## Content-Security-Policy

The policy is enforced. `src/proxy.js` sets it on every page (not on files, build output or API routes) and
`src/lib/csp.mjs` holds the list of allowed addresses.

- Next.js writes 20 to 50 inline scripts into each page, different on every page, so hashes are not practical. Each page
  view gets a new nonce instead; Next.js reads it from the request's policy and puts it on its own scripts.
- A nonce needs a page made for that request. `src/app/layout.jsx` reads the nonce, which makes every page render per
  request instead of being built ahead. Data from the API is still cached (`next: { revalidate }`), and the last good copy is
  used when the API is down.
- Any other inline `<script>` needs `nonce={nonce}` too. JSON-LD does not: browsers do not run it.
- Prefer code in a component over an inline script, as `GoogleAnalytics.jsx` does.
- A new outside service (script, embed, API) must be added to `src/lib/csp.mjs`, or the browser blocks it.

## Verifying a change locally

```bash
npm run build && PORT=3099 npm run start
curl -sD - -o /dev/null http://localhost:3099/ | grep -i content-security
```

Then open the pages in a browser with the console open. Also accept the analytics cookies: Google Analytics sends to several
addresses and only does so after consent. The chat widget's API answers 403 to pages on localhost.
`npm test` checks the headers and the policy without a server.
