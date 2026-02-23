# Domain Pitfalls: Design System / Figma-to-Code Pipeline

**Domain:** Design system & component library with pixel-perfect Figma fidelity
**Context:** React + Tailwind CSS, Figma MCP integration, Vercel deployment, stakeholder demos
**Researched:** 2026-02-23
**Confidence:** MEDIUM-HIGH

## Executive Summary

Design systems that bridge Figma and code face a fundamental tension: what looks identical in Figma often renders differently across browsers, platforms, and screen sizes. For Metafore—where stakeholders compare demos side-by-side with Figma—this gap is existential. The research reveals three categories of critical mistakes: **translation failures** (Figma structures that don't map to code), **fidelity killers** (rendering discrepancies that break pixel-perfection), and **velocity traps** (decisions that feel fast but create maintenance nightmares). Most teams fail not from technical incompetence, but from underestimating how different Figma's rendering engine is from browser CSS.

---

## Critical Pitfalls

### Pitfall 1: The Frame Structure Trap

**What goes wrong:**
Designers create beautiful Figma mockups using frames as a "means to an end" for visual layout, resulting in random frame hierarchies that look perfect in Figma but translate to nonsensical HTML structures with excessive divs, broken semantics, and CSS that fights the browser.

**Why it happens:**
Figma prioritizes visual outcome over structural rigor. Designers can achieve the same visual result with wildly different frame structures, and Figma doesn't penalize poor structure. When MCP or AI tools convert these to code, they generate what they see: nested div soup.

**Consequences:**
- Generated components have 3-5x more DOM nodes than necessary
- CSS specificity wars require `!important` overrides
- Performance degrades (excessive reflows, layout thrashing)
- Developers abandon generated code and rebuild from scratch
- Stakeholder demos are slower and jankier than Figma mockups

**Warning signs:**
- Figma layers panel shows 4+ nested frames for simple layouts
- Designer uses frames to "group" elements instead of proper grouping
- Frame names are generic ("Frame 234", "Container", "Group 12")
- Switching from Figma to code requires explaining the structure

**Prevention:**
- **Establish frame rules in Phase 1 (Design System Foundation):**
  - Frames = structural containers only (page sections, cards, modals)
  - Groups = visual organization without DOM impact
  - Document frame-to-HTML mapping (Frame → section/article/div with semantic purpose)
- **MCP prompt engineering:** Add custom rules that enforce semantic HTML structure
- **Audit during handoff:** Dev reviews Figma structure before coding begins
- **Pair on first component:** Designer + dev build one together to establish patterns

**Phase mapping:** Address in Phase 1 (Design System Foundation). Set frame structure rules before building component library.

**Source confidence:** HIGH - Multiple sources including UX Magazine, Figma Best Practices documentation

---

### Pitfall 2: Token Synchronization Illusion

**What goes wrong:**
Teams assume Figma Variables + Tailwind config creates "single source of truth" for design tokens, but in practice tokens drift silently. Designers change `spacing-md` in Figma (16px → 20px), developers use Tailwind's `p-4` (16px), and by Month 3 there are two different spacing scales. Stakeholders see inconsistencies between Figma and demos.

**Why it happens:**
Despite 2026 improvements, **tokens in Figma and tokens in code aren't automatically synced**. Figma MCP can read tokens, but doesn't hot-reload them into Tailwind config. Developers must manually export Figma tokens, transform the JSON, update `tailwind.config.js`, and rebuild. This workflow breaks under deadline pressure.

**Additional failure mode:** Teams map Figma tokens to Tailwind's **primitive tokens** (`blue-500`) instead of **semantic tokens** (`brand-primary`), creating brittle coupling and making brand updates require touching 100+ components.

**Consequences:**
- Demos diverge from Figma within weeks
- "Why doesn't this match?" becomes constant stakeholder question
- Developers bypass design system, hardcode values to match Figma
- Design system becomes documentation of what it should be, not what it is

**Warning signs:**
- Developers manually copying hex codes from Figma Dev Mode
- PRs have magic numbers in Tailwind classes (`mt-[22px]`)
- Designer updates Figma library, devs don't notice for days
- "Is this the latest?" questions in every stakeholder demo

**Prevention:**
- **Automated token sync in Phase 1:**
  - CI/CD pipeline that exports Figma tokens via MCP on every commit
  - Script that transforms Figma JSON → Tailwind CSS variables
  - Pre-commit hook that fails if Figma tokens and code diverge
- **Semantic token layer:** Map Figma primitives (`blue-500`) to semantic tokens (`colors.brand.primary`) in code, so Figma changes only require updating the mapping
- **Token audit dashboard:** Visual diff of Figma tokens vs. deployed tokens
- **Weekly sync check:** Automated Slack alert if tokens haven't synced in 7 days

**Phase mapping:** Must solve in Phase 1 (Token Infrastructure). Attempting to bolt on sync later requires refactoring every component.

**Source confidence:** HIGH - Figma Variables documentation, Tailwind best practices, Mavic Labs design tokens guide

---

### Pitfall 3: Missing Component States = Broken Demos

**What goes wrong:**
Designers build button component with default and hover states in Figma. Developers implement those two states. Stakeholder demo begins, user tabs to button → no focus ring. Button is clicked → no visual feedback. Form submits → button still says "Submit" instead of disabled "Submitting..." Stakeholders assume the demo is broken.

**Why it happens:**
Figma makes it easy to create variants, but tedious to create every state combination (default, hover, focus, active, disabled, loading, error, success × size variants × color variants = 50+ variants). Designers create a "good enough" subset. Developers implement exactly what they see. Interactive states only surface during stakeholder demos.

**Consequences:**
- Demos feel unfinished or buggy
- Accessibility violations (no focus indicators)
- Last-minute scrambles to add states before stakeholder presentations
- Developers improvise state styling → inconsistency across components

**Warning signs:**
- Component variant properties don't include `state` or `interaction`
- Figma components have < 5 variants but production needs 15+
- "Add hover state" is a recurring dev task after design handoff
- Stakeholder feedback: "Does this button actually work?"

**Prevention:**
- **State checklist in Phase 1 (Design System Foundation):**
  - Required states for all interactive components: default, hover, focus-visible, active, disabled
  - Form-specific states: loading, error, success
  - Document keyboard interaction states (focus rings are mandatory)
- **Figma State Completeness Plugin:** Automate detection of missing states (e.g., StatesBuilder)
- **Component Definition of Done:** No component ships without all interactive states
- **Demo rehearsal protocol:** QA checklist includes keyboard navigation, disabled states, loading states

**Phase mapping:** Define state requirements in Phase 1. Enforce in Phase 2 (Component Library Build). Add "state completeness check" to PR template.

**Source confidence:** MEDIUM-HIGH - Multiple mentions in design system maturity models, Figma variant best practices

---

### Pitfall 4: Typography Rendering Shock

**What goes wrong:**
Typography is pixel-perfect in Figma. First Vercel preview deploy loads → fonts look **bolder, heavier, and closer together** than Figma. Stakeholders think developers "got it wrong." Reality: browser font rendering is fundamentally different from Figma's renderer, and no amount of CSS can make them identical.

**Root causes:**
1. **Font smoothing differences:** Figma uses `-webkit-font-smoothing: antialiased`, browsers default to `subpixel-antialiased` (sharper, heavier)
2. **Platform rendering:** Windows ClearType renders bolder than macOS, Linux has different anti-aliasing
3. **Browser engines:** Chrome, Safari, Firefox each have unique font rasterizers
4. **Line-height calculation:** Browsers calculate default line-height differently than Figma

**Consequences:**
- Stakeholders reject demos because "fonts don't match"
- Developers chase impossible pixel-perfection, trying 10 different font-weight values
- Design fidelity erodes as devs make compromises
- Typography system requires constant tweaking instead of being stable foundation

**Warning signs:**
- Stakeholder first comment: "Why does the text look different?"
- Developers adding fractional font-weights (font-weight: 435) trying to match Figma
- Different fonts on designer's Mac vs stakeholder's Windows laptop
- Line heights creating extra vertical space not in Figma

**Prevention:**
- **Accept the gap, document it in Phase 1:**
  - Create typography comparison doc (Figma screenshot vs. deployed screenshot)
  - Set stakeholder expectations: "Fonts will render slightly heavier in browsers"
  - Focus on hierarchy and spacing, not pixel-identical rendering
- **CSS normalization:**
  ```css
  * {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }
  ```
  This gets closer to Figma but **makes text lighter/less readable** on some displays
- **Design in the browser:** For critical stakeholder-facing components, have designer approve styling in Chrome DevTools, not just Figma
- **Cross-platform testing:** Test on Windows + Mac before stakeholder demos

**Phase mapping:** Document typography rendering differences in Phase 1. Add browser-based design review step to Phase 2 workflow.

**Source confidence:** HIGH - Extensive documentation in Figma community forums, browser rendering articles, designer/developer blogs

---

### Pitfall 5: Auto-Layout ≠ Flexbox (The Layout Translation Gap)

**What goes wrong:**
Figma's Auto-Layout visually resembles CSS Flexbox, leading designers to assume 1:1 mapping. Reality: Auto-Layout has capabilities Flexbox lacks (hug contents in both directions) and Flexbox has capabilities Auto-Layout lacks (flex-wrap, flex-grow with complex constraints). When converting Figma components to React, developers must choose: generate messy code that mimics Figma exactly, or refactor to idiomatic Flexbox that doesn't match Figma's behavior.

**Specific gaps:**
- **Hug contents:** Figma can hug height on horizontal auto-layout. CSS Flexbox requires wrapper divs or switching to Grid
- **Grid limitations:** Figma's Grid Auto-Layout (2025 feature) lacks CSS Grid's span, named areas, fr units, and subgrid
- **Row heights:** Figma Grid rows must be fixed px or auto (1fr). CSS Grid supports min-content, max-content, minmax()
- **Flex-wrap:** Figma can't replicate CSS flex-wrap where items wrap into multiple rows as container resizes

**Consequences:**
- MCP-generated code uses absolute positioning + fixed dimensions instead of semantic layout
- Responsive behavior in demos doesn't match Figma's resize behavior
- Developers rewrite layout code from scratch, losing Figma's intent
- Components break at unexpected viewport widths during stakeholder demos

**Warning signs:**
- Generated CSS has absolute positioning for components that should flow
- Figma component resizes beautifully, React component overflows or clips
- Developers say "I can't make this work with Flexbox" after hours of trying
- Responsive breakpoints in code are different from Figma breakpoints

**Prevention:**
- **Phase 1: Document Figma → CSS translation rules**
  - Which Auto-Layout patterns map cleanly to Flexbox (vertical/horizontal lists, space-between)
  - Which require Grid (2D layouts, precise row/column control)
  - Which require workarounds (nested flex containers for bi-directional hug)
- **Design system constraints:** Limit Figma components to layout patterns that translate cleanly
- **MCP prompt tuning:** Add custom rules that prefer semantic Grid/Flexbox over absolute positioning
- **Pair on layout-heavy components:** Designer + dev collaborate on complex layouts before handoff

**Phase mapping:** Establish layout translation rules in Phase 1. Enforce constraints in Phase 2 component builds. Add "layout fidelity check" to Phase 4 (Demo/QA).

**Source confidence:** HIGH - Figma official docs on Grid limitations, CSS layout articles, near-form analysis

---

### Pitfall 6: Designer Detachment = System Abandonment

**What goes wrong:**
Designer creates component in Figma library. Later, needs to add one extra list item to a dropdown for a specific stakeholder demo mockup. Figma doesn't allow adding items to instance → designer detaches component, makes change, loses connection to design system. Three months later, 40% of components in Figma files are detached. Developers can't trust Figma as source of truth.

**Why it happens:**
Figma components optimize for reusability but constrain flexibility. Real stakeholder demos require one-off customizations (extra list item, different icon, custom text). Rather than update the main component (which affects all instances) or create a new variant (which bloats the library), designers take the "fast" path: detach and customize. This severs the link to the design system.

**Consequences:**
- Figma files become inconsistent with design system
- Developers see detached components, don't know if they're intentional deviations or mistakes
- Design system updates don't propagate to detached instances
- Stakeholder demos show inconsistent styling (some buttons use old styling, some use new)

**Warning signs:**
- Figma layers panel shows "Detached Instance" badges
- Designer says "I had to detach it to make it work"
- Components in demo files don't update when design system is updated
- Code reviews surface components that don't exist in Figma library

**Prevention:**
- **Phase 1: Design flexible components**
  - Use component properties and slots so instances can be customized without detachment
  - Build "escape hatch" variants (Button with Custom Content) for one-off needs
  - Document when to create new variant vs. when to customize instance
- **Detachment audit:** Weekly check of detachment rate (< 10% is healthy)
- **Designer education:** Train on component properties, slots, and instance swap
- **Culture shift:** "If you need to detach, update the component instead" as default workflow

**Phase mapping:** Build flexible component architecture in Phase 2. Add detachment monitoring to Phase 3 (ongoing maintenance).

**Source confidence:** HIGH - Salesforce/UX Magazine on detachment patterns, Figma component architecture best practices

---

## Technical Debt Patterns

### Technical Debt 1: Primitive vs. Semantic Token Confusion

**Pattern:**
Team maps Figma color tokens directly to Tailwind utilities: Figma `primary-500` → Tailwind `bg-blue-500`. Six months later, brand refresh changes primary color from blue to purple. Now you must update 200+ components instead of one semantic token.

**Long-term cost:**
- Brand changes require global find/replace across codebase
- Impossible to support multi-brand/white-label without forking entire design system
- Designers and developers speak different languages (designer says "primary", dev sees `blue-500`)

**How it accumulates:**
- Phase 1: "Let's just get it working" mentality
- Phase 2: "Refactoring tokens isn't a priority, we have components to build"
- Phase 3: "We can't refactor now, too many components depend on it"

**Prevention:**
Establish semantic token layer in Phase 1:
```
Figma primitives → Semantic tokens → Tailwind utilities
blue-500 → colors.brand.primary → bg-primary
gray-300 → colors.surface.secondary → bg-surface-secondary
```

**Refactoring path if already in debt:**
1. Create semantic token mapping file
2. Add ESLint rule that warns on primitive token usage
3. Gradually migrate components during normal feature work (don't big-bang refactor)

**Source confidence:** MEDIUM-HIGH - Design Systems at Scale (Medium), Tailwind CSS best practices

---

### Technical Debt 2: "Demo-Only" Shortcuts That Become Permanent

**Pattern:**
Team cuts corners for upcoming stakeholder demo: hardcodes data, skips error states, uses placeholder images, ships without keyboard navigation. Demo succeeds. Shortcuts never get cleaned up because "it works for demos" and production features take priority. Year later, codebase is full of `// TODO: Fix before production` comments.

**Long-term cost:**
- Accessibility violations accumulate (lawsuit risk)
- Can't promote demo code to production without rewrite
- New developers inherit "demo-quality" patterns and replicate them
- Stakeholder expectations diverge from production-ready quality

**How it accumulates:**
- Week before demo: "Let's just hardcode this for now"
- Week after demo: "Great demo! Now let's build the next feature"
- Month 3: "We should clean up those shortcuts... but we have a deadline"
- Year 1: Technical debt reaches critical mass

**Prevention:**
- **Phase 1: Define "demo-ready" quality standards**
  - Keyboard navigation required
  - Loading/error states required
  - Responsive design required
  - Data can be hardcoded (acceptable for demos)
  - Real API integration not required (acceptable for demos)
- **PR template checklist:** "Is this demo-ready quality or production-ready quality?"
- **Post-demo retrospective:** Schedule 1 sprint of "cleanup week" after every major demo

**Phase mapping:** Establish quality standards in Phase 1. Enforce via PR reviews in all phases. Schedule debt paydown after Phase 4 (stakeholder demos).

**Source confidence:** MEDIUM - General technical debt patterns from Atlassian, Monday.com research

---

### Technical Debt 3: Component Variant Explosion

**Pattern:**
Design system starts with Button (3 variants: primary, secondary, ghost). Product team needs destructive button → add "danger" variant (now 4). Team needs large button → add "size" property (now 12 variants: 4 colors × 3 sizes). Team needs icon buttons → add "icon" property (now 36 variants). By month 6, Button component has 100+ variants and is unmaintainable.

**Long-term cost:**
- Figma file becomes slow (too many variants)
- Developers can't find the right variant (choice paralysis)
- Small styling change requires updating 100 variants
- Testing matrix explodes (100 variants × 5 states = 500 visual regression tests)

**How it accumulates:**
Each variant addition seems reasonable in isolation. "Just one more option" compounds over time.

**Prevention:**
- **Phase 1: Composition over configuration**
  - Build small, focused components (Button, Icon, Badge)
  - Compose larger components from primitives (IconButton = Button + Icon)
  - Limit variant properties to 2-3 per component
- **Variant audit:** Before adding variant, ask "Can this be solved with composition?"
- **Delete unused variants:** Quarterly audit of actual variant usage, remove unused ones

**Phase mapping:** Establish composition patterns in Phase 2. Audit variant count in Phase 3.

**Source confidence:** MEDIUM - Penpot component variants guide, Nathan Curtis variant analysis

---

## Integration Gotchas

### Gotcha 1: Figma MCP Returns Token IDs, Not Values

**What happens:**
You use Figma MCP to fetch design tokens. Response returns: `{ "primary-color": "VariableID:123:456" }` instead of `{ "primary-color": "#3B82F6" }`. Code breaks because it's trying to use `background-color: VariableID:123:456`.

**Why:**
Figma's API returns variable references (IDs) by default, not resolved values. MCP requires explicit instructions to resolve tokens to actual values.

**Solution:**
- Use MCP's "resolve values" option when querying tokens
- Add post-processing script that resolves IDs → values
- Document in Phase 1: "Always resolve Figma variables before using in code"

**Source confidence:** MEDIUM-HIGH - Figma MCP documentation, Medium articles on MCP integration

---

### Gotcha 2: Figma Dev Mode Exposes Implementation, Not Intent

**What happens:**
Developer inspects Figma component in Dev Mode, sees absolute positioning + magic numbers, assumes that's the correct implementation. Ships CSS with `position: absolute; top: 147px; left: 23px;`. Component breaks when content changes or viewport resizes.

**Why:**
Dev Mode shows the computed layout (what Figma rendered), not the designer's intent (responsive auto-layout that should use Flexbox).

**Solution:**
- Designer adds annotations: "Use Flexbox with space-between, not absolute positioning"
- MCP custom rules: "Prefer semantic layout (Grid/Flexbox) over absolute positioning"
- Developer asks "What should happen when content wraps?" before coding

**Source confidence:** MEDIUM - LogRocket MCP structuring guide, Figma MCP best practices

---

### Gotcha 3: Color Profile Mismatches (Figma sRGB vs. Monitor)

**What happens:**
Designer creates stakeholder demo mockup in Figma with `#3B82F6` blue. Deploys to Vercel, presents on projector → blue looks different (more purple, less saturated). Stakeholders question color accuracy.

**Why:**
Figma uses sRGB color space. Monitors/projectors may use different color profiles (DCI-P3, Adobe RGB). Browsers can render colors in different color spaces depending on monitor.

**Solution:**
- Accept color variance as unavoidable (display hardware limitation)
- Test demos on actual presentation hardware before stakeholder meeting
- Use CSS `color()` function for consistent color rendering across displays (2026 browser support improving)
- Document in Phase 1: "Colors may appear slightly different across devices"

**Source confidence:** MEDIUM - Figma forum discussions on color profiles, CSS Color Module spec

---

## Performance Traps

### Trap 1: Tailwind Bundle Bloat from Unused Classes

**Scenario:**
Team generates Tailwind classes from Figma for every possible variant and state. Production CSS bundle grows to 500KB. Stakeholder demos load slowly, first paint takes 2+ seconds.

**Why:**
Without proper PurgeCSS configuration, Tailwind includes all utility classes. Figma-generated code uses arbitrary values (`mt-[23px]`) that bypass purging.

**Prevention:**
- Configure Tailwind content paths to include only actual component files
- Avoid arbitrary values (use design tokens instead)
- Audit bundle size in CI/CD (fail build if CSS > 100KB)
- Use Tailwind v4's CSS-first approach (smaller bundle by default)

**Phase mapping:** Set up bundle monitoring in Phase 1. Audit before Phase 4 demos.

**Source confidence:** MEDIUM - Tailwind CSS documentation, frontend performance guides

---

### Trap 2: Excessive Re-renders from Inline Styles

**Scenario:**
MCP generates React components with inline styles: `<div style={{marginTop: spacing.md}}>`. Every prop change causes style recalculation → slow animations, janky interactions during stakeholder demos.

**Why:**
Inline styles bypass browser style caching. Each render creates new style objects → React compares objects → always sees them as "changed" → applies styles again.

**Prevention:**
- Generate CSS classes, not inline styles
- Use CSS variables for dynamic values
- Memoize style objects if inline styles are unavoidable
- Performance audit: React DevTools Profiler shows excessive renders

**Phase mapping:** Establish styling approach in Phase 1. Profile performance before Phase 4 demos.

**Source confidence:** MEDIUM - React performance best practices, general frontend optimization

---

## UX Pitfalls

### Pitfall 1: Ignoring Keyboard Navigation Until Demo Day

**Scenario:**
Stakeholder demo. User clicks button, form appears, user tries to Tab to next field → focus disappears. User hits Escape to close modal → nothing happens. Stakeholder assumes demo is broken. Reality: team only tested mouse interactions.

**Prevention:**
- Phase 1: Keyboard navigation is mandatory for all interactive components
- QA checklist: Tab order, focus indicators, Escape to close, Enter to submit
- Test with screen reader before stakeholder demos
- Assign one team member as "accessibility champion" for Phase 2-4

**Source confidence:** HIGH - Accessibility design system guides, WCAG documentation

---

### Pitfall 2: Responsive Design as Afterthought

**Scenario:**
Designer creates desktop Figma mockup (1440px). Developer implements desktop-first CSS. Day before stakeholder demo, someone asks "What about mobile?" Team scrambles to add responsive breakpoints, mobile demo is visually broken.

**Prevention:**
- Phase 1: Mobile-first design and development mandatory
- Figma requires mobile + desktop variants for all layouts
- Vercel preview deploys tested on mobile device before stakeholder demos
- Stakeholder demo script includes "Let me show this on mobile" moment

**Phase mapping:** Establish responsive requirements in Phase 1. Enforce in Phase 2-4.

**Source confidence:** HIGH - Responsive design best practices, Figma responsive design guides

---

## "Looks Done But Isn't" Checklist

These are things that make stakeholder demos LOOK polished but often get skipped:

### Visual Polish
- [ ] Loading states (spinners, skeleton screens, "Submitting..." button text)
- [ ] Empty states ("No items yet" with illustration, not blank screen)
- [ ] Error states (form validation errors, API error messages, 404 pages)
- [ ] Success feedback (toast notifications, checkmarks, success messages)
- [ ] Hover states (subtle background change, cursor: pointer on clickable elements)
- [ ] Disabled states (greyed out, cursor: not-allowed)
- [ ] Focus indicators (visible focus rings for keyboard navigation)

### Interaction Details
- [ ] Smooth transitions (200-300ms ease-in-out, not instant jumps)
- [ ] Click/tap feedback (button press animation, ripple effect)
- [ ] Drag and drop visual cues (dragging cursor, drop zone highlights)
- [ ] Scroll behavior (smooth scroll, scroll to top button on long pages)
- [ ] Modal/dialog animations (fade in, slide down, not instant appearance)

### Responsive Behavior
- [ ] Mobile breakpoint works (320px width doesn't break layout)
- [ ] Tablet breakpoint exists (not just "mobile" and "desktop")
- [ ] Touch targets are 44px minimum (mobile users can tap buttons easily)
- [ ] Horizontal scroll doesn't happen on mobile (all content fits in viewport)
- [ ] Navigation collapses to hamburger menu on mobile

### Typography & Spacing
- [ ] Font sizes are readable (body text minimum 16px)
- [ ] Line height creates breathing room (1.5-1.7 for body text)
- [ ] Headings have proper hierarchy (h1 > h2 > h3 visually distinct)
- [ ] Spacing is consistent (same padding/margin scale everywhere)
- [ ] Text doesn't touch edges (minimum 16px padding on containers)

### Data & Content
- [ ] Realistic demo data (not "Lorem ipsum" or "Test User 123")
- [ ] Images are high resolution (2x resolution for retina displays)
- [ ] No missing images (alt text or placeholder if image fails to load)
- [ ] Long text wraps gracefully (names/titles don't overflow containers)
- [ ] Numbers are formatted (currency: $1,234.56, dates: Feb 23, 2026)

### Accessibility (Often Invisible But Critical)
- [ ] Keyboard navigation works (Tab through all interactive elements)
- [ ] Focus order is logical (matches visual layout top-to-bottom, left-to-right)
- [ ] Escape closes modals/dropdowns
- [ ] Enter submits forms
- [ ] Color contrast meets WCAG AA (4.5:1 for body text, 3:1 for large text)
- [ ] Alt text on images
- [ ] ARIA labels on icon-only buttons

### Browser/Platform Testing
- [ ] Works in Chrome (stakeholder most likely browser)
- [ ] Works in Safari (Mac users)
- [ ] Works on Windows (font rendering looks acceptable)
- [ ] Works on actual phone (not just Chrome DevTools mobile simulator)
- [ ] Works on projector/external display (colors don't shift dramatically)

### Performance
- [ ] First page load < 2 seconds on 3G
- [ ] Interactions feel instant (< 100ms response time)
- [ ] No layout shift during load (elements don't jump around)
- [ ] Animations are smooth 60fps (no janky scrolling)

**Phase-specific checklist usage:**
- **Phase 1:** Document these as requirements, add to component Definition of Done
- **Phase 2-3:** PR reviews check these for each component
- **Phase 4:** QA runs full checklist before stakeholder demos

---

## Phase-Specific Warnings

| Phase | Topic | Likely Pitfall | Mitigation | When to Address |
|-------|-------|---------------|------------|-----------------|
| **Phase 1: Foundation** | Token sync | Assuming Figma Variables + MCP = automatic sync | Build automated sync pipeline in CI/CD | Week 1 of Phase 1 |
| **Phase 1: Foundation** | Typography | Not documenting font rendering differences | Create Figma vs. browser comparison doc | Week 2 of Phase 1 |
| **Phase 1: Foundation** | Frame structure | No rules for Figma frame hierarchy | Establish frame → HTML semantic mapping | Week 1 of Phase 1 |
| **Phase 2: Component Library** | Missing states | Building only default + hover states | Require all interactive states before PR approval | Every PR in Phase 2 |
| **Phase 2: Component Library** | Variant explosion | Adding variant for every edge case | Use composition over configuration | Monthly audit in Phase 2 |
| **Phase 2: Component Library** | Layout translation | Auto-layout doesn't map to Flexbox/Grid | Document layout translation rules, pair on complex layouts | First component with complex layout |
| **Phase 3: Integration** | Figma detachment | Designers detaching components for customization | Build flexible components with slots/properties | Weekly detachment audit |
| **Phase 3: Integration** | Token drift | Figma tokens and code tokens diverge silently | Automated token sync check in CI | Daily in Phase 3 |
| **Phase 4: Demos** | Keyboard navigation | Only testing mouse interactions | Keyboard navigation QA before every demo | Week before each demo |
| **Phase 4: Demos** | Responsive breakage | Testing only desktop, mobile breaks during demo | Test all breakpoints on real devices | 2 days before demo |
| **Phase 4: Demos** | Font rendering shock | Stakeholders see different fonts than Figma | Set expectations, test on presentation hardware | 1 day before demo |
| **Phase 4: Demos** | Performance degradation | CSS bundle bloat causes slow load | Audit bundle size, profile performance | Week before demo |
| **All Phases** | MCP code quality | Blindly trusting MCP-generated code | Always review and refactor generated code | Every MCP usage |
| **All Phases** | Demo-quality debt | Shipping shortcuts because "it's just a demo" | Define demo-ready quality bar, schedule cleanup | After every demo |

---

## Confidence Assessment

| Area | Confidence | Rationale |
|------|-----------|-----------|
| **Figma-to-code translation gaps** | HIGH | Extensive documentation from Figma official docs, UX Magazine, CSS layout articles, community forums |
| **Typography rendering differences** | HIGH | Well-documented browser behavior, multiple sources confirm font-smoothing issues |
| **Token synchronization challenges** | HIGH | Current as of 2026, confirmed by Figma MCP documentation and design system guides |
| **Component state completeness** | MEDIUM-HIGH | Multiple sources mention this, but less formal documentation |
| **Performance pitfalls** | MEDIUM | General React/Tailwind best practices, not specific to Figma-to-code pipeline |
| **Demo-specific pitfalls** | MEDIUM | Extrapolated from general technical debt patterns, less direct evidence |
| **MCP integration gotchas** | MEDIUM-HIGH | Based on 2026 Figma MCP documentation and early adopter articles |

---

## Gaps & Further Research Needed

**Areas requiring deeper investigation:**

1. **Figma MCP prompt engineering:** What custom rules consistently produce better code? (Phase 1 research task)
2. **Visual regression testing:** How to automate Figma vs. deployed screenshot comparison? (Phase 3 research)
3. **Token sync tooling:** Evaluate existing tools (Style Dictionary, Token Studio) vs. custom pipeline (Phase 1 decision)
4. **Accessibility testing automation:** Best tools for automated a11y checks in CI/CD (Phase 2 setup)
5. **Multi-breakpoint testing:** How to efficiently test 3+ breakpoints before every demo (Phase 4 workflow)

**Topics that need phase-specific research:**

- **Phase 2:** Specific component patterns (forms, data tables, modals) may have unique pitfalls
- **Phase 3:** Figma library organization strategy (monolithic vs. split libraries)
- **Phase 4:** Stakeholder demo best practices (presentation mode, walkthrough scripts, handling Q&A)

---

## Sources

### Figma-to-Code Translation
- [Your Design System Works in Figma. Does It Work in Code? - UX Magazine](https://uxmag.com/articles/your-design-system-works-in-figma-does-it-work-in-code)
- [How to Build a Design System in Figma: A Practical Guide (2026) - Muzli Blog](https://muz.li/blog/how-to-build-a-design-system-in-figma-a-practical-guide-2026/)
- [Figma to Code - How to use your design system with AI - Builder.io](https://www.builder.io/blog/figma-design-system-component-mapping)
- [How to structure Figma files for MCP and AI-powered code generation - LogRocket Blog](https://blog.logrocket.com/ux-design/design-to-code-with-figma-mcp/)

### Design Tokens & Tailwind
- [Design Tokens That Scale in 2026 (Tailwind v4 + CSS Variables) - Mavic Labs](https://www.maviklabs.com/blog/design-tokens-tailwind-v4-2026)
- [Don't use Tailwind for your Design System - sancho.dev](https://sancho.dev/blog/tailwind-and-design-systems)
- [Tailwind CSS Best Practices 2025-2026: Design Tokens - Frontend Tools](https://www.frontendtools.tech/blog/tailwind-css-best-practices-design-system-patterns)
- [Design Systems at Scale — TailwindCSS (2026 Best Practices) - Medium](https://medium.com/@flaviusson/design-systems-at-scale-tailwindcss-angular-material-headless-ui-2026-best-practices-1b43a6ad8f61)

### Component Variants & States
- [How to use component variants to scale your design system - Penpot](https://penpot.app/blog/how-to-use-component-variants-to-scale-your-design-system/)
- [Analysis of Variants - Nathan Curtis - Medium](https://medium.com/@nathanacurtis/analysis-of-variants-9e440c30b93e)
- [The 2026 Shift: Bridging the Gap Between Design and Dev - Medium](https://medium.com/@EmiliaBiblioKit/the-2026-shift-bridging-the-gap-between-design-and-dev-eeefb781af30)

### Figma Component Architecture
- [Don't Detach: Why Figma Component Health Matters - Salesforce](https://www.salesforce.com/blog/figma-component-health/)
- [Component architecture in Figma - Figma Best Practices](https://www.figma.com/best-practices/component-architecture/)
- [Schema 2025: Design Systems For A New Era - Figma Blog](https://www.figma.com/blog/schema-2025-design-systems-recap/)

### Typography & Rendering
- [Why Fonts Look Bolder in Browsers Compared to Figma - Peerlist](https://peerlist.io/designerdada/articles/why-fonts-look-bolder-in-browsers-compared-to-figma)
- [Why your fonts look different in Figma vs. the browser — and how to fix it - Medium](https://medium.com/@vi1etta/why-your-fonts-look-different-in-figma-vs-the-browser-and-how-to-fix-it-2ed1916daca8)
- [Font weight rendering in Figma vs Browser - Jaron Heard](https://jaronheard.com/417edc9db39e44b495b203801365f266)

### Auto-Layout & CSS Layout
- [Figma's new Grid auto-layout: What it does (and doesn't yet do) - Nearform](https://nearform.com/digital-community/figmas-new-grid-auto-layout-what-it-does-and-doesnt-yet-do/)
- [Figma Auto Layout: Design with Flexbox - Fancy Framework](https://fancyframework.com/doc/figma-auto-layout-design-with-flexbox/)
- [The CSS behind Figma - Ahmad Shadeed](https://ishadeed.com/article/figma-css/)

### Figma MCP Integration
- [Guide to the Figma MCP server - Figma Learn](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)
- [Figma MCP Server Tested: Figma to Code in 2026 - AIM Research](https://research.aimultiple.com/figma-to-code/)
- [Design Systems And AI: Why MCP Servers Are The Unlock - Figma Blog](https://www.figma.com/blog/design-systems-ai-mcp/)
- [The Complete Guide to Figma's MCP Integration - Medium](https://garimadua.medium.com/the-complete-guide-to-figmas-mcp-integration-from-design-to-code-7e20d792b053)

### Pixel-Perfect Implementation
- [The Way to Figma MCP Pixel-Perfect Code Generation for React + Tailwind - Medium](https://medium.com/@reuvenaor85/the-way-to-figma-mcp-pixel-perfect-code-generation-for-react-tailwind-1623fd5383b8)
- [Tips and Techniques for Pixel Perfect Figma to Tailwind CSS Conversions - Epic Web Dev](https://www.epicweb.dev/tips-and-techniques-for-pixel-perfect-figma-to-tailwind-css-conversions)
- [The State Of Pixel Perfection - Ahmad Shadeed](https://ishadeed.com/article/pixel-perfection/)

### Component Library Versioning
- [Design system versioning: single library or individual components? - Brad Frost](https://bradfrost.com/blog/post/design-system-versioning-single-library-or-individual-components/)
- [Best Practices for Component Versioning in React - Antler Digital](https://antler.digital/blog/best-practices-for-component-versioning-in-react)

### Responsive Design
- [Create a responsive component that automatically adapts to each breakpoint - Figma Learn](https://help.figma.com/hc/en-us/articles/31242826664983-Create-a-responsive-component-that-automatically-adapts-to-each-breakpoint)
- [Breakpoints with Anima: From Figma design to Responsive Website - Anima Blog](https://www.animaapp.com/blog/design-to-code/breakpoints-with-anima-from-figma-design-to-responsive-website/)

### Vercel Deployment & Testing
- [Working with Figma and custom design systems in v0 - Vercel](https://vercel.com/blog/working-with-figma-and-custom-design-systems-in-v0)
- [Regression Testing Strategy for Vercel Preview Deployments - Autonoma AI](https://www.getautonoma.com/blog/regression-testing-vercel-preview-deployments)

### Technical Debt & Maintenance
- [Technical debt: a strategic guide for 2026 - Monday.com](https://monday.com/blog/rnd/technical-debt/)
- [What is Tech Debt? Signs & How to Effectively Manage It - Atlassian](https://www.atlassian.com/agile/software-development/technical-debt)

### Accessibility
- [How to make Accessible Design Systems - Medium](https://a11ykat.medium.com/how-to-make-accessible-design-systems-d54317396fd6)
- [The Future of Design Systems Is Accessible - Figma Blog](https://www.figma.com/blog/the-future-of-design-systems-is-accessible/)
