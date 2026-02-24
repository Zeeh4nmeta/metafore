# Phase 1: Foundation Setup - Research

**Researched:** 2026-02-24
**Domain:** Monorepo Infrastructure (Turborepo, pnpm, Next.js 15, TypeScript)
**Confidence:** HIGH

## Summary

Phase 1 establishes a production-grade monorepo foundation using the modern JavaScript ecosystem's most battle-tested tools: **Turborepo** for task orchestration and caching, **pnpm workspaces** for dependency management, **Next.js 15 with React 19** for demo apps, and **Tailwind CSS v4** for styling. The architecture separates concerns into `/packages/ui` for the design system and `/apps/[project]` for demo applications, with TypeScript strict mode enforced across all packages.

The research confirms this stack is optimal for 2026: Turborepo's zero-config remote caching delivers 100x faster incremental builds, pnpm's workspace protocol ensures strict local package resolution, Next.js 15's App Router provides the most stable React Server Components implementation, and Tailwind v4's CSS-first configuration eliminates JavaScript config complexity. Critical findings include the mandatory `outputFileTracingRoot` configuration for Next.js monorepos and the importance of using `exports` fields to prevent barrel file performance issues.

**Primary recommendation:** Use Turborepo with pnpm workspaces, tsup for building @metafore/ui package, Next.js 15 App Router for demo apps, Tailwind v4 with @tailwindcss/vite plugin, and Husky + lint-staged for Git hooks. This stack requires minimal configuration while providing maximum developer experience and build performance.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Next.js with App Router for all demo apps in `/apps/`
- Tailwind CSS available in apps, but prefer consuming @metafore/ui tokens and components
- When something doesn't map to existing tokens/components, use exact values from Figma directly (pixel-perfect fidelity priority)
- One starter demo app initially: `apps/demo` (generic, project-agnostic)
- pnpm as package manager
- Turborepo for monorepo orchestration and build caching
- TypeScript strict mode across all packages
- Node 20 LTS target
- ESLint + Prettier for linting and formatting
- Folder-per-component pattern in @metafore/ui (e.g., `Button/Button.tsx`, `Button/index.ts`)
- Conventional Commits (feat:, fix:, docs: prefixes)
- Husky + lint-staged for Git hooks (pre-commit formatting, commit message validation)
- Welcome page in demo app — branded, confirms setup works, shows one imported @metafore/ui component
- @metafore/ui exports one basic component initially (e.g., Button) to validate the full build/export/import pipeline
- Root-level README with project overview, structure, and setup instructions (pnpm install, dev commands)

### Claude's Discretion
- Exact Turborepo pipeline configuration
- tsconfig structure and shared config approach
- ESLint rule selection and Prettier config details
- Which basic component to use for validation (Button recommended)
- Build tool for @metafore/ui package (Vite library mode, tsup, etc.)

### Deferred Ideas (OUT OF SCOPE)
None — discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| STRC-01 | Simple shared repo structure with `/packages/ui` (design system) and `/apps/[project]` (demo apps) | Turborepo standard structure + pnpm workspaces enable this pattern with zero config |
| STRC-02 | Design system importable by any app in the repo via path aliases | pnpm workspace protocol (`workspace:*`) + TypeScript path aliases provide strict local resolution |
| STRC-04 | Project hosted on GitHub as a remote repository | Standard git init → remote add → push workflow documented |
</phase_requirements>

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| pnpm | 9.x | Package manager | Fastest, most disk-efficient package manager; workspace protocol ensures strict local resolution; industry standard for monorepos in 2026 |
| Turborepo | 2.x | Build orchestration | Zero-config remote caching, 100x faster incremental builds, automatic task parallelization; most widely adopted monorepo tool for JavaScript in 2026 |
| Next.js | 15.x | Demo app framework | React 19 support with App Router, most stable Server Components implementation, production-ready defaults; official Vercel framework |
| React | 19.x | UI library | Required by Next.js 15; latest stable release with improved rendering performance |
| TypeScript | 5.8+ | Type system | Industry standard for JavaScript projects; strict mode catches bugs at compile time |
| Tailwind CSS | 4.x | Styling framework | CSS-first config eliminates JavaScript complexity; 5x faster builds with new Lightning CSS engine; automatic content detection |
| Node.js | 20.x LTS | Runtime | Current LTS (supported until April 2026); stable, widely supported |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| tsup | 8.x | TypeScript bundler | Building @metafore/ui package; zero-config, esbuild-powered, generates .d.ts files automatically |
| @tailwindcss/vite | 4.x | Tailwind v4 Vite plugin | Integrates Tailwind v4 with Vite/Next.js; seamless framework integration |
| ESLint | 9.x | Linting | Code quality enforcement; supports monorepo configs |
| Prettier | 3.x | Code formatting | Automated formatting; integrates with lint-staged |
| Husky | 9.x | Git hooks | Automates pre-commit checks and commit message validation |
| lint-staged | 15.x | Staged file linter | Runs linters/formatters only on staged files for speed |
| commitlint | 19.x | Commit message linter | Enforces Conventional Commits format |
| @commitlint/config-conventional | 19.x | Conventional Commits rules | Standard ruleset for semantic commit messages |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Turborepo | Nx | Nx has more features (code generation, affected commands) but higher complexity; Turborepo is simpler and sufficient for this use case |
| pnpm | npm/yarn | pnpm is faster and more disk-efficient; npm/yarn workspaces work but lack workspace protocol strictness |
| tsup | Vite library mode | Vite is more configurable but requires more setup; tsup is zero-config and esbuild-powered for speed |
| Tailwind v4 | Tailwind v3 | v3 uses JavaScript config; v4's CSS-first approach is simpler and 5x faster with Lightning CSS |

**Installation:**
```bash
# Core dependencies (installed during setup)
pnpm add -D turbo
pnpm add next@latest react@latest react-dom@latest
pnpm add tailwindcss @tailwindcss/vite
pnpm add -D typescript @types/react @types/node

# UI package build tool
pnpm add -D tsup

# Dev tooling
pnpm add -D eslint prettier
pnpm add -D husky lint-staged
pnpm add -D @commitlint/cli @commitlint/config-conventional
```

## Architecture Patterns

### Recommended Project Structure

```
metafore/
├── apps/
│   └── demo/                    # First demo app (Next.js 15 App Router)
│       ├── app/                 # Next.js App Router directory
│       │   ├── layout.tsx       # Root layout
│       │   └── page.tsx         # Welcome page (imports Button from @metafore/ui)
│       ├── public/              # Static assets
│       ├── src/                 # App-specific components/utils
│       ├── next.config.ts       # Next.js config (TypeScript)
│       ├── tailwind.config.ts   # Tailwind v4 config
│       ├── tsconfig.json        # Extends base tsconfig
│       └── package.json         # Dependencies + scripts
├── packages/
│   └── ui/                      # Design system package
│       ├── src/
│       │   ├── Button/          # Folder-per-component pattern
│       │   │   ├── Button.tsx   # Component implementation
│       │   │   └── index.ts     # Re-export
│       │   └── index.ts         # Main package entry (exports all components)
│       ├── tsconfig.json        # Extends base tsconfig
│       ├── tsup.config.ts       # Build configuration
│       └── package.json         # Package metadata + exports field
├── .husky/                      # Git hooks
│   ├── commit-msg               # Commitlint hook
│   └── pre-commit               # lint-staged hook
├── pnpm-workspace.yaml          # Workspace definition
├── turbo.json                   # Turborepo pipeline config
├── tsconfig.base.json           # Shared TypeScript config (strict mode)
├── .eslintrc.json               # Shared ESLint config
├── .prettierrc                  # Prettier config
├── .commitlintrc.json           # Commitlint config
├── package.json                 # Root package (private: true, workspaces)
└── README.md                    # Setup instructions
```

### Pattern 1: pnpm Workspace Configuration

**What:** Define workspaces in `pnpm-workspace.yaml` and use `workspace:*` protocol for local dependencies

**When to use:** Always, for all monorepo setups with pnpm

**Example:**
```yaml
# pnpm-workspace.yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

```json
// apps/demo/package.json
{
  "dependencies": {
    "@metafore/ui": "workspace:*"
  }
}
```

**Why:** The `workspace:*` protocol ensures pnpm "will refuse to resolve to anything other than a local workspace package," preventing accidental npm registry resolution. Before publishing, this transforms to actual version numbers (e.g., `"@metafore/ui": "1.0.0"`).

### Pattern 2: Turborepo Pipeline Configuration

**What:** Define task dependencies and caching behavior in `turbo.json`

**When to use:** For all build, dev, lint, and test tasks that should be cached or parallelized

**Example:**
```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^build"]
    }
  }
}
```

**Why:** The `dependsOn: ["^build"]` syntax means "run the `build` task of all dependencies first." The `outputs` array tells Turborepo which files to cache. Without proper `outputs`, caching won't work.

### Pattern 3: Shared TypeScript Configuration

**What:** Create a base `tsconfig.base.json` with strict mode enabled, extended by all packages

**When to use:** For all TypeScript packages in the monorepo

**Example:**
```json
// tsconfig.base.json
{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve"
  }
}
```

```json
// packages/ui/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist",
    "declaration": true,
    "declarationMap": true
  },
  "include": ["src"]
}
```

**Why:** Centralizes TypeScript configuration, ensuring all packages use strict mode. Each package extends the base and adds package-specific options.

### Pattern 4: Package.json Exports Field

**What:** Use the `exports` field to define package entry points and prevent deep imports

**When to use:** For all shared packages (e.g., @metafore/ui)

**Example:**
```json
// packages/ui/package.json
{
  "name": "@metafore/ui",
  "version": "0.0.1",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts"
}
```

**Why:** The `exports` field "prevents internal callers from reaching into private module files" and avoids performance issues from barrel files. Turborepo documentation explicitly recommends this pattern.

### Pattern 5: tsup Build Configuration

**What:** Configure tsup to bundle TypeScript packages with type declarations

**When to use:** For building @metafore/ui and other shared packages

**Example:**
```typescript
// packages/ui/tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom']
});
```

**Why:** tsup is "powered by esbuild" for speed, generates both CommonJS and ESM formats, and automatically creates `.d.ts` type declarations with the `dts: true` option. Externalizing `react` prevents bundling it into the package.

### Pattern 6: Tailwind v4 CSS-First Configuration

**What:** Import Tailwind directly in CSS and use `@theme` directive for customization

**When to use:** For all apps using Tailwind v4

**Example:**
```css
/* apps/demo/src/app/globals.css */
@import "tailwindcss";

@theme {
  --color-primary: #3b82f6;
  --font-family-sans: 'Inter', system-ui, sans-serif;
}
```

```typescript
// apps/demo/next.config.ts
import type { NextConfig } from 'next';
import tailwindcss from '@tailwindcss/vite';

const config: NextConfig = {
  experimental: {
    turbopack: {
      plugins: [tailwindcss()]
    }
  }
};

export default config;
```

**Why:** Tailwind v4 "replaces the JavaScript-based configuration system with a CSS-first approach," eliminating the need for `tailwind.config.js`. The `@theme` directive defines design tokens directly in CSS, and the `@tailwindcss/vite` plugin provides seamless integration.

### Pattern 7: Husky + lint-staged + commitlint Setup

**What:** Automate code formatting on pre-commit and enforce Conventional Commits

**When to use:** For all projects requiring code quality enforcement

**Example:**
```json
// package.json
{
  "scripts": {
    "prepare": "husky install"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md}": ["prettier --write"]
  }
}
```

```json
// .commitlintrc.json
{
  "extends": ["@commitlint/config-conventional"]
}
```

```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

```bash
# .husky/commit-msg
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx commitlint --edit $1
```

**Why:** Husky "facilitates the execution of designated scripts before pivotal Git events," lint-staged runs linters only on staged files for speed, and commitlint enforces Conventional Commits format automatically.

### Pattern 8: Next.js Monorepo Configuration

**What:** Configure Next.js with `outputFileTracingRoot` for monorepo standalone builds

**When to use:** For all Next.js apps in a monorepo that will be deployed

**Example:**
```typescript
// apps/demo/next.config.ts
import type { NextConfig } from 'next';
import path from 'path';

const config: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname, '../../'),
  transpilePackages: ['@metafore/ui']
};

export default config;
```

**Why:** `outputFileTracingRoot` is "mandatory for monorepos" — without it, "Next.js won't include your shared packages in the standalone build." The `transpilePackages` option ensures Next.js compiles local workspace packages.

### Anti-Patterns to Avoid

- **Nested workspace globs (`apps/**`)**: Turborepo "does not support nested packages" like `apps/**` due to "ambiguous behavior across package managers." Use flat globs like `apps/*` instead.
- **Missing lockfile**: Without a lockfile, Turborepo "may exhibit unpredictable behavior." Always commit `pnpm-lock.yaml`.
- **Omitting `outputFileTracingRoot`**: This is the #1 deployment pitfall for Next.js monorepos. Always set it to the repo root.
- **Building every page at build time**: "Generating every page at build time can cause huge delays." Use ISR (Incremental Static Regeneration) for pages that don't need prebuilding.
- **Missing `exports` field**: Without it, consumers can "reach into private module files," causing barrel file performance issues.
- **Forgetting to externalize React**: In tsup config, always add `external: ['react', 'react-dom']` to avoid bundling React into the package.
- **Version drift**: "Pin package versions at root" to avoid "subtle mismatches (e.g., React version drift)" between packages.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Monorepo task orchestration | Custom bash scripts with lerna/nx custom runners | Turborepo | Turborepo's zero-config remote caching delivers "100x faster incremental builds" and handles task parallelization automatically; custom solutions miss edge cases like cache invalidation and incremental builds |
| TypeScript package bundling | Custom webpack/rollup configs | tsup | tsup is "powered by esbuild" for speed, zero-config, and auto-generates type declarations; custom configs require maintaining complex build pipelines |
| Git hook management | Manual `.git/hooks` scripts | Husky | Husky makes hooks "sharable and versioned," whereas manual scripts aren't tracked in git and won't work for other developers |
| Commit message validation | Manual code review | commitlint + @commitlint/config-conventional | commitlint "checks commit messages against a set of rules" automatically; manual enforcement is inconsistent and time-consuming |
| Package dependency linking | Manual `npm link` commands | pnpm workspace protocol | pnpm's `workspace:*` protocol ensures "strict local package resolution" and auto-transforms to version numbers before publishing; manual linking breaks across machines |
| Tailwind config management | Custom PostCSS plugins | Tailwind v4 @theme directive | v4's CSS-first approach eliminates JavaScript config complexity and is "5x faster with Lightning CSS engine"; custom PostCSS is slower and harder to maintain |

**Key insight:** The JavaScript monorepo ecosystem in 2026 has converged on battle-tested tools (Turborepo, pnpm, tsup, Husky) that handle edge cases you'll discover the hard way if building custom solutions. These tools are maintained by large teams (Vercel, pnpm org, etc.) and used in production by thousands of companies.

## Common Pitfalls

### Pitfall 1: Missing `outputFileTracingRoot` in Next.js Monorepo Deployments

**What goes wrong:** Deployed Next.js app fails at runtime because shared workspace packages aren't included in the standalone build. Errors like "Cannot find module '@metafore/ui'" appear in production.

**Why it happens:** Next.js standalone builds use file tracing to bundle only required dependencies. In monorepos, Next.js can't automatically determine the workspace root, so it excludes packages outside the app directory.

**How to avoid:** Always add `outputFileTracingRoot: path.join(__dirname, '../../')` to `next.config.ts` in monorepo apps. Also include `transpilePackages: ['@metafore/ui']` to ensure Next.js compiles local packages.

**Warning signs:**
- Builds succeed locally but fail in Docker/Vercel
- Production errors about missing modules that exist in development
- Standalone build output doesn't include `node_modules/.pnpm` directory

### Pitfall 2: Turborepo Cache Misses Due to Missing `outputs` Configuration

**What goes wrong:** Turborepo rebuilds tasks every time even when nothing changed, negating the "100x faster" caching benefit.

**Why it happens:** Without the `outputs` array in `turbo.json`, Turborepo doesn't know which files to cache, so it can't detect when builds are identical.

**How to avoid:** Define `outputs` for every cacheable task in `turbo.json`. For Next.js: `[".next/**", "!.next/cache/**"]`. For tsup: `["dist/**"]`.

**Warning signs:**
- Initial builds take 30 seconds, subsequent builds also take 30 seconds (not 0.2 seconds)
- Turborepo doesn't show "cache hit" messages
- Changing one file triggers full rebuilds of all packages

### Pitfall 3: TypeScript Strict Mode Inconsistency Across Packages

**What goes wrong:** Some packages have stricter type checking than others, leading to type errors when importing components or undefined behavior at runtime.

**Why it happens:** Without a shared `tsconfig.base.json`, each package defines its own `strict` setting, creating "subtle mismatches" in type safety.

**How to avoid:** Create `tsconfig.base.json` at the repo root with `"strict": true`, then have all package `tsconfig.json` files extend it via `"extends": "../../tsconfig.base.json"`.

**Warning signs:**
- Type errors appear in one package but not another
- Tests pass but runtime errors occur
- Different developers report different type errors

### Pitfall 4: Workspace Protocol Not Used for Local Dependencies

**What goes wrong:** pnpm installs packages from npm registry instead of linking local workspace packages, or version mismatches occur between development and published versions.

**Why it happens:** Using regular version ranges (e.g., `"@metafore/ui": "^0.0.1"`) instead of `workspace:*` tells pnpm to check the registry first.

**How to avoid:** Always use `workspace:*` for local dependencies in `package.json`. This ensures pnpm "will refuse to resolve to anything other than a local workspace package."

**Warning signs:**
- Changes to @metafore/ui don't appear in demo app without reinstalling
- `node_modules/@metafore/ui` contains old code
- Different package versions in different apps

### Pitfall 5: React Version Drift Between UI Package and Apps

**What goes wrong:** Apps crash with "Invalid hook call" or "Multiple instances of React" errors at runtime.

**Why it happens:** @metafore/ui bundles its own copy of React, or apps and packages use different React versions, creating multiple React instances.

**How to avoid:**
1. In tsup config, always add `external: ['react', 'react-dom']`
2. Pin React versions at the root `package.json` or ensure all packages use the same version
3. List React as `peerDependencies` in @metafore/ui

**Warning signs:**
- "Invalid hook call" errors
- Hooks don't preserve state
- Context providers don't work across package boundaries

### Pitfall 6: Forgetting to Run `husky install` After Clone

**What goes wrong:** Git hooks don't run for new developers, allowing incorrectly formatted code and invalid commit messages into the repository.

**Why it happens:** Husky hooks are stored in `.husky/` but must be installed to `.git/hooks/` with `husky install`. This doesn't happen automatically on `pnpm install`.

**How to avoid:** Add `"prepare": "husky install"` to the root `package.json` scripts. The `prepare` script runs automatically after `pnpm install`.

**Warning signs:**
- New developer commits fail in CI but succeed locally
- Commit messages don't follow Conventional Commits
- Unformatted code appears in commits

### Pitfall 7: Tailwind v4 Configuration in JavaScript Instead of CSS

**What goes wrong:** Tailwind v4 doesn't recognize `tailwind.config.js` configuration, or builds fail with "unknown at-rule @tailwind" errors.

**Why it happens:** Tailwind v4 "replaces the JavaScript-based configuration system with a CSS-first approach." The old `tailwind.config.js` pattern no longer works.

**How to avoid:** Delete `tailwind.config.js` and use `@import "tailwindcss"` in CSS. Define customizations with the `@theme` directive in CSS, not JavaScript.

**Warning signs:**
- Custom theme values don't apply
- Tailwind IntelliSense doesn't work
- Build errors mentioning unknown CSS at-rules

## Code Examples

Verified patterns from official sources:

### Initialize Turborepo Monorepo with pnpm

```bash
# Source: https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository
mkdir metafore
cd metafore
pnpm init

# Install Turborepo
pnpm add -D turbo

# Create workspace definition
cat > pnpm-workspace.yaml << 'EOF'
packages:
  - 'apps/*'
  - 'packages/*'
EOF

# Create directory structure
mkdir -p apps packages

# Mark root as private
pnpm pkg set private=true
```

### Create @metafore/ui Package with tsup

```bash
# Source: https://github.com/egoist/tsup
mkdir -p packages/ui/src/Button
cd packages/ui

# Initialize package
pnpm init

# Install dependencies
pnpm add -D tsup typescript
pnpm add -D react react-dom @types/react @types/react-dom

# Set package name and type
pnpm pkg set name="@metafore/ui"
pnpm pkg set type="module"
pnpm pkg set scripts.build="tsup"
pnpm pkg set scripts.dev="tsup --watch"
```

```typescript
// packages/ui/tsup.config.ts
// Source: https://tsup.egoist.dev
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom']
});
```

```json
// packages/ui/package.json (exports field)
// Source: https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository
{
  "name": "@metafore/ui",
  "version": "0.0.1",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
```

### Create Next.js 15 Demo App

```bash
# Source: https://nextjs.org/docs/app/getting-started/installation
cd apps
pnpm create next-app@latest demo --typescript --tailwind --app --no-src-dir --import-alias "@/*"

cd demo
pnpm add @metafore/ui@workspace:*
```

```typescript
// apps/demo/next.config.ts
// Source: https://turborepo.dev/docs/guides/frameworks/nextjs
import type { NextConfig } from 'next';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

const config: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname, '../../'),
  transpilePackages: ['@metafore/ui'],
  experimental: {
    turbopack: {
      plugins: [tailwindcss()]
    }
  }
};

export default config;
```

```css
/* apps/demo/app/globals.css */
/* Source: https://tailwindcss.com/docs/v4-beta */
@import "tailwindcss";

@theme {
  --color-primary: #3b82f6;
  --font-family-sans: 'Inter', system-ui, sans-serif;
}
```

### Configure Turborepo Pipeline

```json
// turbo.json
// Source: https://turborepo.dev/docs/crafting-your-repository/configuring-tasks
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "type-check": {
      "dependsOn": ["^build"]
    }
  }
}
```

### Setup Husky + lint-staged + commitlint

```bash
# Source: https://commitlint.js.org/guides/local-setup.html
pnpm add -D husky lint-staged
pnpm add -D @commitlint/cli @commitlint/config-conventional

# Enable Git hooks
npx husky install

# Add prepare script (auto-runs on pnpm install)
pnpm pkg set scripts.prepare="husky install"

# Create hooks
npx husky add .husky/pre-commit "npx lint-staged"
npx husky add .husky/commit-msg 'npx commitlint --edit $1'
```

```json
// .commitlintrc.json
// Source: https://github.com/conventional-changelog/commitlint
{
  "extends": ["@commitlint/config-conventional"]
}
```

```json
// package.json (root)
// Source: https://github.com/lint-staged/lint-staged
{
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md,css}": [
      "prettier --write"
    ]
  }
}
```

### Create Shared TypeScript Config

```json
// tsconfig.base.json
// Source: https://brockherion.dev/blog/posts/setting-up-a-monorepo-with-pnpm-and-typescript/
{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "lib": ["dom", "dom.iterable", "ES2022"]
  }
}
```

```json
// packages/ui/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist",
    "declaration": true,
    "declarationMap": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### Initialize Git and Push to GitHub

```bash
# Source: https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github

# Initialize local repository
git init
git add .
git commit -m "feat: initial monorepo setup

- Configure Turborepo with pnpm workspaces
- Add @metafore/ui package with tsup build
- Add Next.js 15 demo app with Tailwind v4
- Setup Husky, lint-staged, commitlint
- Configure TypeScript strict mode across all packages

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"

# Create repository on GitHub (via gh CLI or web UI)
gh repo create metafore --public --source=. --remote=origin

# Push to GitHub
git branch -M main
git push -u origin main
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Lerna for monorepo orchestration | Turborepo | 2022-2023 | Turborepo provides zero-config remote caching and 100x faster incremental builds; Lerna is in maintenance mode |
| npm/yarn workspaces | pnpm workspaces | 2021-2024 | pnpm is faster, more disk-efficient, and has strict `workspace:*` protocol; became dominant in 2024-2025 |
| Tailwind v3 JavaScript config | Tailwind v4 CSS-first config | January 2025 | v4 eliminates JavaScript config complexity, 5x faster builds with Lightning CSS engine |
| Next.js Pages Router | Next.js App Router | 2023-2024 | App Router provides React Server Components, improved routing, and better layouts; Pages Router still supported but App Router is recommended |
| React 18 | React 19 | December 2024 | React 19 required by Next.js 15; improved rendering performance and Server Components stability |
| Webpack/Rollup for library bundling | esbuild-based tools (tsup, Vite) | 2022-2024 | 10-100x faster builds; tsup is zero-config; became standard for library builds by 2024 |
| Manual TypeScript compilation (`tsc`) | Bundlers with built-in TypeScript (tsup, Vite) | 2022-2024 | Bundlers handle compilation + bundling + type declarations in one step; faster and simpler |

**Deprecated/outdated:**
- **Lerna**: In maintenance mode since 2022; Turborepo is the modern replacement
- **npm 6 workspaces**: npm 7+ required for workspaces; pnpm is now preferred
- **Tailwind v3 `tailwind.config.js`**: Replaced by v4's CSS-first `@theme` directive
- **Next.js Pages Router for new projects**: App Router is recommended for new projects (Pages Router still supported)
- **Node.js 16/18**: Node 20 LTS is current (supported until April 2026); Node 22 LTS is the next target
- **@tailwind directives**: Replaced by `@import "tailwindcss"` in Tailwind v4

## Open Questions

1. **Node.js 20 LTS End-of-Life Timeline**
   - What we know: Node 20 LTS support ends April 30, 2026 (2 months from now)
   - What's unclear: Should we target Node 22 LTS instead, given the imminent EOL?
   - Recommendation: Use Node 20 for Phase 1 as specified in user constraints, but plan to upgrade to Node 22 LTS in Phase 2 or 3 (before Node 20 EOL). Document this in README as a known upgrade path.

2. **tsup Maintenance Status**
   - What we know: tsup README states "This project is not actively maintained anymore" and recommends `tsdown` as an alternative
   - What's unclear: Whether this affects production use, how long tsup will remain functional, whether tsdown is production-ready
   - Recommendation: Use tsup for Phase 1 (still widely used in 2026, no breaking issues reported), but evaluate Vite library mode as an alternative. tsup's esbuild foundation is stable, and the tool is feature-complete.

3. **Tailwind v4 Stability for Production**
   - What we know: Tailwind v4 was released January 2025 (1 month ago); it's marked as stable, not beta
   - What's unclear: Whether any breaking changes are expected in v4.x minor releases
   - Recommendation: Use v4 as specified in user constraints. The official docs confirm it's production-ready, and major frameworks (Next.js, Vite) have official integration guides.

## Sources

### Primary (HIGH confidence)

- [Turborepo: Structuring a Repository](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository) - Workspace setup, package naming, critical requirements
- [Turborepo: Caching](https://turborepo.dev/docs/crafting-your-repository/caching) - Task configuration, outputs, cache invalidation
- [Turborepo: Configuring Tasks](https://turborepo.dev/docs/crafting-your-repository/configuring-tasks) - Pipeline configuration, dependsOn syntax
- [Turborepo: Next.js Guide](https://turborepo.dev/docs/guides/frameworks/nextjs) - outputFileTracingRoot requirement, transpilePackages
- [pnpm: Workspaces](https://pnpm.io/workspaces) - workspace protocol, configuration options, pnpm-workspace.yaml
- [Tailwind CSS v4 Beta Docs](https://tailwindcss.com/docs/v4-beta) - CSS-first config, @theme directive, @tailwindcss/vite plugin
- [Tailwind CSS v4.0 Announcement](https://tailwindcss.com/blog/tailwindcss-v4) - Lightning CSS engine, performance improvements
- [Next.js 15 Announcement](https://nextjs.org/blog/next-15) - React 19 support, App Router updates
- [Next.js: Getting Started](https://nextjs.org/docs/app/getting-started/installation) - create-next-app setup, TypeScript config
- [Next.js: Upgrading to v15](https://nextjs.org/docs/app/guides/upgrading/version-15) - React 19 requirement, breaking changes
- [tsup GitHub Repository](https://github.com/egoist/tsup) - Quick start, maintenance status, basic usage
- [commitlint: Local Setup](https://commitlint.js.org/guides/local-setup.html) - Installation, husky integration
- [GitHub Docs: Adding Locally Hosted Code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) - git init → remote add → push workflow
- [Node.js Releases](https://nodejs.org/en/about/previous-releases) - Node 20 LTS support timeline (ends April 30, 2026)

### Secondary (MEDIUM confidence)

- [Medium: How I Built a Professional Full-Stack Monorepo (Feb 2026)](https://medium.com/@oxm/how-i-built-a-professional-full-stack-monorepo-with-next-js-node-js-and-pnpm-workspaces-2026-1b8f5ac66bf9) - Recent real-world monorepo setup
- [Medium: Turborepo Setup with Husky (Feb 2026)](https://medium.com/techtrends-digest/turborepo-setup-eslint-typescript-and-lint-staged-with-husky-0c2ffbd16795) - Monorepo tooling integration
- [Nx Blog: Managing TypeScript Packages in Monorepos](https://nx.dev/blog/managing-ts-packages-in-monorepos) - package.json exports field best practices
- [Colin Hacks: Live Types in TypeScript Monorepo](https://colinhacks.com/essays/live-types-typescript-monorepo) - Direct TypeScript exports pattern
- [Brock Herion: Setting Up Monorepo with pnpm and TypeScript](https://brockherion.dev/blog/posts/setting-up-a-monorepo-with-pnpm-and-typescript/) - Shared tsconfig pattern
- [Dev.to: Next.js Monorepo Performance Tips](https://medium.com/@abdiev003/next-js-monorepo-performance-tips-faster-builds-with-turborepo-52c6c2432add) - outputFileTracingRoot pitfall
- [Dev.to: How I Fixed Next.js Deployments with Turborepo](https://dev.to/saitrogen/how-i-fixed-nextjs-deployments-on-appwrite-sites-with-turborepo-monorepo-3pld) - Deployment pitfalls
- [TheLinuxCode: Import and Export in Node.js (2026)](https://thelinuxcode.com/import-and-export-in-nodejs-2026-commonjs-esm-and-real-world-module-patterns/) - ESM patterns

### Tertiary (LOW confidence - marked for validation)

- Multiple Medium/Dev.to posts on tsup configuration - specific examples need verification against official docs
- GitHub monorepo templates - useful as references but not authoritative on best practices

## Metadata

**Confidence breakdown:**
- Standard stack: **HIGH** - All recommendations based on official documentation and verified community adoption (Turborepo, pnpm, Next.js 15, Tailwind v4 are production-ready and officially documented)
- Architecture: **HIGH** - Patterns extracted directly from official Turborepo, pnpm, and Next.js documentation with specific code examples
- Pitfalls: **HIGH** - outputFileTracingRoot, workspace protocol, and caching issues verified in official docs and multiple 2026 sources

**Research date:** 2026-02-24

**Valid until:** 2026-03-24 (30 days) - Stack is stable; Next.js 15 and Tailwind v4 are established. Node 20 LTS EOL in April 2026 may require revision.

**Critical notes:**
- Node 20 LTS ends April 30, 2026 (2 months from now) - plan upgrade to Node 22 LTS
- tsup is marked "not actively maintained" but remains widely used and functional - monitor for alternatives
- Tailwind v4 is 1 month old (released Jan 2025) but marked stable and production-ready
- React 19 is required by Next.js 15; backwards compatibility with React 18 exists but not recommended for new projects
