# Roadmap: Metafore

**Project:** Metafore Design System
**Goal:** A designer can go from Figma file to live, pixel-perfect web demo that stakeholders can interact with — fast and consistently.
**Total Requirements:** 24 v1 requirements
**Phases:** 7

## Phases

- [ ] **Phase 1: Foundation Setup** - Establish monorepo structure and repository
- [ ] **Phase 2: Token Infrastructure** - Automate Figma token extraction and sync
- [ ] **Phase 3: Component Sync** - Sync Figma component structure to React
- [ ] **Phase 4: Core Components** - Build atomic component library
- [ ] **Phase 5: Design System AI Readiness** - Structure design system for Claude-for-Figma plugin
- [ ] **Phase 6: Responsive & Theming** - Implement responsive design and dark mode
- [ ] **Phase 7: Deployment & Demo** - Deploy first stakeholder demo

## Phase Details

### Phase 1: Foundation Setup
**Goal**: Project infrastructure is ready to support design system and demo apps
**Depends on**: Nothing (first phase)
**Requirements**: STRC-01, STRC-02, STRC-04
**Success Criteria** (what must be TRUE):
  1. User has a local monorepo with `/packages/ui` and `/apps/[project]` structure running
  2. User can import components from @metafore/ui package in any demo app
  3. User can push code to GitHub remote repository and see it tracked
  4. User can run build and dev commands from root that cascade to all packages

**Plans:** 2 plans

Plans:
- [ ] 01-01-PLAN.md — Monorepo scaffold + @metafore/ui package with Button component
- [ ] 01-02-PLAN.md — Next.js demo app + dev tooling + GitHub remote

---

### Phase 2: Token Infrastructure
**Goal**: Design tokens automatically sync from Figma to Tailwind CSS without manual copying
**Depends on**: Phase 1
**Requirements**: TOKN-01, TOKN-03, TOKN-04, TOKN-05, TOKN-06
**Success Criteria** (what must be TRUE):
  1. User can tell Claude "sync with Figma" and see tokens update in Tailwind config
  2. User can change a color in Figma, sync, and see the exact hex value reflected in code
  3. User has design tokens (colors, spacing, typography, shadows) available as Tailwind utilities
  4. User can verify Figma is the source of truth — code never writes back to Figma
  5. User gets pixel-perfect fidelity with exact hex values and spacing matching Figma

**Plans**: TBD

---

### Phase 3: Component Sync
**Goal**: Figma component structure and variants are reflected in React component hierarchy
**Depends on**: Phase 2
**Requirements**: TOKN-02, STRC-03
**Success Criteria** (what must be TRUE):
  1. User can sync Figma components and see React components generated with matching hierarchy
  2. User can see Figma component variants reflected as React props
  3. User can scaffold a new demo project quickly using existing components
  4. User observes component naming and organization match between Figma and code

**Plans**: TBD

---

### Phase 4: Core Components
**Goal**: Component library provides all essential UI elements with full interactive states
**Depends on**: Phase 3
**Requirements**: COMP-01, COMP-02, COMP-03, COMP-04, COMP-05
**Success Criteria** (what must be TRUE):
  1. User can build demo interfaces using core components (Button, Input, Select, Checkbox, Radio, Card, Modal, Navbar, Typography, Grid/Flex containers)
  2. User can change component appearance via props (size, color, state variants)
  3. User can navigate all components via keyboard and see focus indicators
  4. User can copy component source code from the project (not node_modules) to customize
  5. User can interact with all component states (hover, focus, active, disabled, loading, error)

**Plans**: TBD

---

### Phase 5: Design System AI Readiness
**Goal**: Figma design system is structured and configured so the Claude-for-Figma plugin generates on-brand designs using Metafore tokens and components
**Depends on**: Phase 4
**Requirements**: DSGN-01, DSGN-02, DSGN-03, DSGN-04
**Success Criteria** (what must be TRUE):
  1. User can use the Claude-for-Figma plugin and it references Metafore design tokens (colors, typography, spacing) when generating designs
  2. User can generate a new page design via the plugin and it uses existing Metafore Figma components (Button, Card, etc.)
  3. User can see Code Connect mappings linking Figma components to @metafore/ui React components — generated designs are immediately implementable
  4. User can verify plugin-generated designs follow brand guidelines via configured design system rules

**Plans**: TBD

---

### Phase 6: Responsive & Theming
**Goal**: All components and layouts work across devices and support light/dark themes
**Depends on**: Phase 5
**Requirements**: RESP-01, RESP-02, COMP-06
**Success Criteria** (what must be TRUE):
  1. User can view demo apps on desktop (1366px+), tablet (768px), and mobile (360px) with proper layout
  2. User can toggle dark mode and see all components adapt with correct colors
  3. User can see system preference automatically detect and apply light/dark theme
  4. User can browse a component showcase page showing all components with variants and states

**Plans**: TBD

---

### Phase 7: Deployment & Demo
**Goal**: First stakeholder demo is deployed and shareable via URL
**Depends on**: Phase 6
**Requirements**: DEPL-01, DEPL-02
**Success Criteria** (what must be TRUE):
  1. User can deploy a demo app to Vercel and receive a shareable preview URL
  2. User can share the URL with stakeholders who can interact with the demo in their browser
  3. User sees actual content (text, images, data) extracted from Figma design files in the demo
  4. User can deploy multiple demo apps independently with separate preview URLs

**Plans**: TBD

---

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation Setup | 1/2 | In Progress | - |
| 2. Token Infrastructure | 0 | Not started | - |
| 3. Component Sync | 0 | Not started | - |
| 4. Core Components | 0 | Not started | - |
| 5. Design System AI Readiness | 0 | Not started | - |
| 6. Responsive & Theming | 0 | Not started | - |
| 7. Deployment & Demo | 0 | Not started | - |

---

**Created:** 2026-02-24
**Last Updated:** 2026-02-24T12:48:00Z (Phase 1 Plan 1 complete)
