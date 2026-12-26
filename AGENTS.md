# Project guardrails for shaikhumar.dev

- Personal brand name is **Shaikh Umar**. Use it consistently in public copy and metadata.

## Technology

- Build the portfolio with vanilla HTML5, CSS3, and ES6+ JavaScript. The entry files are `index.html`, `style.css`, and `script.js`.
- Serve the site directly as static files. Frameworks, bundlers, build steps, and runtime npm dependencies are out of scope. This includes React, Next.js, Tailwind, and Bootstrap as site dependencies.

## Audience and content

- Write for freelance clients in US and EU startups and digital agencies, the Middle East, and regional businesses and educational institutes.
- Use client-facing copy. Omit recruiter and résumé framing, job-seeking language, data entry and one-month internship entries, Meta Coursera certificates, and claims about starting in 2024.
- Use facts supported by the brief or verified source material. Omit invented testimonials, client logos, pricing tiers, and metrics.
- Advertise only mastered services. Cybersecurity, native mobile development, and desktop app development are out of scope.

## Domain and project links

- Use `https://shaikhumar.dev` for canonical links and all site URLs in metadata, including Open Graph. If deploying on GitHub Pages, set `CNAME` to `shaikhumar.dev`. Remove references to the previous GitHub Pages URL.
- Use only these live project destinations: [Baduku Matrimony](https://badukumatrimony.com/) and [Sunrise Studios](https://sunrisestudios.in/).
- Label Madrasa Space and Fahma Academia **In Development** and render their names without clickable project URLs.

## Portrait

- Use only Umar's supplied original portrait. Generative edits to his face, hair, or likeness are prohibited.
- Crop with `object-fit: cover` and `object-position: top`, optimize with WebP and responsive sizing, and frame the image in CSS with the site palette.

## Phase verification

Before marking any implementation phase complete, serve the site and verify all of the following.

- Zero browser console errors and zero horizontal overflow at 375px, 768px, and 1280px.
- Explicit `label[for]` associations with a matching unique `id` on every form input, select, and textarea.
- A working `wa.me` link and working loading, success, and error states for static form submission.
- Semantic HTML and accessible keyboard interaction, focus, headings, landmarks, and form feedback.

## Interactive GSD decisions

When a GSD discussion asks the user to choose a layout, scope, or other decision, wait for the user's explicit answer before continuing dependent work. Never treat elapsed time, a recommended option, or a preselected option as consent. If no answer arrives, keep the question pending and resume when the user responds.
