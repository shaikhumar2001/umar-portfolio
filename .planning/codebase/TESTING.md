---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# Testing Patterns

**Analysis Date:** 2026-12-26

## Test Framework

- The tracked repository contains `index.html`, `style.css`, and `index.js`. No automated test files, package manifest, CI workflows, or test runner configuration are tracked.
- `index.html` mentions pytest and Jest as service experience. They are not dependencies or test runners configured for this site.
- This map is based on source inspection. Browser behavior, responsiveness, and live integrations remain unverified.

## Test Structure and Coverage

- **Script entry point.** `index.html` loads `script.js`, but the checked-in script is `index.js`. Fix the reference or filename before using browser interaction results as evidence.
- **Navigation.** The DOM contract spans `index.html`, `style.css`, and `index.js`. Exercise the mobile menu toggle, anchor selection, Escape, and resizing from mobile to desktop. Check keyboard focus and current-section highlighting.
- **Contact.** The markup and status region live in `index.html`. `index.js` has validation and an email-app handoff. No static form submission endpoint or loading, delivery success, and delivery error handling is implemented in the current source.

## Fixtures and Mocking

- There are no checked-in fixtures, mocks, or coverage reports.
- After a static submission endpoint is configured, controlled browser responses can exercise pending, success, and failure states without sending real messages. Verify delivery separately with an approved test message.

## Required Phase Completion Checks

| Check | Evidence to capture |
| --- | --- |
| Console | Zero errors on page load and during navigation and form interactions. |
| Responsive layout | Zero horizontal overflow at widths of 375px, 768px, and 1280px. Inspect clipped content too, because `style.css` hides horizontal overflow on the body. |
| Form associations | Each input, select, and textarea in `index.html` has a unique ID and an explicit label whose `for` matches it. Current labels wrap fields without explicit IDs. |
| WhatsApp | The `wa.me` link opens WhatsApp for the intended recipient. The link is present in `index.html`. |
| Static submission | The form visibly announces loading, success, and error, and remains usable after failure. |
| Semantic accessibility | Check landmarks, headings, keyboard navigation, visible focus, the skip link, and status announcements. |

*Testing analysis: 2026-12-26*
