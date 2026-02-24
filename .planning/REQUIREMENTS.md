# Requirements: Metafore

**Defined:** 2026-02-24
**Core Value:** A designer can go from Figma file to live, pixel-perfect web demo that stakeholders can interact with — fast and consistently.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Token Infrastructure

- [ ] **TOKN-01**: Design tokens (colors, spacing, typography, shadows) are extracted from Figma and written to Tailwind v4 `@theme` config
- [ ] **TOKN-02**: Figma component structure is synced to code — component hierarchy and variants reflected in React components
- [ ] **TOKN-03**: Figma MCP integration enables Claude to read Figma files and generate/update components via conversation
- [ ] **TOKN-04**: User can trigger a full sync by telling Claude "sync with Figma" — code updates to match latest Figma state
- [ ] **TOKN-05**: Figma is the source of truth — code always reflects Figma, never the other way around
- [ ] **TOKN-06**: Pixel-perfect fidelity achieved via exact hex values, spacing, and arbitrary Tailwind values matching Figma precisely

### Component Library

- [ ] **COMP-01**: Core component set built from Figma reference files (Button, Input, Select, Checkbox, Radio, Card, Modal, Navbar, Typography, Grid/Flex containers)
- [ ] **COMP-02**: Components support variants via props (size, color, state) using class-variance-authority (CVA)
- [ ] **COMP-03**: Components meet basic accessibility standards (color contrast, keyboard navigation, focus indicators)
- [ ] **COMP-04**: Components follow ownership model (shadcn/ui-style) — source code lives in project, not in node_modules
- [ ] **COMP-05**: All components include interactive states (hover, focus, active, disabled, loading, error)
- [ ] **COMP-06**: Auto-generated component showcase page displaying all components with their variants and states

### Responsive & Theming

- [ ] **RESP-01**: All components and layouts are responsive across desktop (1366px+), tablet (768px), and mobile (360px) viewports
- [ ] **RESP-02**: Dark mode support via CSS variables and class-based toggle with system preference detection

### Deployment & Demo

- [ ] **DEPL-01**: Project deployable to Vercel with preview URLs for each demo app
- [ ] **DEPL-02**: Demo apps use actual content (text, images, data) extracted from Figma design files

### Project Structure

- [x] **STRC-01**: Simple shared repo structure with `/packages/ui` (design system) and `/apps/[project]` (demo apps)
- [x] **STRC-02**: Design system importable by any app in the repo via path aliases
- [ ] **STRC-03**: New demo projects can be scaffolded quickly using shared components
- [x] **STRC-04**: Project hosted on GitHub as a remote repository

### Design System AI Readiness

- [ ] **DSGN-01**: Figma design system file structured with proper variables (colors, typography, spacing) so the Claude-for-Figma plugin can reference them when generating designs
- [ ] **DSGN-02**: Figma components organized with proper naming, variants, and auto-layout so the plugin can compose them into new page designs
- [ ] **DSGN-03**: Code Connect mappings established between Figma components and @metafore/ui React components — plugin-generated designs are immediately implementable in code
- [ ] **DSGN-04**: Design system rules configured for the Claude-for-Figma plugin to enforce brand consistency in generated designs

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Sharing & Collaboration

- **SHAR-01**: Password-protected preview deployments for stakeholder demos
- **SHAR-02**: Comment mode on deployed demos for stakeholder feedback

### Advanced

- **ADVN-01**: Motion design integration — animations and transitions from Figma preserved in code
- **ADVN-02**: Designer-friendly CLI for natural language component addition
- **ADVN-03**: Turborepo upgrade for build caching and optimized task orchestration

## Out of Scope

| Feature                                                                | Reason                                                              |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Production optimization (bundle splitting, tree shaking, lazy loading) | Demos prioritize fidelity over performance                          |
| Server-side rendering                                                  | Demos are client-side; SEO irrelevant for stakeholder presentations |
| Backend/API integration                                                | Demos use mock data; real backends add deployment complexity        |
| Comprehensive testing infrastructure                                   | Demos are visual prototypes; pixel-perfect comparison is the "test" |
| Complex state management (Redux, Zustand)                              | Demo state needs are simple; React useState/useContext sufficient   |
| npm package distribution                                               | Component ownership model (copy-paste) is the chosen approach       |
| Multi-framework support (Vue, Angular)                                 | React + Tailwind only                                               |
| Native mobile apps                                                     | Web viewports only for simplicity                                   |

## Traceability

| Requirement | Phase   | Status   |
| ----------- | ------- | -------- |
| TOKN-01     | Phase 2 | Pending  |
| TOKN-02     | Phase 3 | Pending  |
| TOKN-03     | Phase 2 | Pending  |
| TOKN-04     | Phase 2 | Pending  |
| TOKN-05     | Phase 2 | Pending  |
| TOKN-06     | Phase 2 | Pending  |
| COMP-01     | Phase 4 | Pending  |
| COMP-02     | Phase 4 | Pending  |
| COMP-03     | Phase 4 | Pending  |
| COMP-04     | Phase 4 | Pending  |
| COMP-05     | Phase 4 | Pending  |
| COMP-06     | Phase 6 | Pending  |
| RESP-01     | Phase 6 | Pending  |
| RESP-02     | Phase 6 | Pending  |
| DEPL-01     | Phase 7 | Pending  |
| DEPL-02     | Phase 7 | Pending  |
| STRC-01     | Phase 1 | Complete |
| STRC-02     | Phase 1 | Complete |
| STRC-03     | Phase 3 | Pending  |
| STRC-04     | Phase 1 | Complete |
| DSGN-01     | Phase 5 | Pending  |
| DSGN-02     | Phase 5 | Pending  |
| DSGN-03     | Phase 5 | Pending  |
| DSGN-04     | Phase 5 | Pending  |

**Coverage:**

- v1 requirements: 24 total
- Mapped to phases: 24
- Unmapped: 0 (100% coverage)

---

_Requirements defined: 2026-02-24_
_Last updated: 2026-02-24 after requirements update (added DSGN-01 through DSGN-04)_
