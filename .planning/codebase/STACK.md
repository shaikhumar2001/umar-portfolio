---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# Technology Stack

**Analysis Date:** 2026-12-26

## Languages

- HTML5 in `index.html` defines the single-page portfolio, navigation, and inquiry form.
- CSS3 in `style.css` handles the palette, type, reusable layout, breakpoints, and reduced-motion styles. It uses custom properties, Grid, Flexbox, and responsive sizing.
- Vanilla JavaScript in `index.js` implements the footer year, mobile menu, active section highlighting, and form handling. The current HTML references `script.js`, which is absent. The target stack specifies `script.js` with ES6+ JavaScript.

## Runtime

- A modern browser renders the static document and stylesheet directly.
- The script uses the DOM, `FormData`, constraint validation, and feature-detected `IntersectionObserver`.
- The site has no application server, package manager, package manifest, or lockfile.

## Frameworks

- The tracked site uses no framework, compiler, bundler, or test runner.
- Framework names in `index.html` describe client services and portfolio work.

## Key Dependencies

- `index.html` loads Bricolage Grotesque and IBM Plex Sans from Google Fonts. System font fallbacks are declared in `style.css`.
- The existing contact script depends on the visitor's configured mail handler after building a `mailto:` URL. The browser has no configured form endpoint.

## Configuration

- Content, link destinations, and asset references are set in `index.html`.
- Design tokens and responsive breakpoints are set in `style.css`.
- No build or deployment configuration is tracked. GSD and Graphify are planning tools outside the site runtime.

## Platform Requirements

- Development and verification can serve the three static source files from a local HTTP server.
- Any static host can serve the current asset types. The intended public origin is `https://shaikhumar.dev`. The repository does not establish the active hosting setup.
- Add a `CNAME` for the canonical domain if GitHub Pages is used.
