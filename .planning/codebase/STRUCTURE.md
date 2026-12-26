---
last_mapped_commit: e2a56487d7a96b1164ed2e3e57863d284e07b1d7
last_mapped_at: 2026-12-26
---
# Codebase Structure

**Analysis Date:** 2026-12-26

## Directory Layout

```text
.
├── AGENTS.md
├── index.html
├── index.js
├── style.css
├── .planning/
│   ├── codebase/
│   ├── config.json
│   └── graphs/
└── graphify-out/
```

## Directory Purposes

- The root contains the three tracked site files, `index.html`, `style.css`, and `index.js`, alongside the project instructions in `AGENTS.md`.
- `.planning/codebase/` contains the GSD map. `.planning/config.json` and `.planning/graphs/` hold workflow settings and the GSD knowledge graph.
- `graphify-out/` contains Graphify's generated build output and local cache.

## Key File Locations

| Concern | Location |
| --- | --- |
| Browser entry and site content | `index.html` |
| Head metadata and linked assets | `index.html:3` |
| Page interactions | `index.js` |
| Script path referenced by the page | `index.html:161` points to `script.js`, which is absent while the source is `index.js` |
| Shared styles and responsive rules | `style.css` |
| Contact markup | `index.html:135` |
| Contact behavior | `index.js:44` |
| Workflow configuration | `.planning/config.json` |

The tracked site files contain no test harness, build manifest, dedicated asset directory, or hosting configuration. No portrait is tracked at the mapped baseline.

## Naming Conventions

- Runtime filenames are lowercase at the root, as in `index.html`, `index.js`, and `style.css`. The supplied guardrails specify `script.js` as the intended JavaScript filename.
- Section IDs are short lowercase anchor names such as `work` and `contact` in `index.html`. Reusable CSS classes use names such as `menu-btn` and `contact-grid` in `index.html` and `style.css`.

## Where to Add New Code

- Edit page sections, canonical metadata, project links, and form fields in `index.html`.
- Add or adjust responsive and component rules in `style.css`, keeping the existing shared tokens and breakpoints in view.
- Align the tracked JavaScript filename with the `script.js` reference in `index.html` before adding site behavior. Keep vanilla menu, navigation, and inquiry interactions in that script.
- Integrate a supplied portrait as a static asset referenced from `index.html` and framed in `style.css`.

## Special Directories

- `.planning/codebase/` is GSD's authored mapping output and is separate from site source.
- `.planning/graphs/` preserves the generated graph, report, and snapshot. `graphify-out/` contains the local generator output and cache.

---

*Structure analysis: 2026-12-26*
