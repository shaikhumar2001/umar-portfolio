# Phase 4 Context

## Approved decisions

- Use the approved v1.1 brief in ROADMAP.md, REQUIREMENTS.md and AGENTS.md. Preserve the one-page blueprint aesthetic, typography, palette and sticky navigation. Use this brief as the UI contract for the existing layout.
- Use the approved four client offerings, five architecture layers, four process steps and exact contact destinations. The first working slice should connect the hero CTA to the contact form and exercise real browser form behavior before expanding the copy.
- Phase 5 owns the full work, stack and portrait upgrade. In Phase 4 remove existing disallowed copy and project links wherever they appear, and ensure the shipped-work CTA truthfully lands on shipped work using the two approved destinations and concise supplied descriptions if needed.
- Optional research is skipped. Use the supplied public Formspree endpoint at https://formspree.io/f/mnpvlvwj for the HTML form action and derive the JavaScript endpoint from that action. Keep native POST available when JavaScript is disabled and use native fetch with JSON for inline states. Keep email and WhatsApp visible. Browser interception covers deterministic checks, and recorded acceptance and receipt from one owner-controlled or explicitly authorized live test are required to close Phase 4. The endpoint has not been tested. Confirm host before adding CNAME.
- Review the [Formspree AJAX guide](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/) and [honeypot guide](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/) for the provider contract. Use the documented form patterns with the repository's existing vanilla JavaScript stack.

## SEO and marketing inputs

- Marketing context lives in .claude/product-marketing-context.md. Speak to both technical and nontechnical buyers and keep CTA language consistent.
- The local on-page checker scored the baseline source 92/100 and detected one H1, sound heading order, and a viewport tag. Its description-length flag is editorial guidance. Separate source inspection found no canonical, Open Graph, or Twitter Card tags, and found a missing script target. This is a source audit. Deployed indexing and field performance were not measured.
- Prioritize the missing metadata and script wiring. Verify a single absolute canonical, matching og:url, useful title and descriptions, valid fragments, and a direct crawlable HTML document. Verify deployed HTTPS and indexability once the host is known.
- Use Umar Farooq and Dharwad, Karnataka, India consistently, with the approved contact number and worldwide remote service. GBP and Search Console are services offered to clients. No office address, existing profile, ratings, or local storefront is established by the brief.
- The one-page scope and available work evidence support substantial sections and descriptive internal anchors. The programmatic SEO quality check favors this scope because no dataset or distinct city-level content was supplied for a useful location page series.
