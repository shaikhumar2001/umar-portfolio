---
phase: 06-release-verification
verified: "2026-12-26"
status: human_needed
requirements: [QA-03, QA-04]
behavior_unverified: 1
---

# Phase 6 Verification

## Served release

Chromium ran against the static repository served on localhost. Body overflow masking was temporarily disabled before measuring root and body scroll widths.

| Viewport | Root / body width | Console and page errors | Result |
| --- | --- | --- | --- |
| 375px | 375 / 375 | 0 | Pass |
| 768px | 768 / 768 | 0 | Pass |
| 1280px | 1280 / 1280 | 0 | Pass |

At every width, the page had one H1, one main landmark, a header and footer, valid fragment targets, and unique IDs with explicit labels for every form control. Mobile menu activation and Escape restored focus to the menu button. Keyboard focus was visible on a work link. The form exposes a live status region and busy state.

The supplied replacement PNG measures 1023 × 1537. The WebP derivatives measure 480 × 721 and 960 × 1442. Chromium loaded the 480px source at normal density and the 960px source at 2× density. Both use lazy loading, descriptive alt text, cover sizing and top alignment. A pixel comparison against the resized source showed only small differences consistent with WebP compression.

## Links and form

The two featured project links have the approved destinations, new-tab targets and noopener/noreferrer attributes. The private and in-development cards have no links, and both development cards carry the In Development label. Canonical, Open Graph and Twitter metadata point to the intended site identity. The WhatsApp links use the supplied number and prefilled message. Email, GitHub and LinkedIn destinations match the brief.

Safe public GET requests returned 200 for Baduku Matrimony, Sunrise Studios, GitHub and the WhatsApp redirect. LinkedIn returned HTTP 999 to the automated request, so its destination was checked in markup only.

Intercepted synthetic Formspree requests verified delayed loading and disabled submission, rejected JSON, network failure, retained values, retry, accepted JSON and reset. A JavaScript-disabled native POST was intercepted successfully. No live inquiry was sent in Phase 6. The owner confirmed the earlier live receipt in [Phase 4 verification](../04-vanilla-foundation-positioning-and-contact/04-VERIFICATION.md).

The site uses static HTML, CSS and JavaScript. The contact copy no longer promises an unverified response time. Node syntax checking and git diff whitespace checks passed.

## Hosting and remaining verification

On 2026-12-26, the public GitHub repository API reported has_pages=true. Its GitHub Pages project endpoint served the portfolio with HTTP 200 and a GitHub.com server header. The unauthenticated Pages settings API returned 404, so the custom-domain configuration could not be inspected. The root CNAME now contains shaikhumar.dev.

The custom domain returned HTTP 200 over HTTPS from Hostinger with the title “Parked Domain name on Hostinger DNS system”. Its robots.txt returned Disallow: /, and the page had no canonical, Open Graph or Twitter tags. The intended portfolio is not yet served at the custom domain.

The owner needs to configure the GitHub Pages custom domain and DNS, then verify HTTPS, the deployed portfolio and assets, canonical and social metadata, and crawl directives at shaikhumar.dev. Release verification remains open until those checks pass.

## Reproduction

Serve the repository with python -m http.server 4173 --bind 127.0.0.1. Open the served site in Chromium at the three widths above, disable body overflow masking for measurements, and inspect console output, form labels, keyboard focus, image loading and computed styles. Intercept Formspree requests before navigation when testing form states. Run node --check script.js and git diff --check bca72f6. Check the public domain and robots.txt with GET requests.

## Live Vercel verification — 2026-12-26

- HTTPS returned 308 from the apex to www, and the www site returned 200 from Vercel.
- The deployed HTML, CSS and JavaScript match the local files after newline normalization. Both WebP portraits match byte for byte and return 200.
- Browser checks at 375px, 768px and 1280px found no horizontal overflow or console errors. Mobile navigation opened and closed correctly, and the portrait loaded in the About section.
- The canonical and Open Graph URLs still point to the apex domain. Configure Vercel to serve the apex and redirect www to it to align the public URL with the metadata and project brief.
- robots.txt returned 404. No robots file was published. This does not itself block crawling.
- Form labels, Formspree action and WhatsApp links were verified in the live DOM. No additional inquiry was sent. The owner confirmed receipt during Phase 4.

Release closure remains pending the canonical domain redirect check.

## Canonical redirect confirmed — 2026-12-26

- https://shaikhumar.dev/ returned 200 directly from Vercel.
- https://www.shaikhumar.dev/ returned 308 to https://shaikhumar.dev/.
- HTTP apex redirected to HTTPS. CSS, JavaScript and portrait returned 200.
- The canonical and Open Graph URLs matched the apex. The browser loaded the portrait and reported no console errors.
- Earlier viewport checks and the confirmed Phase 4 inquiry remain valid. No additional inquiry was sent.

Phase 6 verification passed.
