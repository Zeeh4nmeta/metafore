# Phase 1: Foundation Setup - Context

**Gathered:** 2026-02-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Establish monorepo structure with `/packages/ui` and `/apps/[project]` layout. User can import components from @metafore/ui, push to GitHub, and run build/dev commands from root that cascade to all packages. This is infrastructure only — no design tokens, component library, or deployment.

</domain>

<decisions>
## Implementation Decisions

### Demo app framework
- Next.js with App Router for all demo apps in `/apps/`
- Tailwind CSS available in apps, but prefer consuming @metafore/ui tokens and components
- When something doesn't map to existing tokens/components, use exact values from Figma directly (pixel-perfect fidelity priority)
- One starter demo app initially: `apps/demo` (generic, project-agnostic)

### Monorepo & tooling
- pnpm as package manager
- Turborepo for monorepo orchestration and build caching
- TypeScript strict mode across all packages
- Node 20 LTS target

### Project conventions
- ESLint + Prettier for linting and formatting
- Folder-per-component pattern in @metafore/ui (e.g., `Button/Button.tsx`, `Button/index.ts`)
- Conventional Commits (feat:, fix:, docs: prefixes)
- Husky + lint-staged for Git hooks (pre-commit formatting, commit message validation)

### Starter content
- Welcome page in demo app — branded, confirms setup works, shows one imported @metafore/ui component
- @metafore/ui exports one basic component initially (e.g., Button) to validate the full build/export/import pipeline
- Root-level README with project overview, structure, and setup instructions (pnpm install, dev commands)

### Claude's Discretion
- Exact Turborepo pipeline configuration
- tsconfig structure and shared config approach
- ESLint rule selection and Prettier config details
- Which basic component to use for validation (Button recommended)
- Build tool for @metafore/ui package (Vite library mode, tsup, etc.)

</decisions>

<specifics>
## Specific Ideas

- Styling priority: use @metafore/ui tokens and components first, fall back to exact Figma values when tokens don't cover it — never approximate
- Demo app should be duplicable as a template for future client-specific projects

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation-setup*
*Context gathered: 2026-02-24*
