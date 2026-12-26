---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# Codebase Concerns

## Technical Debt

- `index.html` loads `script.js`, but Git tracks the page behavior in `index.js`. Under a plain static server the missing script prevents the mobile menu, navigation highlighting, footer year update, and form handler from running. Align the filename with the project guardrails and verify the delivered page.
- `index.html` uses `novalidate` without a static submission target. The handler in `index.js` opens a mail client and cannot confirm receipt. Introduce an authorized static-compatible destination and verify loading, success, failure, and retry behavior.

## Known Bugs

- The name, email, service select, and message controls in `index.html` use implicit labels. They lack the explicit `for` and unique `id` associations required here.
- `index.html` links to Madrasa Space as shipped and includes an uptime metric, a start year, certificates, and prior work claims that need review against the supplied brief.
- Canonical and Open Graph metadata are absent from `index.html`. The repository has no tracked `CNAME`.

## Reliability and Accessibility

- `style.css` sets `overflow-x:hidden` on the body. Check the rendered content at 375, 768, and 1280 pixels to detect clipping.
- The form status region and reduced-motion rules are present in source. Verify their behavior after wiring the script and check the keyboard flow, focus visibility, landmarks, and heading order.
- The WhatsApp URL is present in `index.html`. Confirm its destination in the release checks. Source inspection made no external contact.

## Missing Inputs and Coverage

- No portrait asset or deploy configuration appears in the tracked baseline. Locate Umar's supplied original and confirm the hosting target before completing the relevant work.
- No automated tests or CI workflows are tracked. Launch gates need evidence from the served site, including both response outcomes for the selected form endpoint.
