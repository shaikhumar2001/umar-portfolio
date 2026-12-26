---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# Coding Conventions

**Analysis Date:** 2026-12-26

## Naming Patterns

- Root web files use lowercase names. The tracked files are `index.html`, `style.css`, and `index.js`.
- CSS classes are predominantly short lowercase names or hyphenated combinations such as `.wrap`, `.hero-grid`, and `.menu-btn`. Section IDs in `index.html` double as navigation targets.
- JavaScript uses camelCase for named helpers such as `setMenu` in `index.js`. Short local names such as `btn`, `nav`, and `io` are common in the current code.

## Code Style

- The site uses native HTML, CSS, and browser JavaScript. The repository has no formatter, linter, build configuration, or package manifest.
- `index.html` uses two-space indentation inside most sections. The page is laid out with `header`, `nav`, `main`, named `section` elements, and `footer`.
- `style.css` declares palette and font variables in `:root`, groups styles by section comments, and ends with responsive and reduced-motion rules. Most simple rules are written on one line.
- `index.js` is enclosed in a strict-mode IIFE. It uses single-quoted strings, semicolons, `var`, and traditional callbacks. The project's ES6+ requirement applies to future implementation.

## Imports and Boundaries

- `index.html` loads `style.css` and refers to `script.js` using relative URLs. The tracked JavaScript file is `index.js`, so the current script reference does not resolve within the checkout.
- `index.js` uses browser globals and standard DOM APIs directly. It has no imports, exports, or third-party runtime code.

## Error Handling and Feedback

- `index.js` checks name, email, and project details on submit, toggles the `invalid` class, and writes feedback into the form's live status element in `index.html`.
- The current valid path assembles a `mailto:` URL. It has no network response handling. DOM lookups for required page elements are assumed to succeed.
- `style.css` provides focus styles and an invalid field border. `index.html` provides a skip link and exposes the menu's expanded state through ARIA attributes.

*Convention analysis: 2026-12-26*
