# Phase 9 verification

## Local implementation passed

- Parsed the sitemap and confirmed it lists only the canonical HTTPS homepage. The robots file points to that sitemap.
- Verified JSON-LD syntax and metadata URLs. The 1200 × 630 PNG was visually inspected. It uses the existing wordmark, palette and supplied portrait.
- The supplied Google share URL resolves to Google's listing for Shaikh Umar — Web & Software Solutions. It appears on the service entity. Verified the canonical LinkedIn URL and safe new-tab attributes.
- Chromium passed at 375, 768, 900, 901 and 1280px with no horizontal overflow or console errors. Navigation, keyboard focus, form labels, loaded media and the simulated Formspree loading, rejection and success states passed. The WhatsApp endpoint issued a 302 for the configured number.
- Simulated the production origin with the analytics script served successfully and with HTTP 404. Both scenarios preserved navigation and form availability. The local origin skips analytics.

## Live baseline and outstanding checks

- At the time of testing, both Cloudflare and Google public resolvers returned 216.198.79.1 for the apex. The observed HTTP apex and HTTPS www requests redirected to HTTPS apex, which served HTTP 200 from Vercel. Legacy Hostinger routing did not recur in these checks. No DNS settings were changed.
- The pre-deployment production checks returned 404 for robots.txt, sitemap.xml and the Vercel analytics script. Production deployment and post-deployment HTTPS, social preview and served-header checks remain open.
- Enable Web Analytics in the Vercel project and redeploy, then verify the analytics script and a page view. Search Console ownership and sitemap submission, Bing import and any Google Business Profile dashboard settings require account access and remain unverified.
- The approved broader scope includes Phase 12 and Cal.com. Booking is outside Phase 9.
