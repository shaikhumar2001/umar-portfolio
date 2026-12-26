# Phase 7: Industry Experience - Context

**Gathered:** 2026-12-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Add a client-focused engineering track record at `#experience` between `#work` and `#process`. Keep Selected Work focused on products and Experience focused on engineering ownership and production delivery. Preserve the static site and its existing conversion paths.
</domain>

<decisions>
## Implementation Decisions

### Layout and navigation
- D-01: The user selected a vertical timeline with compact cards. Use a line and blue markers, with three readable cards that stack on mobile.
- D-02: Add Experience to the sticky navigation, using the existing mobile menu and active-section behavior. Ensure anchors clear the header.
- D-03: Keep Work on the soft band, Experience on paper, Process on soft and Stack on paper. Continue alternation through About.
- D-04: Reuse the existing palette tokens, Bricolage Grotesque and IBM Plex Sans, and architectural borders. Use h2 for the section and h3 for each role.

### Content
- Use the supplied eyebrow “Engineering Track Record” and heading “Industry-grade experience, not guesswork.”
- Use the supplied subheading “Before working directly with your team, I've architected high-concurrency backends, maintained 99.9% production uptime on Linux servers, and owned full-stack delivery from code to infrastructure.”
- Present exactly these three roles in order. Keep the supplied context, dates, mode or location and trust tag visible.
- Independent Full-Stack & Infrastructure Engineer, Self-Employed · Technical Partner, Sunrise Studios, May 2026 – Present, Remote / Global. Tag: End-to-End Client Delivery & IT Ops. Cover shipping Baduku Matrimony and Sunrise Studios with Next.js, TypeScript, SQLite, local object storage and Docker, Sunrise Studios' VPS, Docker, GitHub and domain/DNS ownership, and ongoing website, SEO, GBP, Search Console, maintenance and Cloudflare R2 work on Madrasa Space and Fahma Academia.
- Backend Developer, SAJRE Edutech Private Limited, Sep 2025 – May 2026, Dharwad, India. Tag: 99.9% Uptime · Enterprise Backend. Cover high-concurrency Django backend ownership, Daphne/Uvicorn and Redis WebSocket infrastructure, and Linux/Ubuntu VPS, systemd, Nginx, Gunicorn and incident resolution. Scope 99.9% uptime to this engagement.
- Software Development Engineer, Open Source Community Center, May 2025 – Aug 2025, Remote. Tag: Remote Full-Stack Product Team. Cover production onboarding delivery with a remote team using Next.js, React and TypeScript, and authentication and authorization with JWT, HTTP cookies and Server Actions.
- Link only the two shipped projects to their approved URLs with target="_blank" and rel="noopener noreferrer". Mark Madrasa Space and Fahma Academia In Development and leave them unlinked. Keep copy focused on client outcomes and ownership.
</decisions>

<canonical_refs>
## Canonical References

Downstream agents must read these before planning or implementation.

- `AGENTS.md` — stack, truthfulness, links and verification gates.
- `.planning/ROADMAP.md` — Phase 7 boundary and success criteria.
- `.planning/phases/05-work-stack-and-about/05-CONTEXT.md` — prior work and proof decisions.
- `.planning/phases/06-release-verification/06-VERIFICATION.md` — release checks and existing behavior.
</canonical_refs>

<code_context>
## Existing Code Insights

- `index.html` contains `#work`, `#process`, `#stack` and the sticky `#nav`.
- `style.css` provides `.section`, `.alt`, `.card`, design tokens and responsive rules. Existing scroll padding accounts for the sticky header.
- `script.js` manages the mobile menu and active navigation. Check the new anchor against those behaviors.
</code_context>

<specifics>
## Specific Ideas

Emphasize trust tags and production ownership with concise, scannable bullets. Keep product descriptions in Selected Work and avoid recruiter framing, unsupported claims and additional roles.
</specifics>

<deferred>
## Deferred Ideas

None.
</deferred>
