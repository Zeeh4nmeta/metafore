---
phase: 01-foundation-setup
plan: 01
subsystem: infrastructure
tags: [monorepo, turborepo, pnpm, typescript, foundation]
completed: 2026-02-24T12:48:00Z
duration: 180s

dependency_graph:
  requires: []
  provides:
    - monorepo-structure
    - pnpm-workspaces
    - turborepo-orchestration
    - typescript-strict-config
    - ui-package-scaffold
  affects:
    - all future packages and apps

tech_stack:
  added:
    - pnpm@10.30.2 (package manager)
    - Turborepo@2.8.10 (build orchestration)
    - TypeScript@5.9.3 (type system)
    - tsup@8.5.1 (UI package bundler)
    - React@19.0.0 (UI library - peerDep)
  patterns:
    - pnpm workspaces with workspace:* protocol
    - Turborepo pipeline with build caching
    - Shared tsconfig.base.json with strict mode
    - Package exports field for CJS/ESM dual format
    - NodeNext module resolution with explicit file extensions

key_files:
  created:
    - package.json (root workspace config)
    - pnpm-workspace.yaml (workspace definition)
    - turbo.json (build pipeline)
    - tsconfig.base.json (shared TS config)
    - .nvmrc (Node 20 LTS target)
    - .gitignore (preserves .planning/)
    - packages/ui/package.json (@metafore/ui package)
    - packages/ui/tsup.config.ts (build config)
    - packages/ui/tsconfig.json (extends base)
    - packages/ui/src/Button/Button.tsx (starter component)
    - packages/ui/src/Button/index.ts (component barrel)
    - packages/ui/src/index.ts (package entry)
  modified: []

decisions:
  - Added packageManager field to root package.json (required by Turborepo 2.x)
  - Used tsup with outExtension config to generate .mjs for ESM (matches package.json exports)
  - Set incremental: false in UI package tsconfig to avoid conflict with tsup dts build
  - Used explicit .js extensions in imports for NodeNext moduleResolution compatibility

metrics:
  tasks_completed: 2
  tasks_total: 2
  commits: 2
  files_created: 13
  files_modified: 2
---

# Phase 1 Plan 1: Monorepo Foundation Setup Summary

**One-liner:** Established production-grade monorepo with pnpm workspaces, Turborepo orchestration, TypeScript strict mode, and buildable @metafore/ui package with Button component.

## What Was Built

Created the foundational monorepo infrastructure from scratch, establishing the core project structure that all future phases depend on. The setup uses pnpm workspaces for package management, Turborepo for build orchestration and caching, and TypeScript strict mode across all packages. The @metafore/ui package is scaffold with tsup for dual CJS/ESM output and a starter Button component to validate the full build pipeline.

### Task 1: Root Monorepo Structure
- Initialized root workspace with pnpm workspaces configuration
- Added Turborepo with task pipeline (build, dev, lint, type-check, clean)
- Created shared tsconfig.base.json with strict mode enforcement
- Set Node 20 LTS target via .nvmrc
- Configured .gitignore to preserve .planning/ directory
- Installed core dependencies: turbo, typescript

**Commit:** `e086652`

### Task 2: @metafore/ui Package with Button Component
- Created packages/ui/ with full package structure
- Configured tsup for CJS + ESM output with type declarations
- Implemented Button component with variant (primary/secondary/outline) and size (sm/md/lg) props
- Added package.json with exports field for dual format support
- Configured TypeScript to extend base config with NodeNext module resolution
- Fixed import paths to use explicit .js extensions (NodeNext requirement)
- Built package successfully: dist/index.js (CJS), dist/index.mjs (ESM), dist/index.d.ts (types)
- Verified React is externalized (1KB output size, not bundled)

**Commit:** `b489076`

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Missing packageManager field]**
- **Found during:** Task 2, first build attempt
- **Issue:** Turborepo 2.x requires `packageManager` field in root package.json but it was missing from initial scaffold
- **Fix:** Added `"packageManager": "pnpm@10.30.2"` to root package.json
- **Files modified:** package.json
- **Commit:** Included in Task 2 commit (b489076)

**2. [Rule 1 - TypeScript incremental flag conflict]**
- **Found during:** Task 2, tsup dts build
- **Issue:** tsconfig.base.json had `"incremental": true` which conflicts with tsup's dts generation (error TS5074)
- **Fix:** Set `"incremental": false` in packages/ui/tsconfig.json to override base config
- **Files modified:** packages/ui/tsconfig.json
- **Commit:** Included in Task 2 commit (b489076)

**3. [Rule 1 - Missing explicit file extensions]**
- **Found during:** Task 2, tsup dts build
- **Issue:** Import paths used implicit extensions (`'./Button'`) but NodeNext moduleResolution requires explicit `.js` extensions (error TS2834)
- **Fix:** Updated all import paths to use explicit extensions: `'./Button.js'`, `'./Button/index.js'`
- **Files modified:** packages/ui/src/index.ts, packages/ui/src/Button/index.ts
- **Commit:** Included in Task 2 commit (b489076)

**4. [Rule 2 - Missing tsup outExtension config]**
- **Found during:** Task 2, build output verification
- **Issue:** tsup generated `index.js` for ESM but package.json exports field referenced `index.mjs`
- **Fix:** Added `outExtension` config to tsup to generate `.mjs` for ESM format (matches research Pattern 5)
- **Files modified:** packages/ui/tsup.config.ts
- **Commit:** Included in Task 2 commit (b489076)

All deviations were standard configuration issues expected when setting up a new TypeScript monorepo. No architectural decisions required.

## Verification Results

All plan verification criteria passed:

1. ✓ `pnpm install` succeeds at root with no errors
2. ✓ `pnpm build` succeeds at root, Turborepo runs @metafore/ui build
3. ✓ `packages/ui/dist/` contains index.js (CJS), index.mjs (ESM), index.d.ts (types)
4. ✓ `tsconfig.base.json` has `"strict": true`
5. ✓ `turbo.json` has proper `dependsOn: ["^build"]` and `outputs` configuration
6. ✓ React not bundled in dist/ (file size 1007 bytes < 10KB threshold)

**Bonus:** Turborepo caching works correctly (second build showed "FULL TURBO" cache hit, completing in 35ms vs 581ms initial build).

## Success Criteria Met

- [x] Root monorepo scaffold is complete with pnpm workspaces, Turborepo, and shared TypeScript config
- [x] @metafore/ui package builds successfully with tsup, producing CJS + ESM + type declarations
- [x] Button component is exported and typed with proper React.ButtonHTMLAttributes extension
- [x] All root commands (`pnpm build`, `pnpm dev`) work via Turborepo
- [x] Lockfile generated and committed
- [x] Build pipeline validated with working cache

## What's Next

**Phase 1, Plan 2:** Next.js demo app + dev tooling + GitHub remote

The foundation is ready. Next plan will:
- Create apps/demo Next.js app with Tailwind v4
- Import and display the Button component from @metafore/ui
- Add dev tooling (ESLint, Prettier, Husky, lint-staged, commitlint)
- Initialize GitHub repository and push to remote

## Self-Check: PASSED

All claimed outputs verified:

**Files exist:**
- ✓ package.json
- ✓ pnpm-workspace.yaml
- ✓ turbo.json
- ✓ tsconfig.base.json
- ✓ .nvmrc
- ✓ .gitignore
- ✓ pnpm-lock.yaml
- ✓ packages/ui/package.json
- ✓ packages/ui/tsconfig.json
- ✓ packages/ui/tsup.config.ts
- ✓ packages/ui/src/index.ts
- ✓ packages/ui/src/Button/Button.tsx
- ✓ packages/ui/src/Button/index.ts
- ✓ packages/ui/dist/index.js
- ✓ packages/ui/dist/index.mjs
- ✓ packages/ui/dist/index.d.ts

**Commits exist:**
- ✓ e086652: "feat(01-foundation-setup): create root monorepo structure"
- ✓ b489076: "feat(01-foundation-setup): create @metafore/ui package with Button component"

**Build verification:**
- ✓ pnpm install completes successfully
- ✓ pnpm build completes successfully
- ✓ Turborepo caching active (confirmed "FULL TURBO" message)
- ✓ Button component properly typed and exported
