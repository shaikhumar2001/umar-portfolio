# Phase 8 verification

## Icon choices

Compared upstream outline glyphs from Tabler, Lucide, and Heroicons for recognizability and legibility. The chosen icons share rounded strokes for regular interface cues. The named WhatsApp action uses its recognizable brand mark. See `assets/icons/LICENSE` for the pinned versions and notices.

| Placement | Source and glyph | Why it fits |
| --- | --- | --- |
| Web apps | Tabler Code | Compact code brackets signal custom development |
| Business websites | Tabler Browser | Browser chrome distinguishes websites from app code |
| APIs and real-time systems | Lucide Network | Connected nodes suggest systems exchanging data |
| Hosting and maintenance | Tabler Server | Stacked racks distinguish infrastructure from websites |
| Featured project links | Lucide External Link | An arrow leaving a box cues the external destination |
| Email | Lucide Mail | A simple envelope is legible at link size |
| WhatsApp | Font Awesome Brands WhatsApp | The recognizable platform glyph matches the labeled link |

## Served results

- Compared the previous light hero and the new navy blueprint hero. Confirmed the portrait is the only right-side visual and the featured screenshots and About portrait load.
- Chromium passed at 375, 768, 900, 901 and 1280 CSS pixels with zero console errors or horizontal overflow. Overflow masking was disabled for measurements.
- All nine icon instances resolve to local, non-focusable SVG symbols. Text labels remain available, and icon links meet the 24px minimum target dimensions. Mobile menu keyboard interaction, focus return and anchor clearance passed.
- Checked sampled text and icon contrast from computed styles, using a conservative lightest-color estimate for the hero grid. Hero supporting copy measured at least 5.97:1, hero heading at least 8.22:1, service glyphs 7.29:1, and sampled focus indicators 4.80:1 or higher.
- At 375px, 200% root text size passed with both standard and forced colors after allowing long words to wrap. Checked focus visibility, icon sizing and reduced-motion behavior.
- Confirmed heading and landmark structure, unique IDs, explicit labels, canonical URL and expected project destinations. WhatsApp redirected to its chat endpoint for the verified number.
- Intercepted Formspree requests at 375, 768 and 1280px and confirmed loading, disabled submission, rejected JSON, retained input, successful retry and live feedback. The tests generated no live inquiries.
- JavaScript syntax and Git whitespace checks passed.
