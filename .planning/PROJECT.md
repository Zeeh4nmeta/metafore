# Metafore

## What This Is

Metafore is a design system and component library that enables a designer to turn Figma designs into pixel-perfect, deployable web demos for stakeholder presentations. It bridges the gap between design and live prototypes — build the design system once from Figma, then rapidly produce shareable demos for any project using the same components.

## Core Value

A designer can go from Figma file to live, pixel-perfect web demo that stakeholders can interact with — fast and consistently.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Design system built from 2 Figma reference files (design system + components, components-only)
- [ ] Design tokens (colors, spacing, typography) synced from Figma via MCP
- [ ] Component library matching Figma components with pixel-perfect fidelity
- [ ] Figma MCP integration for ongoing token and component sync
- [ ] Simple shared repo structure (/packages/ui + /apps/[project])
- [ ] Project demos created from additional Figma files using shared components
- [ ] Responsive across web viewports (desktop, tablet, mobile)
- [ ] Each demo deployable to Vercel as a shareable URL

### Out of Scope

- Native mobile apps — web viewports only for simplicity
- Production-grade architecture — this is for stakeholder demos, not shipping to users
- Turborepo/monorepo tooling — start simple, upgrade later if needed
- Backend/API integration — demos are front-end only
- Authentication/user management — not needed for demo purposes

## Context

- The creator is a designer experimenting with Claude to produce live prototypes from Figma designs
- Primary audience is stakeholders who need to see and interact with designs in a browser
- Two source Figma files serve as the design system foundation: one for design system + components, one for components only
- Additional Figma files will be provided per project to build demos from
- Pixel-perfect fidelity is critical — stakeholders compare demos side-by-side with Figma
- This may grow into something larger if the workflow proves valuable, but the architecture should not over-invest in that assumption

## Constraints

- **Tech stack**: React + Tailwind CSS — non-negotiable
- **Deployment**: Vercel — non-negotiable
- **Design source**: Figma via MCP — designs are the source of truth
- **Fidelity**: Pixel-perfect — stakeholders compare with Figma originals
- **Scope**: Web viewports only (desktop, tablet, mobile) — no native

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Simple shared repo over Turborepo | Reduce setup friction for experimentation; easy to upgrade later | — Pending |
| Web viewports only, no native | Simplicity for experimentation; native adds significant complexity | — Pending |
| Figma MCP for both tokens and components | Full sync keeps code and design in lockstep | — Pending |
| React + Tailwind over other frameworks | Designer's preference; strong Figma-to-code ecosystem | — Pending |

---
*Last updated: 2026-02-23 after initialization*
