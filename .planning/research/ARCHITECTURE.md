# Architecture Patterns

**Domain:** Design System with Figma MCP Sync
**Researched:** 2026-02-23
**Confidence:** HIGH

## System Overview

Metafore implements a **token-driven, component-composable architecture** where design tokens flow unidirectionally from Figma through transformation pipelines into React components, then render in demo applications.

```
┌─────────────────────────────────────────────────────────────────┐
│                         FIGMA (Source)                          │
│  Variables (Color, Number, String, Boolean, Composite)          │
│  Components (Structure, Props, Variants)                        │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  │ Figma MCP Server
                  │ (Design metadata extraction)
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DESIGN TOKEN PIPELINE                        │
│  ┌────────────────┐    ┌─────────────┐    ┌────────────────┐  │
│  │ Figma Variables│ -> │Style Dict   │ -> │ CSS Variables  │  │
│  │    (JSON)      │    │(Transform)  │    │  (@theme)      │  │
│  └────────────────┘    └─────────────┘    └────────────────┘  │
│                                                                 │
│  Three-Layer Token Structure:                                  │
│  ├─ Primitives (base-color-blue-500, space-4)                 │
│  ├─ Semantic (color-action-primary, spacing-md)               │
│  └─ Component (button-bg, card-padding)                       │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  │ Tailwind v4 @theme
                  │ (CSS variables → utility classes)
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     PACKAGES/UI (Library)                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Component Hierarchy (Atomic Design Pattern)             │  │
│  │  ┌────────────────┐                                      │  │
│  │  │    Tokens      │ (Sub-atomic: CSS vars)              │  │
│  │  └────────┬───────┘                                      │  │
│  │           │                                               │  │
│  │  ┌────────▼───────┐                                      │  │
│  │  │     Atoms      │ (Button, Input, Icon, Text)         │  │
│  │  └────────┬───────┘                                      │  │
│  │           │                                               │  │
│  │  ┌────────▼───────┐                                      │  │
│  │  │   Molecules    │ (FormField, Card, NavItem)          │  │
│  │  └────────┬───────┘                                      │  │
│  │           │                                               │  │
│  │  ┌────────▼───────┐                                      │  │
│  │  │   Organisms    │ (Nav, Hero, Form, Gallery)          │  │
│  │  └────────────────┘                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Composition Patterns:                                          │
│  ├─ Compound Components (shared context, flexible API)         │
│  ├─ Slot-based composition (content injection points)          │
│  └─ "as" prop polymorphism (semantic HTML flexibility)         │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  │ NPM dependency / workspace link
                  │ (Turborepo builds @metafore/ui first)
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    APPS/[PROJECT] (Demos)                       │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Next.js App Router                                    │    │
│  │  ├─ app/page.tsx (renders organisms + molecules)      │    │
│  │  ├─ components/ (project-specific compositions)       │    │
│  │  └─ tailwind.config.ts (extends @metafore/ui tokens)  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                 │
│  Deploy Target: Vercel (zero-config Next.js hosting)           │
└─────────────────────────────────────────────────────────────────┘
```

**Data Flow Direction:** Figma → Token Pipeline → Tailwind Config → React Components → Demo Apps (strictly unidirectional, no reverse sync)

---

## Component Boundaries

### 1. Figma MCP Server (External Interface)
**Responsibility:** Bridge between Figma files and development environment
**Input:** Figma file IDs, authentication tokens
**Output:** Structured JSON with variables, component metadata, layout constraints
**Communicates With:** Design Token Pipeline (provides raw design data)

**Key Capabilities (2026):**
- Extracts Figma Variables (Color, Number, String, Boolean, Composite types)
- Provides component structure and variant information
- Exposes layout constraints and auto-layout properties
- Returns design token code syntax if configured in Figma
- Enables AI agents to identify token usage opportunities

**Confidence:** MEDIUM (official Figma MCP docs confirm capabilities, but detailed API specifications not publicly documented)

### 2. Design Token Pipeline (Transformation Layer)
**Responsibility:** Convert Figma variables into platform-specific CSS
**Input:** Figma variable JSON (from MCP)
**Output:** CSS custom properties organized by token layer
**Communicates With:**
- Figma MCP Server (consumes design data)
- Tailwind Config (provides @theme variables)

**Components:**
- **Extractor:** Figma MCP client that fetches variable definitions
- **Transformer:** Style Dictionary with custom transforms for three-layer token structure
- **Generator:** Outputs CSS files with @theme directives for Tailwind v4

**Token Structure:**
```css
/* tokens/primitives.css */
@theme {
  --base-color-blue-500: oklch(0.55 0.18 250);
  --base-space-4: 1rem;
  --base-radius-md: 0.375rem;
}

/* tokens/semantic.css */
@theme {
  --color-action-primary: var(--base-color-blue-500);
  --spacing-md: var(--base-space-4);
  --radius-default: var(--base-radius-md);
}

/* tokens/components.css */
@theme {
  --button-bg: var(--color-action-primary);
  --card-padding: var(--spacing-md);
  --input-radius: var(--radius-default);
}
```

**Build Process:**
1. Figma MCP fetches variables → `figma-variables.json`
2. Style Dictionary reads JSON → applies transforms (OKLCH conversion, rem scaling)
3. Outputs three CSS files → primitives, semantic, component tokens
4. Tailwind v4 reads @theme → generates utility classes automatically

**Confidence:** HIGH (Style Dictionary is industry standard, Tailwind v4 @theme documented, three-layer pattern widely adopted)

### 3. /packages/ui (Component Library)
**Responsibility:** Reusable React components consuming design tokens
**Input:** Design tokens (CSS variables), component props
**Output:** Rendered UI elements
**Communicates With:**
- Design Token Pipeline (consumes CSS variables)
- Demo Apps (provides importable components)

**Folder Structure:**
```
packages/ui/
├── src/
│   ├── tokens/
│   │   ├── primitives.css
│   │   ├── semantic.css
│   │   └── components.css
│   ├── atoms/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   ├── Input/
│   │   ├── Icon/
│   │   └── Text/
│   ├── molecules/
│   │   ├── FormField/
│   │   ├── Card/
│   │   └── NavItem/
│   ├── organisms/
│   │   ├── Navigation/
│   │   ├── Hero/
│   │   └── Form/
│   └── index.ts (barrel exports)
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

**Component Organization Principles:**
- **Atomic Design:** Nest components in hierarchy (Atoms → Molecules → Organisms)
- **Co-location:** Each component folder contains implementation, tests, styles
- **Shallow Nesting:** Maximum 2 levels deep to avoid complexity
- **Dependency Flow:** Lower-level components never import higher-level ones

**API Design Patterns:**

**1. Compound Components (for complex composition):**
```typescript
// FormField compound component with shared context
<FormField>
  <FormField.Label>Email</FormField.Label>
  <FormField.Input type="email" />
  <FormField.Error>Invalid email</FormField.Error>
</FormField>
```

**2. Slot-based Composition (for content injection):**
```typescript
// Card with named slots
<Card
  header={<CardHeader title="Product" />}
  footer={<CardFooter actions={[...]} />}
>
  <CardContent>...</CardContent>
</Card>
```

**3. Polymorphic "as" Prop (for semantic flexibility):**
```typescript
// Button that renders as <a> for navigation
<Button as="a" href="/profile">
  View Profile
</Button>
```

**Props API Best Practices:**
- Use enums for >2 values: `variant: "primary" | "secondary" | "ghost"`
- Avoid boolean proliferation: Prefer composition over `showIcon`, `hasError`, etc.
- Semantic versioning: Treat prop API changes like token changes (breaking = major)

**Confidence:** HIGH (established React patterns, Turborepo design system templates, community best practices well-documented)

### 4. /apps/[project] (Demo Applications)
**Responsibility:** Stakeholder-facing demos using design system components
**Input:** @metafore/ui components, project-specific content
**Output:** Deployed web demo
**Communicates With:**
- /packages/ui (imports components)
- Vercel (deployment target)

**Folder Structure (Next.js App Router):**
```
apps/example-project/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (home)
│   ├── about/
│   │   └── page.tsx
│   └── globals.css (imports design tokens)
├── components/
│   ├── ProjectHero.tsx (project-specific composition)
│   └── ProjectNav.tsx
├── public/
│   └── assets/
├── tailwind.config.ts (extends @metafore/ui config)
├── next.config.ts
└── package.json
```

**Relationship to Design System:**
- Imports pre-built components from @metafore/ui
- Can compose organisms into page-level layouts
- Can extend token values (add project-specific colors)
- Cannot modify core component behavior (reduces drift)

**Deployment:**
- Vercel detects Next.js automatically (zero-config)
- Turborepo builds @metafore/ui before building apps
- Environment variables manage project-specific configs

**Confidence:** HIGH (Vercel + Next.js is standard, well-documented deployment path)

---

## Project Structure (Turborepo Monorepo)

```
metafore/
├── .planning/
│   └── research/ (this file)
├── apps/
│   ├── demo-saas/
│   ├── demo-ecommerce/
│   └── demo-landing/
├── packages/
│   ├── ui/ (design system library)
│   └── tsconfig/ (shared TypeScript configs)
├── scripts/
│   └── sync-figma-tokens.ts (Figma MCP → Style Dictionary)
├── turbo.json (build pipeline config)
├── package.json (workspace root)
└── pnpm-workspace.yaml
```

### Turborepo Build Pipeline (`turbo.json`)

```json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "check-types": {
      "dependsOn": ["transit"]
    },
    "transit": {
      "dependsOn": ["^transit"]
    },
    "sync-tokens": {
      "cache": false,
      "dependsOn": []
    }
  }
}
```

**Build Order Implications:**
1. `sync-tokens` runs first (fetches Figma variables, generates CSS)
2. `packages/ui` builds (compiles components with fresh tokens)
3. `apps/*` build in parallel (all depend on @metafore/ui)
4. `lint` and `check-types` run after builds complete

**Key Configuration:**
- `dependsOn: ["^build"]` ensures @metafore/ui builds before apps
- `transit` nodes enable parallel type-checking while respecting dependency changes
- `cache: false` for `sync-tokens` ensures fresh Figma data every time

**Confidence:** HIGH (Turborepo task dependencies documented, design system monorepo patterns established)

---

## Architectural Patterns to Follow

### Pattern 1: Three-Layer Token Architecture
**What:** Organize design tokens into primitives (raw values), semantic (purpose-based), and component (variant-specific) layers.

**When:** Every token type (color, spacing, typography, radius, shadow, motion)

**Why:**
- **Refactor safety:** Change primitive → affects semantic → cascades to components
- **Theming:** Swap primitive layer for dark mode or brand variants
- **Maintainability:** Semantic names communicate intent (`action-primary` vs `blue-500`)

**Example:**
```css
/* ❌ BAD: Flat tokens (hard to refactor) */
@theme {
  --button-primary-bg: #3b82f6;
  --link-color: #3b82f6;
  --badge-info-bg: #3b82f6;
}

/* ✅ GOOD: Layered tokens (change propagates safely) */
@theme {
  /* Primitives */
  --base-color-blue-500: oklch(0.55 0.18 250);

  /* Semantic */
  --color-action-primary: var(--base-color-blue-500);

  /* Component */
  --button-primary-bg: var(--color-action-primary);
  --link-color: var(--color-action-primary);
  --badge-info-bg: var(--color-action-primary);
}
```

**Implementation:**
- Style Dictionary transforms with three output files
- Figma variables organized in matching structure
- Document layer meanings in design system docs

**Confidence:** HIGH (industry standard, proven at scale, recommended by design token experts)

### Pattern 2: Compound Components with Shared Context
**What:** Related components share state via React Context without prop drilling.

**When:** Components with multiple sub-parts (Form, Tabs, Accordion, Dialog)

**Why:**
- **Cleaner APIs:** No `isOpen` props on every child
- **Flexible composition:** Children can reorder without breaking
- **Type safety:** Context ensures children access correct parent state

**Example:**
```typescript
// FormField compound component
const FormFieldContext = createContext<{
  id: string;
  error?: string;
  isInvalid: boolean;
}>(null);

export const FormField = ({ children, error }) => {
  const id = useId();
  return (
    <FormFieldContext.Provider value={{ id, error, isInvalid: !!error }}>
      <div className="form-field">{children}</div>
    </FormFieldContext.Provider>
  );
};

FormField.Label = ({ children }) => {
  const { id } = useContext(FormFieldContext);
  return <label htmlFor={id}>{children}</label>;
};

FormField.Input = (props) => {
  const { id, isInvalid } = useContext(FormFieldContext);
  return <input id={id} aria-invalid={isInvalid} {...props} />;
};

FormField.Error = ({ children }) => {
  const { error } = useContext(FormFieldContext);
  return error ? <span className="error">{error}</span> : null;
};

// Usage (flexible composition)
<FormField error={errors.email}>
  <FormField.Label>Email</FormField.Label>
  <FormField.Input type="email" />
  <FormField.Error />
</FormField>
```

**Confidence:** HIGH (React community best practice, proven pattern, well-documented)

### Pattern 3: Atomic Design Hierarchy with Strict Dependencies
**What:** Build components small-to-large (Atoms → Molecules → Organisms) with unidirectional imports.

**When:** All component development (enforces consistent build order)

**Why:**
- **Predictable builds:** Atoms complete first, then Molecules that use them
- **Parallel compilation:** Independent atoms build simultaneously
- **Circular dependency prevention:** Enforced by folder structure

**Rules:**
1. **Atoms** import only tokens (no other components)
2. **Molecules** import atoms + tokens
3. **Organisms** import molecules + atoms + tokens
4. **Never reverse:** Higher levels never import from higher levels

**Example:**
```
✅ CORRECT:
organisms/Navigation → molecules/NavItem → atoms/Icon
organisms/Form → molecules/FormField → atoms/Input

❌ WRONG:
atoms/Button → molecules/Card (circular if Card uses Button)
molecules/SearchBar → organisms/Header (reverse dependency)
```

**Build Order Benefits:**
```json
// Turborepo builds in parallel within each layer
1. Build all atoms (parallel)
2. Build all molecules (parallel, waiting for atoms)
3. Build all organisms (parallel, waiting for molecules)
```

**Confidence:** HIGH (Brad Frost's atomic design + Turborepo dependency graphs)

### Pattern 4: CSS-First Configuration with @theme
**What:** Define design tokens as CSS custom properties using Tailwind v4's `@theme` directive instead of JavaScript config.

**When:** All token definitions (colors, spacing, typography, etc.)

**Why:**
- **Runtime flexibility:** Change tokens via JS without recompilation
- **Browser DevTools:** Inspect and debug tokens natively
- **Performance:** 5x faster full builds, 100x faster incremental builds (Rust engine)
- **Portability:** CSS files work across frameworks, not tied to Tailwind

**Example:**
```css
/* ❌ OLD (Tailwind v3): tailwind.config.js */
module.exports = {
  theme: {
    colors: {
      primary: '#3b82f6'
    }
  }
}

/* ✅ NEW (Tailwind v4): tokens/semantic.css */
@theme {
  --color-action-primary: oklch(0.55 0.18 250);
}

/* Now available as utilities AND CSS variables */
.button {
  background: var(--color-action-primary); /* CSS */
}
<button className="bg-action-primary">Click</button> /* Utility */
```

**Dynamic Theming:**
```css
/* Light theme (default) */
@theme {
  --color-bg: var(--base-color-white);
}

/* Dark theme override */
[data-theme="dark"] {
  --color-bg: var(--base-color-gray-900);
}
```

**Confidence:** HIGH (Tailwind v4 official feature, CSS variables standard, performance gains documented)

### Pattern 5: Slot-Based Component Composition
**What:** Components accept named content areas as props instead of fixed children structure.

**When:** Components with multiple customizable regions (Card, Modal, Layout)

**Why:**
- **Flexibility:** Consumers control content without modifying component
- **Cleaner than children:** Named slots clarify purpose
- **Type safety:** TypeScript enforces slot prop types

**Example:**
```typescript
// Card with slots
interface CardProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export const Card = ({ header, footer, children }: CardProps) => (
  <div className="card">
    {header && <div className="card-header">{header}</div>}
    <div className="card-body">{children}</div>
    {footer && <div className="card-footer">{footer}</div>}
  </div>
);

// Usage (clear intent)
<Card
  header={<h3>Product Title</h3>}
  footer={<Button>Add to Cart</Button>}
>
  <p>Product description...</p>
</Card>
```

**Headless UI Variant:**
```typescript
// Advanced: Expose layout props for complete customization
<Card>
  <Card.Slot name="header">
    <CardHeader title="..." />
  </Card.Slot>
  <Card.Slot name="body">
    <CardContent />
  </Card.Slot>
</Card>
```

**Confidence:** MEDIUM (emerging pattern in 2026, proven by Radix UI and similar libraries)

### Pattern 6: Polymorphic "as" Prop for Semantic HTML
**What:** Allow components to render as different HTML elements via `as` prop.

**When:** Components that need semantic flexibility (Button → a, Text → h1/p/span)

**Why:**
- **Accessibility:** Correct HTML semantics without duplicate components
- **DX:** Single `<Button>` component handles buttons and links
- **Maintainability:** One implementation, multiple use cases

**Example:**
```typescript
// Polymorphic Button
interface ButtonProps<T extends React.ElementType = 'button'> {
  as?: T;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const Button = <T extends React.ElementType = 'button'>({
  as,
  variant = 'primary',
  children,
  ...props
}: ButtonProps<T> & React.ComponentPropsWithoutRef<T>) => {
  const Component = as || 'button';
  return (
    <Component className={`btn btn-${variant}`} {...props}>
      {children}
    </Component>
  );
};

// Usage
<Button onClick={handleClick}>Submit</Button> // renders <button>
<Button as="a" href="/login">Sign In</Button> // renders <a>
```

**Confidence:** MEDIUM (increasingly adopted, TypeScript complexity requires good docs)

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Arbitrary Tailwind Values Bypass Design Tokens
**What goes wrong:** Developers use `className="bg-[#ff0000]"` instead of token-based utilities, creating visual inconsistency.

**Why it happens:** Time pressure, missing token values, unclear documentation

**Consequences:**
- **Token drift:** Real colors/spacing diverge from design system
- **Theming breaks:** Arbitrary values don't respect theme variables
- **Maintenance debt:** Scattered hard-coded values difficult to update

**Prevention:**
```typescript
// 1. ESLint rule (enforce token usage)
{
  "rules": {
    "tailwindcss/no-arbitrary-value": "error"
  }
}

// 2. Quarterly audits (detect violations)
grep -r "className.*\[#" apps/ packages/

// 3. Token completeness (provide what designers need)
- Conduct token gap analysis with design team
- Add missing values to Figma variables → pipeline
```

**Confidence:** HIGH (common drift cause, prevention strategies well-documented)

### Anti-Pattern 2: Circular Component Dependencies
**What goes wrong:** Molecule imports Organism that imports Molecule → build fails or incorrect tree-shaking.

**Why it happens:** Unclear component boundaries, shared utilities placed wrong

**Consequences:**
- **Build errors:** ESM loaders fail on circular imports
- **Bundle bloat:** Bundlers can't tree-shake effectively
- **Mental model confusion:** Unclear component hierarchy

**Prevention:**
```typescript
// ❌ WRONG: organisms/Header imports molecules/SearchBar
//           molecules/SearchBar imports organisms/Header
import { Header } from '../organisms/Header'; // CIRCULAR!

// ✅ CORRECT: Extract shared logic to lower level
// atoms/SearchInput (no Header dependency)
// molecules/SearchBar uses SearchInput
// organisms/Header uses SearchBar
```

**ESLint Detection:**
```json
{
  "rules": {
    "import/no-cycle": "error"
  }
}
```

**Confidence:** HIGH (classic monorepo pitfall, well-understood solutions)

### Anti-Pattern 3: Prop Proliferation (Boolean Hell)
**What goes wrong:** Components accumulate boolean props for every variation, creating exponential complexity.

**Why it happens:** Incremental feature requests without refactoring

**Consequences:**
- **Unmaintainable:** `<Button primary disabled loading small leftIcon ...>` → 2^n combinations
- **TypeScript overload:** Impossible to express all valid combinations
- **Testing burden:** Combinatorial explosion of test cases

**Prevention:**
```typescript
// ❌ BAD: Boolean proliferation
<Button
  primary
  disabled
  loading
  small
  leftIcon
  rightIcon
  fullWidth
  rounded
/>

// ✅ GOOD: Composition + enums
<Button variant="primary" size="small" disabled isLoading>
  <Button.Icon position="left" icon={SaveIcon} />
  Save Changes
</Button>

// Or compound components
<Button variant="primary" size="small">
  <ButtonIcon><SaveIcon /></ButtonIcon>
  <ButtonText>Save Changes</ButtonText>
  <ButtonSpinner show={isLoading} />
</Button>
```

**Refactoring Trigger:** If component has >3 boolean props, consider:
1. Enum for related booleans (`size` instead of `small/large/medium`)
2. Compound components (split into sub-components)
3. Render props or slots (inject custom content)

**Confidence:** HIGH (well-documented React pattern, Material-UI and Radix UI avoid this)

### Anti-Pattern 4: Skipping Semantic Token Layer
**What goes wrong:** Components reference primitive tokens directly (`--base-color-blue-500`), making theming impossible.

**Why it happens:** Perceived simplicity ("why add a middle layer?")

**Consequences:**
- **Theming breaks:** Can't swap primitives without updating every component
- **Refactors unsafe:** Changing `blue-500` value affects unintended components
- **Intent unclear:** `--base-color-blue-500` doesn't explain why it's used

**Prevention:**
```css
/* ❌ BAD: Components use primitives */
.button-primary {
  background: var(--base-color-blue-500);
}
.link {
  color: var(--base-color-blue-500);
}

/* ✅ GOOD: Semantic layer provides meaning */
@theme {
  /* Primitive */
  --base-color-blue-500: oklch(0.55 0.18 250);

  /* Semantic */
  --color-action-primary: var(--base-color-blue-500);
  --color-link: var(--color-action-primary);

  /* Component */
  --button-primary-bg: var(--color-action-primary);
}

.button-primary {
  background: var(--button-primary-bg);
}
.link {
  color: var(--color-link);
}
```

**Rule:** Components NEVER reference `--base-*` tokens directly. Always use semantic or component tokens.

**Confidence:** HIGH (design token best practice, proven at enterprise scale)

### Anti-Pattern 5: Bi-Directional Figma Sync
**What goes wrong:** Attempting to sync code changes back to Figma creates merge conflicts and inconsistency.

**Why it happens:** Desire for "single source of truth" in both directions

**Consequences:**
- **Merge conflicts:** Figma and code diverge, unclear which is correct
- **Overwrite risk:** Automated sync can destroy manual changes
- **Complexity:** Conflict resolution logic is brittle and hard to debug

**Prevention:**
```
✅ CORRECT (Unidirectional):
Figma → Figma MCP → Style Dictionary → CSS → Components → Apps

❌ WRONG (Bi-directional):
Figma ← → Code (conflicts inevitable)
```

**Alternative for Code-First Teams:**
- Use Style Dictionary as single source, generate Figma tokens plugin
- Accept Figma as source of truth, code never modifies tokens
- Separate "design tokens" (Figma → code) from "code-only variables" (never synced)

**Confidence:** HIGH (community consensus: pick one source of truth, enforce unidirectional flow)

---

## Data Flow: Figma to Rendered Component

**End-to-End Pipeline (Step-by-Step):**

```
1. DESIGN IN FIGMA
   Designer creates variable: "Color/Action/Primary" → #3B82F6

2. FIGMA MCP EXTRACTION
   Script: `scripts/sync-figma-tokens.ts`
   ├─ Authenticates with Figma API via MCP server
   ├─ Fetches variable definitions from file ID
   └─ Outputs: `tokens/figma-variables.json`

   {
     "color": {
       "action": {
         "primary": { "value": "#3B82F6" }
       }
     }
   }

3. STYLE DICTIONARY TRANSFORMATION
   Config: `style-dictionary.config.js`
   ├─ Reads `figma-variables.json`
   ├─ Applies transforms:
   │  ├─ Convert hex → OKLCH (perceptual uniformity)
   │  ├─ Map to three-layer structure
   │  └─ Generate CSS custom property names
   └─ Outputs: `packages/ui/src/tokens/*.css`

   /* tokens/primitives.css */
   @theme {
     --base-color-blue-500: oklch(0.55 0.18 250);
   }

   /* tokens/semantic.css */
   @theme {
     --color-action-primary: var(--base-color-blue-500);
   }

   /* tokens/components.css */
   @theme {
     --button-primary-bg: var(--color-action-primary);
   }

4. TAILWIND V4 PROCESSING
   Config: `packages/ui/tailwind.config.ts`
   ├─ Reads @theme directives from CSS files
   ├─ Generates utility classes:
   │  ├─ .bg-action-primary (from --color-action-primary)
   │  └─ .bg-[--button-primary-bg] (CSS var utility)
   └─ Outputs: Processed CSS with utility classes

5. REACT COMPONENT CONSUMPTION
   File: `packages/ui/src/atoms/Button/Button.tsx`

   export const Button = ({ variant = 'primary', children }) => (
     <button className={`btn bg-action-primary hover:bg-action-primary-hover`}>
       {children}
     </button>
   );

   // Tailwind utility classes reference CSS variables
   // Final computed style: background: oklch(0.55 0.18 250)

6. DEMO APP RENDERING
   File: `apps/demo-saas/app/page.tsx`

   import { Button } from '@metafore/ui';

   export default function Home() {
     return <Button variant="primary">Get Started</Button>;
   }

   // Turborepo ensures @metafore/ui builds before apps
   // Vercel deploys with all tokens intact

7. BROWSER RENDERING
   Final HTML:
   <button class="btn bg-action-primary hover:bg-action-primary-hover">
     Get Started
   </button>

   Computed CSS:
   .btn {
     padding: var(--button-padding);
     border-radius: var(--button-radius);
   }
   .bg-action-primary {
     background-color: var(--color-action-primary);
   }
   // Resolves to: oklch(0.55 0.18 250)
```

**Caching & Performance:**
- **Turborepo caches:** Style Dictionary outputs, TypeScript compilation, Next.js builds
- **Cache invalidation:** Token changes invalidate all dependent builds
- **Incremental builds:** Tailwind v4 Rust engine recompiles only changed files (100x faster)

**Confidence:** HIGH (each step uses documented tools, data formats well-understood)

---

## Build Order and Dependencies

### Suggested Build Sequence for Metafore

**Phase 1: Token Infrastructure (Foundation)**
1. Design Token Pipeline
   - Figma MCP client script (`sync-figma-tokens.ts`)
   - Style Dictionary config with three-layer transforms
   - CSS output files (`primitives.css`, `semantic.css`, `components.css`)

   **Why first:** All components depend on tokens; no component can be built without token system.

**Phase 2: Atomic Components (Primitives)**
2. Atoms (no inter-component dependencies)
   - Button, Input, Text, Icon, Badge

   **Build order:** Parallel (all atoms independent)

   **Why second:** Molecules and organisms depend on atoms; building small-to-large ensures dependencies resolve.

**Phase 3: Composite Components (Combinations)**
3. Molecules (depend on atoms)
   - FormField (uses Input + Text)
   - Card (uses Text + Badge)
   - NavItem (uses Icon + Text)

   **Build order:** Parallel (all wait for atoms to complete)

4. Organisms (depend on molecules + atoms)
   - Navigation (uses NavItem)
   - Hero (uses Card + Button)
   - Form (uses FormField + Button)

   **Build order:** Parallel (all wait for molecules to complete)

**Phase 4: Demo Applications (Consumers)**
5. Apps (depend on @metafore/ui package)
   - `apps/demo-saas`
   - `apps/demo-ecommerce`
   - `apps/demo-landing`

   **Build order:** Parallel (all wait for @metafore/ui to complete)

**Turborepo Dependency Graph:**
```
sync-tokens (no dependencies)
    │
    ├─→ @metafore/ui:build
    │       ├─ tokens/ (from sync-tokens)
    │       ├─ atoms/ (parallel)
    │       ├─ molecules/ (waits for atoms)
    │       └─ organisms/ (waits for molecules)
    │
    ├─→ demo-saas:build (waits for @metafore/ui)
    ├─→ demo-ecommerce:build (waits for @metafore/ui)
    └─→ demo-landing:build (waits for @metafore/ui)
```

**Critical Path:**
`sync-tokens → atoms → molecules → organisms → apps`

**Parallelism Opportunities:**
- All atoms build simultaneously
- All molecules build simultaneously (after atoms)
- All organisms build simultaneously (after molecules)
- All apps build simultaneously (after @metafore/ui)

**Confidence:** HIGH (atomic design dependency chain well-established, Turborepo optimizations documented)

---

## Scalability Considerations

### At 100 Components (Initial Launch)
**Architecture:**
- Single `@metafore/ui` package
- Flat folder structure: `atoms/`, `molecules/`, `organisms/`
- Manual Figma token sync (run script before builds)

**Performance:**
- Build time: <1 minute (Turborepo cache effective)
- Token sync: <10 seconds (few variables)
- Bundle size: ~50KB (tree-shaking effective)

**Team:**
- 1-2 developers can maintain
- Design-dev handoff via Figma MCP

### At 500 Components (Product Maturity)
**Architecture:**
- Split `@metafore/ui` into sub-packages:
  - `@metafore/ui-core` (atoms + molecules)
  - `@metafore/ui-patterns` (organisms + templates)
  - `@metafore/ui-tokens` (design tokens only)

**Why split:**
- Apps can import only needed packages
- Token updates don't force recompile of all components
- Parallel package development by different teams

**Performance:**
- Build time: 2-3 minutes (caching essential)
- Token sync: <30 seconds (hundreds of variables)
- Bundle size: ~200KB (tree-shaking prevents bloat)

**Automation:**
- GitHub Actions run `sync-tokens` on Figma file changes
- Automated PRs for token updates with visual diffs
- Chromatic for visual regression testing

**Team:**
- 3-5 developers (dedicated design system team)
- Automated Figma → code → deploy pipeline

### At 1000+ Components (Enterprise Scale)
**Architecture:**
- **Multi-brand support:** Separate token packages per brand
  - `@metafore/tokens-brand-a`
  - `@metafore/tokens-brand-b`

- **Headless components:** Separate logic from styling
  - `@metafore/ui-headless` (behavior, no styles)
  - `@metafore/ui-styled` (Tailwind implementations)

- **CDN distribution:** Publish standalone CSS for non-React consumers

**Performance:**
- Build time: 5-10 minutes (requires distributed caching)
- Token sync: Continuous (webhook triggers on Figma changes)
- Bundle size: ~500KB (aggressive code-splitting required)

**Infrastructure:**
- Vercel Remote Caching (shared cache across team)
- Figma webhooks → CI/CD (real-time token sync)
- Dedicated Storybook deployment for documentation
- Design token API endpoint (serve tokens via REST)

**Team:**
- 10+ developers (platform team)
- Automated governance (lint rules, breaking change detection)
- Multi-repo strategy (separate repos per brand/product)

**Confidence:** MEDIUM (based on industry patterns from Shopify Polaris, Atlassian Design System, scaling principles well-documented but Metafore-specific needs may vary)

---

## Technology Integration Notes

### Figma MCP + Tailwind v4 Synergy
**How they work together:**
1. Figma MCP exposes variables as JSON
2. Style Dictionary transforms JSON → CSS @theme directives
3. Tailwind v4 reads @theme → generates utilities automatically
4. React components use utilities → reference CSS variables

**Key Benefit:** Zero manual token configuration. Figma changes automatically become Tailwind utilities.

**Limitation:** Tailwind v4 `@theme` only accepts CSS custom properties (no JavaScript). Pipeline must output CSS, not JSON. (Style Dictionary handles this.)

### React + Compound Components
**Why compound components fit React:**
- Context API provides shared state without prop drilling
- JSX composition matches React's declarative model
- TypeScript enforces correct child component usage

**TypeScript Pattern:**
```typescript
type FormFieldComponent = React.FC<FormFieldProps> & {
  Label: typeof FormFieldLabel;
  Input: typeof FormFieldInput;
  Error: typeof FormFieldError;
};

export const FormField: FormFieldComponent = ({ children }) => {
  // implementation
};

FormField.Label = FormFieldLabel;
FormField.Input = FormFieldInput;
FormField.Error = FormFieldError;
```

### Turborepo + Vercel
**Native integration:**
- Vercel detects Turborepo automatically (reads `turbo.json`)
- Remote caching enabled by default (shared across team)
- Deployment builds only changed apps (not entire monorepo)

**Configuration:**
```json
// turbo.json
{
  "remoteCache": {
    "enabled": true
  }
}
```

Vercel sets `TURBO_TOKEN` environment variable automatically.

**Confidence:** HIGH (Vercel created Turborepo, integration is first-class)

---

## Open Questions and Research Flags

### Question 1: Figma MCP API Specifications
**What's unclear:** Exact JSON schema returned by Figma MCP server, error handling patterns, rate limits

**Why it matters:** Pipeline reliability depends on understanding MCP response format

**Mitigation:**
- Prototype with Figma MCP early (Phase 1)
- Validate JSON structure against Style Dictionary input expectations
- Implement error handling for malformed responses

**Confidence level:** MEDIUM (high-level capabilities documented, but detailed API specs not publicly available; likely requires hands-on testing)

### Question 2: Multi-Brand Token Scaling
**What's unclear:** At what scale does single token file become bottleneck? When to split into brand-specific packages?

**Why it matters:** Premature splitting adds complexity; delayed splitting causes performance issues

**Mitigation:**
- Start with single token package
- Monitor build times and bundle sizes
- Split when >300 token values or >3 brands

**Confidence level:** MEDIUM (general heuristics exist, but Metafore-specific threshold unknown)

### Question 3: Figma Component Structure Sync
**What's unclear:** Can Figma MCP extract component prop definitions (not just visual tokens)? How to map Figma variants to React props?

**Why it matters:** If MCP provides component structure, could auto-generate React prop types

**Mitigation:**
- Research Figma MCP component extraction capabilities (Phase 1)
- May need manual prop mapping if automation insufficient
- Consider Figma Code Connect for prop documentation

**Confidence level:** LOW (unclear if MCP provides structured component metadata beyond variables; documentation doesn't explicitly confirm this capability)

---

## Sources

**Figma MCP & Design Tokens:**
- [Guide to the Figma MCP server – Figma Help](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)
- [Introducing our MCP server: Bringing Figma into your workflow | Figma Blog](https://www.figma.com/blog/introducing-figma-mcp-server/)
- [The Complete Guide to Figma's MCP Integration | Medium](https://garimadua.medium.com/the-complete-guide-to-figmas-mcp-integration-from-design-to-code-7e20d792b053)
- [Design Systems And AI: Why MCP Servers Are The Unlock | Figma Blog](https://www.figma.com/blog/design-systems-ai-mcp/)

**Design Token Pipelines:**
- [From Figma to Code: Design Token Workflows | PickCSS](https://pickcss.com/blog/figma-to-code-tokens)
- [Design Tokens in Practice: From Figma Variables to Production Code | Design Systems Collective](https://www.designsystemscollective.com/design-tokens-in-practice-from-figma-variables-to-production-code-fd40aeccd6f5)
- [Automated Design Tokens Workflow - by Romina Kavcic](https://learn.thedesignsystem.guide/p/automated-design-tokens-workflow)
- [Style Dictionary + SD Transforms | Tokens Studio](https://docs.tokens.studio/transform-tokens/style-dictionary)
- [Design tokens explained | Contentful](https://www.contentful.com/blog/design-token-system/)

**Tailwind CSS v4 & Design Tokens:**
- [Design Tokens That Scale in 2026 (Tailwind v4 + CSS Variables) | Mavic Labs](https://www.maviklabs.com/blog/design-tokens-tailwind-v4-2026)
- [Tailwind CSS v4: The Complete Guide for 2026 | DevToolbox](https://devtoolbox.dedyn.io/blog/tailwind-css-v4-complete-guide)
- [Tailwind CSS Best Practices 2025-2026: Design Tokens](https://www.frontendtools.tech/blog/tailwind-css-best-practices-design-system-patterns)
- [Tailwind CSS v4.0 Official Announcement](https://tailwindcss.com/blog/tailwindcss-v4)

**Monorepo & Turborepo:**
- [The Ultimate Guide to Building a Monorepo in 2026 | Medium](https://medium.com/@sanjaytomar717/the-ultimate-guide-to-building-a-monorepo-in-2025-sharing-code-like-the-pros-ee4d6d56abaa)
- [Creating a Design System with Monorepo | Medium](https://medium.com/loftbr/creating-a-design-system-with-monorepo-bc18e055fb3c)
- [Task Dependencies – Turborepo](https://turborepo.dev/repo/docs/core-concepts/monorepos/task-dependencies)
- [Design System with Turborepo | Vercel Templates](https://vercel.com/templates/react/turborepo-design-system)

**Design System Architecture:**
- [How to Build a Design System in Figma: A Practical Guide (2026) | Muzli](https://muz.li/blog/how-to-build-a-design-system-in-figma-a-practical-guide-2026/)
- [Building the Ultimate Design System: A Complete Architecture Guide for 2026 | Medium](https://medium.com/@padmacnu/building-the-ultimate-design-system-a-complete-architecture-guide-for-2026-6dfcab0e9999)
- [Dealing with Dependencies Inside Design Systems | EightShapes](https://medium.com/eightshapes-llc/dealing-with-dependencies-inside-design-systems-aa6ce2cf7bc3)
- [Design tokens: Unified approach to design system implementation | Medium](https://medium.com/design-at-exxonmobil/design-tokens-unified-approach-to-design-system-implementation-d5013027c655)

**React Component Patterns:**
- [6 Best React Design Patterns to Know (2026) | DesignRush](https://www.designrush.com/best-designs/websites/trends/react-design-patterns)
- [Compound Pattern | patterns.dev](https://www.patterns.dev/react/compound-pattern/)
- [Compound Components Pattern - Building Flexible APIs | Useful Functions](https://www.usefulfunctions.co.uk/2025/11/08/compound-components-pattern-building-flexible-apis/)
- [React Folder Structure in 5 Steps [2025] | Robin Wieruch](https://www.robinwieruch.de/react-folder-structure/)
- [API design approach - Material UI](https://mui.com/material-ui/guides/api/)

**Atomic Design:**
- [Atomic Design Methodology | Brad Frost](https://atomicdesign.bradfrost.com/chapter-2/)
- [Atomic design system components explained | ReloadUX](https://reloadux.com/blog/atomic-design-system-components/)
- [Atomic design components in UI design - LogRocket](https://blog.logrocket.com/ux-design/atomic-design-components-ui-design/)
