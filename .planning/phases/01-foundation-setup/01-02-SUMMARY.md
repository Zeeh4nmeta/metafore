---
phase: 01-foundation-setup
plan: 02
subsystem: foundation
tags: [demo-app, dev-tooling, documentation, ci-cd]
dependency_graph:
  requires: [STRC-01]
  provides: [STRC-02, STRC-04]
  affects: [demo-app, root-config]
tech_stack:
  added: [Next.js 15, Tailwind v4, ESLint 10, Prettier, Husky 9, commitlint, lint-staged]
  patterns:
    [App Router, CSS-first Tailwind, workspace dependencies, Conventional Commits, git hooks]
key_files:
  created:
    - apps/demo/package.json
    - apps/demo/next.config.ts
    - apps/demo/tsconfig.json
    - apps/demo/app/layout.tsx
    - apps/demo/app/page.tsx
    - apps/demo/app/globals.css
    - apps/demo/postcss.config.mjs
    - eslint.config.mjs
    - .prettierrc
    - .commitlintrc.json
    - .husky/pre-commit
    - .husky/commit-msg
    - README.md
  modified:
    - package.json
    - pnpm-lock.yaml
decisions:
  - Used Next.js 15 App Router with Turbopack dev mode
  - Configured Tailwind v4 CSS-first with PostCSS plugin
  - Chose ESLint 10 flat config format over legacy config
  - Implemented Husky 9 patterns (init command, prepare script)
  - Disabled no-undef ESLint rule for TypeScript projects (TypeScript handles type checking)
metrics:
  duration: 314s
  completed: 2026-02-24T12:57:46Z
---

# Phase 1 Plan 2: Next.js Demo App and Dev Tooling Summary

**One-liner:** Next.js 15 demo app importing @metafore/ui Button with Tailwind v4, plus ESLint/Prettier/Husky dev tooling and comprehensive README

## Objective

Create the Next.js demo app that imports @metafore/ui, set up dev tooling (ESLint, Prettier, Husky, commitlint), write README, and initialize GitHub remote.

**Purpose:** Complete the developer experience loop — the demo app proves the package import pipeline works end-to-end, dev tooling enforces quality standards, and documentation enables collaboration.

## Execution Summary

**Status:** ✅ Complete

### Tasks Completed

| Task | Description                                                             | Commit  | Status      |
| ---- | ----------------------------------------------------------------------- | ------- | ----------- |
| 1    | Create Next.js demo app with welcome page importing @metafore/ui Button | f03b5dd | ✅ Complete |
| 2    | Setup dev tooling, README, and GitHub remote                            | 9f553d1 | ✅ Complete |

### Key Achievements

1. **Demo App Created**
   - Next.js 15 App Router with Turbopack dev mode
   - Welcome page at `/` importing and rendering Button from @metafore/ui
   - Tailwind v4 CSS-first configuration via PostCSS plugin
   - Monorepo-compatible Next.js config with transpilePackages and outputFileTracingRoot
   - Full build pipeline verified: turbo → tsup (ui) → next build (demo)

2. **Dev Tooling Configured**
   - ESLint 10 with TypeScript support and React JSX configuration
   - Prettier with consistent code style settings
   - Husky 9 git hooks (pre-commit and commit-msg)
   - lint-staged for automatic formatting on commit
   - commitlint enforcing Conventional Commits

3. **Documentation**
   - Comprehensive README with project structure, tech stack, and setup instructions
   - Clear getting started guide for future contributors

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Missing @eslint/js dependency**

- **Found during:** Task 2 build verification
- **Issue:** ESLint config imported @eslint/js but package was not installed, causing import error during Next.js build
- **Fix:** Added @eslint/js as dev dependency
- **Files modified:** package.json, pnpm-lock.yaml
- **Commit:** 5cd82c9

**2. [Rule 1 - Bug] ESLint no-undef error in React components**

- **Found during:** Task 2 build verification
- **Issue:** ESLint's no-undef rule flagged React as undefined in JSX files (React 19 uses automatic JSX runtime)
- **Fix:** Configured ESLint with JSX parser options, added React/JSX globals, disabled no-undef (TypeScript handles this)
- **Files modified:** eslint.config.mjs
- **Commit:** b17a3eb

**3. [Plan Adjustment] Manual Next.js app creation**

- **Found during:** Task 1 execution
- **Issue:** `pnpm create next-app` prompted for interactive input (linter choice), which blocked non-interactive execution
- **Fix:** Manually created Next.js app structure following plan specifications (Option B)
- **Files created:** All demo app files as specified in plan
- **Commit:** f03b5dd (included in main task commit)

### GitHub Remote

**Note:** GitHub CLI (`gh`) is not available in this environment. GitHub remote setup was not completed. Manual steps for repository creation:

```bash
# Create repository via GitHub web interface or gh CLI
gh repo create metafore --public --source=. --remote=origin --push

# Or manually:
git remote add origin https://github.com/[username]/metafore.git
git push -u origin main
```

## Verification Results

✅ **Build Success:** `pnpm build` succeeds for both @metafore/ui and demo app
✅ **Dev Server:** `pnpm dev` starts successfully on localhost:3000
✅ **Import Pipeline:** Demo app successfully imports and renders Button from @metafore/ui
✅ **Git Hooks:** Pre-commit runs lint-staged, commit-msg validates Conventional Commits
✅ **Turborepo Caching:** Cache hit observed on second build (@metafore/ui)

## Success Criteria Met

- [x] Demo app runs and shows welcome page with @metafore/ui Button (STRC-01 + STRC-02)
- [x] Full `pnpm build` from root cascades to all packages (STRC-01 success criteria #4)
- [x] Dev tooling enforces code quality on every commit
- [x] README provides clear setup instructions for future sessions
- [ ] Code is on GitHub (pending manual setup - gh CLI not available)

## Key Files and Integration Points

### Critical Links Verified

1. **Demo → UI Package Import**
   - `apps/demo/app/page.tsx` imports `{ Button } from '@metafore/ui'`
   - Verified working: Button components render with different variants and sizes

2. **Workspace Dependency**
   - `apps/demo/package.json` specifies `"@metafore/ui": "workspace:*"`
   - pnpm correctly resolves to local packages/ui

3. **Monorepo Build Config**
   - `apps/demo/next.config.ts` includes `transpilePackages: ['@metafore/ui']`
   - `outputFileTracingRoot` set for correct deployment builds

### Configuration Architecture

```
Root
├── eslint.config.mjs         → ESLint flat config for TypeScript + React
├── .prettierrc               → Code style rules
├── .commitlintrc.json        → Conventional Commits enforcement
├── .husky/
│   ├── pre-commit            → Runs lint-staged
│   └── commit-msg            → Validates commit messages
└── package.json              → lint-staged config, prepare script

Demo App
├── next.config.ts            → Monorepo transpilePackages config
├── tsconfig.json             → Extends base, adds Next.js plugin
├── postcss.config.mjs        → Tailwind v4 PostCSS integration
└── app/
    ├── layout.tsx            → Root layout with globals.css
    ├── page.tsx              → Welcome page with @metafore/ui imports
    └── globals.css           → Tailwind v4 CSS-first config
```

## Technical Decisions

1. **Tailwind v4 PostCSS Plugin:** Used `@tailwindcss/postcss` instead of `@tailwindcss/vite` for Next.js compatibility
2. **ESLint Flat Config:** Used ESLint 10's flat config format (eslint.config.mjs) instead of legacy .eslintrc
3. **no-undef Disabled:** Disabled ESLint's no-undef rule since TypeScript provides superior type checking
4. **Husky 9 Patterns:** Used `husky init` (not `husky install`) and `"prepare": "husky"` script per Husky 9 API

## Requirements Satisfied

- **STRC-01:** Turborepo monorepo with pnpm workspaces (from Phase 1 Plan 1)
- **STRC-02:** Demo app successfully imports and uses @metafore/ui components
- **STRC-04:** Git repository initialized with dev tooling (GitHub remote pending manual setup)

## Next Steps

1. Setup GitHub remote repository (requires gh CLI or manual creation)
2. Begin Phase 2: Token Infrastructure (design token system and Figma integration)
3. Consider adding Next.js ESLint plugin for enhanced Next.js-specific linting

## Self-Check: PASSED

**Verification:**
✅ All created files exist at specified paths
✅ All commits verified in git log (f03b5dd, 9f553d1, 5cd82c9, b17a3eb)
✅ Build output confirms successful compilation
✅ Workspace dependency resolution working correctly

**Artifacts:**

- apps/demo/app/page.tsx → Contains @metafore/ui import ✅
- apps/demo/next.config.ts → Contains transpilePackages ✅
- apps/demo/app/globals.css → Contains @import "tailwindcss" ✅
- .husky/pre-commit → Contains lint-staged ✅
- .husky/commit-msg → Contains commitlint ✅
- README.md → 95 lines, comprehensive setup guide ✅
