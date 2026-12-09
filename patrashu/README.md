# Patrashu official site

Target hostname: patrashu.fyi. Separate Worker `patrashu-official`.
The existing Rice Jar Studio homepage in ../public is not replaced.

Source: public/. Buildless, no external font/CDN/analytics dependencies.
Catalog: public/site.js. Do not label a project as released or add a store link
without checking its actual listing. The first catalog uses eight projects
confirmed in the user's project history; additional apps can be added here.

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
