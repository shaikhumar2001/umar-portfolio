---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# External Integrations

**Analysis Date:** 2026-12-26

## APIs and External Services

- Google Fonts provides Bricolage Grotesque and IBM Plex Sans through stylesheet and preconnect entries in `index.html`. The site declares local fallback fonts in `style.css`.
- `index.html` includes a `wa.me` link, a direct email link, and a LinkedIn profile link. Source inspection confirms the destinations are configured. Recipiency and link behavior have yet to be verified.
- The current Selected work section in `index.html` links to Madrasa Space. The approved project policy specifies two shipped destinations, Baduku Matrimony and Sunrise Studios, and unlinked In Development entries for Madrasa Space and Fahma Academia.

## Email and Inquiry Delivery

- `index.html` declares an inquiry form with name, email, project type, and project details. It has no configured submission endpoint.
- `index.js` validates required fields, assembles an encoded email draft, and opens the local mail handler. The flow has no server acknowledgment or delivery states. The current script filename mismatch also prevents the handler from loading through the page.
- Browser submission and visible loading, success, and error states remain planned. The static form endpoint still needs to be selected and verified.

## Data Storage

- No database, external data service, cache, or client-side persistence is configured.

## Authentication and Identity

- No login, authorization service, or identity integration is present.

## Monitoring and Deployment

- No analytics, error reporting, or deployment workflow is tracked.
- The canonical origin is `https://shaikhumar.dev`. Canonical and Open Graph metadata are pending, and the source tree has no `CNAME` or hosting config.

## Webhooks and Callbacks

- No webhooks or callbacks are configured in the repository.
