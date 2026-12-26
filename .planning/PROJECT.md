# shaikhumar.dev

## What This Is

Umar's freelance engineering portfolio helps prospective clients understand what he can build, review shipped work, and send a project inquiry. It serves US and EU startups and agencies, clients in the Middle East, and regional businesses and educational institutes.

## Core Value

A qualified client can assess Umar's work from credible evidence and reliably send a project inquiry.

## Current Milestone: v1.1 Freelance Client Edition

**Goal:** Upgrade the existing static portfolio for freelance clients at https://shaikhumar.dev while preserving its engineering blueprint visual design.

**Target features:**

- Vanilla foundation, client positioning, metadata, and accessible form and WhatsApp conversion.
- Six work entries grouped by verification status, featured screenshot slots, updated toolkit and About with the supplied JPEG.
- Release verification across the required widths and both contact routes.

v1.1 supersedes the unstarted v1.0 plan. Phases 1–3 are retained in Git history as unstarted work. v1.1 begins at Phase 4. Optional research was skipped.

## Requirements

### Validated

- The existing repo contains a one-page static portfolio with services, work, process, about, and contact sections.
- The markup exposes in-page navigation and contact options. Browser behavior and submission delivery still need verification.

### Active

- [ ] Serve the page using the required vanilla entry files and canonical domain.
- [ ] Publish client-facing copy and display work with accurate status and authorized project links.
- [ ] Integrate and optimize the supplied original portrait.
- [ ] Provide accessible WhatsApp and static form contact paths with verifiable feedback.
- [ ] Pass every verification gate in [AGENTS.md](../AGENTS.md) before closing each phase.

### Out of Scope

- Frameworks, build steps, bundlers, and runtime npm dependencies for the portfolio.
- Recruiter-facing content, unmastered services, unsupported claims, and live links for work in development.
- Generative portrait edits.

## Context

[AGENTS.md](../AGENTS.md) is the primary project brief. The [codebase map](codebase/ARCHITECTURE.md) records the original implementation. The current site includes the Formspree contact flow, responsive portrait and static Vercel configuration.

## Constraints

- Site provenance is limited to supplied or verified facts and assets.
- The canonical domain is `https://shaikhumar.dev`. Vercel is the selected host. Add the domain in the Vercel project and apply the DNS records Vercel provides.
- Static form transport must work from a browser and confirm the result from an authorized endpoint.

## Key Decisions

| Decision | Rationale | Outcome |
|---|---|---|
| Use a vanilla static site | Required by the brief | Locked |
| Deploy on Vercel | Serve the repository root without a build step | Configured locally, deployment pending |
| Use only supplied shipped project URLs | Preserve accurate work status | Locked |
| Implement shared contact prerequisites in Phase 1 | All phase closures require a working contact flow | Planned |
| Use Graphify alongside the source review | Keep a queryable source graph and a human-readable codebase map | Enabled |

## Evolution

At each phase transition, update the active and validated requirements and record new decisions. At each milestone boundary, revisit the core value, scope, and current project context.

*Last updated 2026-12-26 after starting v1.1.*
