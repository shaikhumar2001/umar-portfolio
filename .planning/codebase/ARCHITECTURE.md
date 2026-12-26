---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
<!-- refreshed: 2026-12-26 -->
# Architecture

**Analysis Date:** 2026-12-26

## Pattern Overview

**Overall:** Single-page static portfolio with direct browser DOM scripting.

- `index.html` defines the page and links directly to `style.css`.
- `style.css` owns responsive layout, visual tokens, and interaction styles.
- `index.js` contains the intended client behavior. The script tag in `index.html:161` references missing `script.js`, so the checked-in page does not execute it.

## Layers

| Layer | Location | Responsibility |
| --- | --- | --- |
| Content and document structure | `index.html` | Header, in-page navigation, hero, services, work, process, tools, about, contact, and footer |
| Presentation | `style.css` | CSS custom properties, reusable grid and card styles, mobile navigation, focus styles, and breakpoints at 960px, 760px, and 560px |
| Client interaction | `index.js` | Footer year, mobile menu, viewport-aware navigation state, and inquiry form handling |

## Data Flow

1. The browser loads `index.html`, requests `style.css`, and attempts to load `script.js`. In-page anchors, outbound links, and static layout are defined directly in the document.
2. If loaded, the IIFE in `index.js` updates the footer and attaches handlers to the existing document. The menu state lives in the nav's `.open` class and the button's `aria-expanded` attribute. `IntersectionObserver` optionally toggles the active link in response to visible sections.
3. The submit handler in `index.js` reads `FormData` from `#form`, validates name, email, and project details, and updates `.note`. Valid input becomes an encoded `mailto:` URI. Delivery depends on the visitor's email application and there is no delivery response to handle.

**State management.** Form values, temporary input classes, navigation state, and feedback live in the DOM in `index.html` and `index.js`.

## Key Abstractions

- Section IDs in `index.html` connect anchor navigation and the observer registered by `index.js`.
- `setMenu()` in `index.js` keeps the DOM class and accessibility attribute synchronized. `style.css` uses them for visibility and button styling.
- `#form` and its `.note` in `index.html` are the form's interaction and status hooks used by `index.js`.

## Entry Points

- `index.html` is the sole tracked page and the browser entry point.
- `index.js` is the tracked behavior entry point. The end-of-body script tag in `index.html` is where its source path needs alignment.

## Error Handling

- `index.js` sets `.invalid` and writes a form-level validation message for invalid input. `index.html` exposes the message through a live status region.
- `index.js` guards use of `IntersectionObserver` with a browser-support check. Its required DOM selectors are otherwise assumed present.
- `index.js` can report that it is opening an email application. Static form loading, delivered success, and provider errors are outside the current flow.

## Cross-Cutting Concerns

- Accessibility spans semantic landmarks, the skip link, disclosure attributes, and live status in `index.html`, plus focus and reduced-motion rules in `style.css`. Explicit label and input ID pairs are pending in `index.html`.
- Responsive behavior shares the 760px breakpoint between the stylesheet's mobile menu and the resize handler in `index.js`.
- Runtime behavior in `index.js` is entirely browser-side. The site files contain no server application or persistent state.

---

*Architecture analysis: 2026-12-26*
