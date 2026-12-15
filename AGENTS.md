# AGENTS.md

This file provides guidance to AI coding agents when working with the Cetec-ERP Design System codebase.

## Project Overview

React component library built with TypeScript, Panda CSS, and Vite. Components are bundled for NPM distribution and documented with Storybook.

## Build/Lint/Test Commands

```bash
# Development
npm run dev                  # Start Vite dev server + Panda CSS watch mode
npm run storybook           # Start Storybook on port 6006

# Building
npm run build               # Run Panda codegen + Vite build for distribution
npm run storybook:build     # Build Storybook for deployment

# Code Quality
npm run lint                # Run ESLint on all files
npm run lint:fix            # Run ESLint with autofix
npm run typecheck           # Run TypeScript type checking
npm run validate            # Run lint + typecheck
npm run validate:full       # Run validate + production build
npm test                    # Run every story as a test (Vitest + Playwright Chromium)
npm run test:visual         # Same, plus a light and a dark image snapshot of each story
npm run doctor              # Run react-doctor + storybook doctor
npm run prepare             # Run Panda CSS codegen (auto-runs on install)

# Icon Generation
npm run generate-sprite     # Generate the SVG sprite from src/utils/svgsSource/

# MCP
npm run panda-mcp           # Run local Panda CSS MCP server to expose the design system to AI tools
```

**Tests:** every story is a test. `npm test` renders each story in headless Chromium and runs its `play` function (Storybook's Vitest addon). First run on a machine: `npx playwright install chromium`. Run one file with `npm test -- src/components/Toast`.

- A11y checks run but do not fail the suite yet (`a11y.test: 'todo'` in `.storybook/preview.tsx`).
- In CI, a PR runs only the stories affected by its changed files. A change to tokens, recipes, `panda.config.ts`, `.storybook/`, or dependencies runs the full suite, because styles reach components through generated code that `--changed` cannot follow.
  **Visual tests:** `npm run test:visual` compares a light and a dark screenshot of every story with the baselines in `__vis__/linux/__baselines__/`.

- **Baselines come only from the Playwright Docker image** (`mcr.microsoft.com/playwright`, tag matching the Playwright version in `package-lock.json`). CI runs the visual tests in the same image. Never commit images made by a plain Mac run: fonts render differently, and those runs write to `__vis__/local/`, which git ignores.
- **Before you push a visual change,** start Docker Desktop and run `npm run test:visual:docker:update -- <paths>` for the stories you changed, or with no paths to regenerate every baseline. Review the images in `__vis__/linux/__baselines__/` and commit them with the code. `npm run test:visual:docker` compares without updating.
- **Backup path:** add the `update-visual-baselines` label to the PR. The workflow uploads a `visual-baselines` artifact. Review the images, then `gh run download <run-id> -n visual-baselines -D __vis__/linux/__baselines__` and commit them. The workflow does not push, because a push by the Actions token starts no CI.
- **When Playwright is upgraded,** change the image tag in `.github/workflows/ci-test.yml` and `.github/workflows/update-visual-baselines.yml` in the same PR, and regenerate every baseline. The Docker script refuses to run while they disagree.
- **After a full update,** commit only the images for stories you changed. A full update also rewrites some images with small pixel noise. Those pass compare within tolerance, so restore them with `git restore`.
- **When the `Visual tests` check fails,** download its `visual-diffs` artifact to see the changed pixels.
- The visual setup freezes `Date` at 2026-01-14 12:00, settles animations, and waits for fonts and icons before each screenshot (`.storybook/vitest.visual.setup.ts`).
- Opt a story out with `tags: ['!snapshot']`, and say why in a comment.

- In `play` functions, wait for state that React commits after an event: `await waitFor(() => expect(...))`, or `findBy*` instead of `getBy*`. A check right after `focus()` or a key press can run before the commit.

## Canonical Standards

The canonical standards set is in `standards/`.

- `standards/components/`
- `standards/figma/`
- `standards/recipes/`
- `standards/lint/`
- `standards/index.yml`

Use these files as the source of truth for component, recipe, and lint conventions.

Built-in text that a component renders or announces must come from `LocaleProvider` labels. Follow `standards/components/localized-text.md`.

## Repo Organization

Repository planning and standards docs should follow these paths:

- Active plan files belong in `plans/`
- Completed plan files belong in `plans/complete/`
- Standards documents belong in `standards/`
- Figma-specific standards belong in `standards/figma/`

If a plan or standards document is created in the repo root or another ad hoc folder, move it to the correct location instead of leaving it there.

## Figma MCP Integration

Use this repo's code as the source of truth when syncing to Figma. If code and Figma disagree, update Figma unless the user explicitly asks for a drift report.

- Relevant Figma files live in the "Cetec Design System" project: `https://www.figma.com/files/team/1398315283038910767/project/258973630?fuid=1425146119342731304`
- For write operations, get the exact Figma file URL or node ID before making changes. Project-level browsing is not enough to target writes safely.
- Search existing Figma components, variables, and styles before creating new ones.
- For `use_figma` writes, always load the `figma-use` skill first. Do not call `use_figma` cold.
- For multi-step design-system creation or sync work, pair `figma-use` with `figma-generate-library`.
- For Code Connect mapping work, use `figma-code-connect`.
- For new, beta, or unfamiliar Figma features, check the official Figma Help Center or developer docs before implementing. Do not infer feature behavior from adjacent APIs.
- Verify that the feature is actually supported by the current MCP or Plugin API surface before building around it. If native support is missing, say so plainly instead of approximating it and presenting the workaround as the real feature.
- Prefer existing library assets over rebuilding duplicates.
- Preserve the repo's naming, token hierarchy, variant structure, and light/dark behavior in Figma.

## Linting

Full linting standards and rule reference: `docs/standards/linting.md`.

### Inline ignore

When a cetec lint rule must be suppressed for a legitimate reason, use a
`validate-ignore` comment rather than `eslint-disable`. This keeps suppressions
auditable and rule-specific.

```tsx
// validate-ignore: rule-name — reason
<Element offendingProp="value" />

<Element
  // validate-ignore: rule-name — reason
  offendingProp="value"
/>
```

Multiple rules can be comma-separated:

```tsx
// validate-ignore: no-pixel-units, no-inline-style-prop — third-party constraint
```

See `docs/standards/linting.md` for the full rule list and more examples.

## Code Style & Conventions

### Imports

**Order:** External packages → React → Panda CSS → Internal components → Utils

```tsx
import { FC, ReactNode } from 'react';
import { cx } from '@styled-system/css';
import { Box, type BoxProps } from '~/components/Box';
import { button, type ButtonVariantProps } from '@styled-system/recipes';
import { splitProps } from '~/utils/splitProps';
```

**Path Aliases:**

- `~/*` → `./src/*` (internal imports)
- `@styled-system/*` → `./src/styled-system/*` (Panda CSS generated)

**Type Imports:** Use `type` keyword for type-only imports when mixing with value imports:

```tsx
import { button, type ButtonVariantProps } from '@styled-system/recipes';
```

### Formatting (Prettier)

- **Tabs:** 2 spaces (no tabs)
- **Semicolons:** Always
- **Quotes:** Single quotes
- **Trailing commas:** Always
- **Line width:** 80 characters
- **Enforced via ESLint:** Prettier rules run as ESLint errors

### TypeScript

**Strict mode enabled** with additional strictness:

- `noUncheckedIndexedAccess: true` - Array access returns `T | undefined`
- `noUnusedLocals: true` - No unused variables
- `noUnusedParameters: true` - No unused function parameters
- `noFallthroughCasesInSwitch: true` - Explicit breaks in switches
- `noUncheckedSideEffectImports: true` - Side-effect imports must be explicit

**Component Props Pattern:**

```tsx
export type ComponentProps = BoxProps &
  VariantProps & {
    customProp?: string;
    required: string;
  };

export const Component: FC<ComponentProps> = ({ required, ...props }) => {
  // Implementation
};
```

**Type Composition:** Extend base types, use `Omit` for conflicts:

```tsx
export type CheckboxProps = Omit<BoxProps, keyof CheckboxVariantProps> &
  CheckboxVariantProps & {
    name: string;
  };
```

### React Conventions

**Function Components Only:** No class components, use hooks for state/effects

**Controlled vs Uncontrolled:** Prefer controlled state when the UI needs React to own the current value. Use uncontrolled entrypoints when the browser can own the value safely, especially for native inputs and binary controls (`Checkbox`, `Radio`, `Toggle`) and for group/value components that expose `defaultChecked`, `defaultValue`, or `defaultOpen`.

**Accessibility Baseline:**

- Use semantic HTML elements first (button, input, label)
- Add ARIA attributes when needed: `aria-label`, `aria-disabled`, `aria-checked`
- Ensure keyboard navigation works
- Visible focus states (handled by Panda recipes)

**Component Structure:**

```tsx
export const Component: FC<ComponentProps> = ({
  variant,
  size,
  children,
  ...props
}) => {
  const [className, otherProps] = splitProps(props);

  return (
    <Box
      as="element"
      className={cx(recipe({ variant, size }), className)}
      {...otherProps}
    >
      {children}
    </Box>
  );
};
```

### Panda CSS Rules

**CRITICAL: Tokens-First Approach**

- **NO hard-coded values:** No hex colors, px values, or magic numbers
- **Use design tokens:** Primitive tokens live in `src/styles/primitives/` and semantic tokens live in `src/styles/semantics/`
- **strictTokens: true** enforces this at build time

**Styling Priority:**

1. **Recipes first:** Use existing recipes from `src/recipes/` for components
2. **Create new recipes:** For repeated patterns (not ad-hoc CSS)
3. **Panda utilities:** Use `css()` or `styled()` for one-offs
4. **Never inline styles:** No `style={{}}` prop

**Recipe Pattern:**

```tsx
// src/recipes/componentname.ts
import { defineRecipe } from '@pandacss/dev';

export const componentRecipe = defineRecipe({
  className: 'component',
  jsx: ['Component'],
  base: {
    position: 'relative',
    fontFamily: 'body',
    fontSize: '16',
    borderRadius: '4',
  },
  variants: {
    variant: {
      primary: {
        bg: { base: 'slate.90', _dark: 'slate.5' },
        color: { base: 'slate.0', _dark: 'slate.90' },
      },
    },
    size: {
      medium: { py: '3', px: '10' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'medium',
  },
});
```

**Theme Conditions:** Use `{ base: 'value', _dark: 'value' }` for theme-aware styles

**Slot Recipes:** For multi-part components (checkbox, radio, tooltip, menu) - export them from `src/recipes/recipes-slot.ts`; the preset (`src/cetec-preset.ts`) registers them

### Naming Conventions

**Files:** PascalCase for components: `Button.tsx`, `Button.stories.tsx`

**Recipes:** camelCase with "Recipe" suffix: `buttonRecipe`, `checkboxRecipe`

**Exports:** Named exports only (no default exports except in component files)

```tsx
export { Button } from './components/Button';
export { buttonRecipe } from './recipes/button';
```

### Error Handling

**TypeScript strictness** catches most errors at compile time

**No try-catch unless necessary:** Let errors bubble up to error boundaries

**Runtime validation:** Use TypeScript types + PropTypes if needed for consumer DX

## Component Development Workflow

### Storybook Documentation Strategy

- **Public primitive stories first:** Use primitive component names as Storybook entry points for controls (`Checkbox`, `Radio`, `Toggle`) instead of only wrapper entries.
- **Wrapper guidance inside primitive stories:** Demonstrate `CheckboxInput`, `RadioInput`, and `ToggleInput` usage inside those primitive stories to teach composition patterns, and show both controlled and uncontrolled examples where the API supports both.
- **Static-safe examples:** When a component supports `defaultChecked`, `defaultValue`, or `defaultOpen`, include at least one story that exercises the uncontrolled path so consumers can see what works without hydration.
- **Beginner-first story structure:** Each component story should explain when to use it, when not to use it, include a minimal copy-paste snippet, and include at least one realistic app example.
- **Accessibility is explicit:** Add keyboard and labeling examples in stories for interactive components.
- **Foundations are visible:** `Box` should have a dedicated story because it is a frequently used primitive; link it to Panda layout/pattern docs.
- **Patterns docs:** Document Panda native patterns in a single docs page and cross-link relevant component stories.
- **Legacy components:** Do not create or expand Storybook coverage for `MenuLegacy`.

### Adding a New Component

1. **Create directory:** `src/components/[ComponentName]/`
2. **Create recipe:** `src/recipes/[componentname].ts` with variants
3. **Export recipe:** Add to `src/recipes/recipes-regular.ts`, or `src/recipes/recipes-slot.ts` for a slot recipe
4. **Registration:** Automatic through the preset (`src/cetec-preset.ts`); no manual step
5. **Run codegen:** `npm run prepare` to regenerate Panda CSS types
6. **Implement component:** `src/components/[ComponentName]/ComponentName.tsx`
7. **Create stories:** `src/components/[ComponentName]/ComponentName.stories.tsx`
8. **Export from index:** Add to `src/index.ts`
9. **Add JSDoc:** Document each public export and run `npm run check:jsdoc:strict` (`standards/components/jsdoc-documentation.md`)
10. **Localize text:** Read built-in text from `useLocale().labels` (`standards/components/localized-text.md`)
11. **Add a docs page:** For new public API, add a `Docs / <Topic>` page in `src/storybook/docs/`

### Modifying Design Tokens

1. Edit the relevant file in `src/styles/primitives/` or `src/styles/semantics/`
2. Run `npm run prepare` to regenerate Panda CSS
3. Update affected components if breaking changes

### Adding Icons

1. Add SVG file to `src/utils/svgsSource/`
2. Add `src/utils/svgsMetadata/<name>.json` with `aliases`, `tags`, `category`, and `deprecated`
3. Run `npm run generate-sprite` and confirm it reports that all icons have metadata
4. Update the icon catalog baselines in Docker: `npm run test:visual:docker:update -- src/components/Icon`
5. Use new icon: `<Icon name="newIconName" />`

## Git Conventions

**Commit Format:** Conventional commits: `type(scope): summary`

**Types:** feat, fix, docs, style, refactor, perf, test, chore, build, ci, revert

**Branch Naming:** `feat/<area>-<slug>`, `fix/<area>-<slug>`, `chore/<area>-<slug>`

**PR Title Format:** Must follow conventional commits for Auto release:

```
type(scope): summary
```

**Valid Scopes:** major, minor, patch, component, new, change, ticket, config, script, cypress

**Release scope:** `major`, `minor`, or `patch` publishes that release when the PR merges. The `Lint PR` workflow sets the matching label from the title. Check that the label is on the PR before you merge. Docs-only and Storybook-only PRs use no release scope, for example `docs(component): ...`.

**Summary:** Start with a lowercase letter.

**Breaking Changes:** Use the `major` scope. It sets the `major` label, which is the only thing the release reads. Describe the break in the PR body for reviewers. Do not add `!` before the colon. The title check rejects it.

## Distribution & Build

**Entry:** `src/index.ts` exports all public components

**Format:** ES modules only (`"type": "module"`)

**Output:** `dist/index.js` (main bundle) and `dist/preset.js` (build-time preset)

**Types:** Generated via `vite-plugin-dts` to `dist/types/`

**Externals:** React and React-DOM are peer dependencies (not bundled)

**Panda CSS:** Prebuilt output ships as `dist/styles.css`; `src/styled-system/` is not distributed

**Print kit:** `tools/build-print.mjs` writes `dist/print.css`, `dist/print-classes.json`, and `dist/print-fixtures/` for the Go print helper. Print recipes are listed in `src/print/printRecipes.ts`, and each one needs a fixture file beside it in `src/recipes/`. See the README section "Printed documents"
