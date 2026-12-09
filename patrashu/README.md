# Patrashu official site

Target hostname: patrashu.fyi. Separate Worker `patrashu-official`.
This Worker serves only the Patrashu site in this directory.

Source: public/. Buildless, no external font/CDN/analytics dependencies.
The user's only app is Pashu Pashu. Do not add other projects or studio
introductions. The homepage is static and requires no JavaScript. Do not add
a Google Play download link until the actual listing has been verified.

Public policy path: /pashu-pashu/privacy/ (copied from the app repository's
src/privacy-policy.html; keep both copies in sync when data handling changes).
Website policy: /site-privacy/. Policy index: /privacy/.

Deployment: .github/workflows/deploy-patrashu.yml, or
`npx wrangler deploy --config patrashu/wrangler.jsonc` from repository root.
Required Actions secrets: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID.
The token must have the permissions required for Worker deployment and custom
domain attachment in the account that owns the patrashu.fyi zone. Never commit
tokens. If credentials are missing/invalid the workflow stops; a source commit
does not establish that the site is live.

Cloudflare custom domains create DNS records and certificates for the Worker.
www.patrashu.fyi redirects to patrashu.fyi, preserving path and query.
Do not replace unrelated DNS (mail, other subdomains) or existing Workers.

Verify HTTPS /, /privacy/, /pashu-pashu/privacy/, /site-privacy/, www redirect,
and a genuinely missing page (404) after deployment. Only then use the policy
URL in Play Console. The domain registration confirmation alone is not hosting.
