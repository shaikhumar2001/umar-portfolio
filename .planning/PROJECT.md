# shaikhumar.dev

## What This Is

Umar's freelance engineering portfolio helps prospective clients understand what he can build, review shipped work, and send a project inquiry. It serves US and EU startups and agencies, clients in the Middle East, and regional businesses and educational institutes.

## Core Value

A qualified client can assess Umar's work from credible evidence and reliably send a project inquiry.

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

[AGENTS.md](../AGENTS.md) is the primary project brief. The [codebase map](codebase/ARCHITECTURE.md) records the existing implementation. The baseline has a script filename mismatch, a mail-client form flow, and no tracked portrait or hosting configuration.

## Constraints

- Site provenance is limited to supplied or verified facts and assets.
- The canonical domain is `https://shaikhumar.dev`. GitHub Pages requires the matching hostname in `CNAME` if selected.
- Static form transport must work from a browser and confirm the result from an authorized endpoint.

## Key Decisions

| Decision | Rationale | Outcome |
|---|---|---|
| Use a vanilla static site | Required by the brief | Locked |
| Use only supplied shipped project URLs | Preserve accurate work status | Locked |
| Implement shared contact prerequisites in Phase 1 | All phase closures require a working contact flow | Planned |
| Use Graphify alongside the source review | Keep a queryable source graph and a human-readable codebase map | Enabled |

## Evolution

At each phase transition, update the active and validated requirements and record new decisions. At each milestone boundary, revisit the core value, scope, and current project context.

*Last updated 2026-12-26 after initialization.*
