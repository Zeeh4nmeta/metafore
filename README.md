# Metafore Design System

A modern, accessible design system built with React 19, Tailwind v4, and TypeScript. From Figma to production-ready components in minutes.

## Project Structure

This is a monorepo managed with pnpm workspaces and Turborepo:

```
metafore/
├── apps/
│   └── demo/              # Next.js 15 demo application
├── packages/
│   └── ui/                # Core component library
├── .planning/             # Project planning and documentation
└── package.json           # Root workspace configuration
```

## Prerequisites

- Node.js 20 or higher
- pnpm 10 or higher

## Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Run development servers:**

   ```bash
   pnpm dev
   ```

   This starts:
   - Demo app at http://localhost:3000
   - UI package in watch mode

3. **Build all packages:**
   ```bash
   pnpm build
   ```

## Available Scripts

| Script            | Description                            |
| ----------------- | -------------------------------------- |
| `pnpm dev`        | Start all packages in development mode |
| `pnpm build`      | Build all packages                     |
| `pnpm lint`       | Run ESLint on all packages             |
| `pnpm type-check` | Run TypeScript type checking           |
| `pnpm clean`      | Clean all build artifacts              |

## Tech Stack

- **Framework:** React 19 with Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4 (CSS-first configuration)
- **Language:** TypeScript 5.8 (strict mode)
- **Build:** Turborepo for monorepo orchestration, tsup for package builds
- **Package Manager:** pnpm with workspace protocol
- **Code Quality:** ESLint 10, Prettier, Husky git hooks

## Development Workflow

This project uses **Conventional Commits** for commit messages. Git hooks enforce:

- **Pre-commit:** Code formatting and linting via lint-staged
- **Commit-msg:** Conventional Commit message validation

Example commit message:

```
feat(ui): add Button component with variants

- Add primary, secondary, and outline variants
- Support small, medium, and large sizes
- Include TypeScript types and JSDoc
```

## Packages

### @metafore/ui

Core component library built with React 19 and TypeScript. Components are exported as ES modules with full type definitions.

**Key features:**

- Tree-shakeable exports
- TypeScript-first API
- Accessible by default
- Tailwind-compatible styling

## License

MIT
