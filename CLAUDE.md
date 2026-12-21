# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Cetec-ERP Design System - a React component library built with TypeScript, Panda CSS, and Vite. Components are bundled for distribution via NPM and documented with Storybook.

## Development Commands

```bash
# Development
npm run dev                 # Start Vite dev server with Panda CSS watch mode
npm run storybook           # Start Storybook on port 6006

# Building
npm run build               # Run Panda codegen + Vite build for distribution
npm run storybook:build     # Build Storybook for deployment

# Code Quality
npm run lint                # Run ESLint
npm run prepare             # Run Panda CSS codegen (runs automatically on install)

# Icon Generation
npm run generate-sprite     # Generate the SVG sprite from src/utils/svgsSource/

# MCP
npm run panda-mcp           # Run local Panda CSS MCP server to expose the design system to AI tools
```

## Repo Organization

Repository planning and standards docs should follow these paths:

- Active plan files belong in `plans/`
- Completed plan files belong in `plans/complete/`
- Standards documents belong in `standards/`
- Figma-specific standards belong in `standards/figma/`

If a plan or standards document is created in the repo root or another ad hoc folder, move it to the correct location instead of leaving it there.

## Figma MCP Integration

When working across this repo and Figma, treat the repo as the source of truth. If code and Figma disagree, prefer the code unless the user explicitly asks for a drift audit.

- Relevant Figma files live in the "Cetec Design System" project: `https://www.figma.com/files/team/1398315283038910767/project/258973630?fuid=1425146119342731304`
- For write operations, require the exact Figma file URL or node ID before making changes.
- Search existing Figma variables, styles, and components before creating new ones.
- Always load the `figma-use` skill before any `use_figma` call.
- For design-system build or sync workflows, pair `figma-use` with `figma-generate-library`.
- For Code Connect mapping work, use `figma-code-connect`.
- For new, beta, or unfamiliar Figma features, check the official Figma Help Center or developer docs before implementing. Do not infer feature behavior from adjacent APIs.
- Verify that the feature is actually supported by the current MCP or Plugin API surface before building around it. If native support is missing, say so plainly instead of approximating it and presenting the workaround as the real feature.
- Keep naming, token hierarchy, variants, and light/dark behavior aligned with this repo.

### Panda CSS Design System

The design system is built on **Panda CSS** with a strict tokens-first approach:

- **Tokens**: Primitive design tokens defined in `src/styles/primitives/`
- **Semantic Tokens**: Theme-specific tokens in `src/styles/semantics/` (aliases for light/dark themes)
- **Recipes**: Component style variants in `src/recipes/` (ex: button, input, text, etc.) - use these instead of ad-hoc CSS
- **Slot Recipes**: Multi-part component recipes (ex: checkbox, radio, tooltip, menu)
- **Conditions**: Custom responsive and state conditions in `src/styles/utilities/conditions.ts`

#### Panda CSS Configuration

- **Config files**: `panda.config.ts` (project config) and `src/cetec-preset.ts` (preset for consumers, published as `cetec-design-system/preset`)
- **Output**: Generated to `src/styled-system/` directory (gitignored)
- **Import map**: `@styled-system` alias for generated utilities
- **Strict tokens**: `strictTokens: true` enforces token-only usage (no hard-coded values)
- **Prefix**: `cetec` prefix on generated CSS classes

#### Custom Patterns

- **icon**: Pattern for sizing icons consistently via tokens
- **container**: Page container with responsive padding

### Component Architecture

Components follow these patterns:

1. **Location**: `src/components/[ComponentName]/`
2. **Structure**:
   - `ComponentName.tsx` - Main component implementation
   - `index.tsx` - Public exports
   - `ComponentName.stories.tsx` - Storybook documentation

3. **Implementation patterns**:
   - Function components only (React 19)
   - TypeScript strict mode with typed props
   - Recipe-based styling via Panda CSS (no inline styles or hard-coded values)
   - Export from `src/index.ts` for package consumers

### Fonts

- **Source**: `src/styles/font-imports.css` (bare `@fontsource-variable/*` paths, resolved by Vite in development)
- **Build**: `tools/build-fonts.mjs` copies the `.woff2` files and their OFL licenses to `dist/fonts/` and writes `dist/fonts.css` with relative paths
- **Consumers**: `import 'cetec-design-system/fonts.css'`; the `@fontsource-variable/*` packages are devDependencies only

### Icon System

Icons are managed as an SVG sprite system:

- **Source**: Add new icon SVG files to `src/utils/svgsSource/`
- **Generation**: `npm run generate-sprite` creates sprite files
- **Usage**: `<Icon name="iconName" />` component references sprite symbols
- **Sizing**: Defaults to `24` but you can pass in other `numericSizes`

### Theme System

- **Provider**: `ThemeProvider` from `src/system/context/ThemeProvider.tsx` wraps the app
- **Themes**: Defined as Panda CSS conditions (light/dark modes)
- **Switcher**: `ThemeSwitcher` component for toggling themes
- **Implementation**: Uses data attributes and CSS conditions for theme switching

### Build & Distribution

- **Entry**: `src/index.ts` exports all public components
- **Format**: ES modules only (`"type": "module"`)
- **Output**: `dist/index.js` (main bundle) and `dist/preset.js` (build-time preset)
- **Types**: Generated via `vite-plugin-dts` to `dist/types/`
- **Styles**: Prebuilt Panda CSS output ships as `dist/styles.css` (`cetec-design-system/styles.css`); `src/styled-system/` is not distributed
- **Print kit**: `tools/build-print.mjs` writes `dist/print.css`, `dist/print-classes.json`, and `dist/print-fixtures/` for the Go print helper. Print recipes are listed in `src/print/printRecipes.ts`, and each one needs a fixture file beside it in `src/recipes/`. See the README section "Printed documents"
- **Externals**: React and React-DOM are peer dependencies (not bundled)

### Path Aliases

- `~` → `./src`
- `@styled-system` → `./src/styled-system`

## Code Style & Conventions

### Panda CSS Rules

- **Tokens-first**: All colors, spacing, radii, typography via design tokens (no hard-coded hex/px values)
- **Recipes over ad-hoc CSS**: Use existing recipes for components; create new recipes for repeated patterns
- **Responsive by default**: Use breakpoints AND container queries
- **Semantic HTML + baseline a11y**: Choose correct elements, visible focus, labels/focus management
- **Flat selectors**: Prefer utilities/patterns over deep nesting

### TypeScript + React Rules

- **Semantic first**: Pick correct HTML element before styling; ARIA only to fill semantic gaps
- **Baseline a11y**: Visible focus, label-control associations, keyboard paths, motion-reduce support
- **Strict TypeScript**: No ambient `any`; isolate escapes with TODO comments
- **Composition > prop soup**: Small components that compose; avoid mega-props
- **Function components only**: Hooks for state/effects; no legacy lifecycles
- **Controlled vs uncontrolled**: Prefer controlled state when the UI needs React to own the current value. Use uncontrolled entrypoints when the browser can own the value safely, especially for native inputs and binary controls (`Checkbox`, `Radio`, `Toggle`) and for group/value components that expose `defaultChecked`, `defaultValue`, or `defaultOpen`.
- **Props typing**: Compose public props from `Omit<BoxProps, keyof VariantProps>` and the recipe variant props. Use named type imports from `react`, not `React.` namespace types. See `standards/components/prop-type-convention.md`.

### Git Conventions

- **Commit format**: Conventional commits `type(scope): summary`
- **Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `revert`
- **Branch naming**: `feat/<area>-<slug>`, `fix/<area>-<slug>`, `chore/<area>-<slug>`
- **PR Titles**: Must follow our defined format for Auto release automation:

> Conventional Commits Spec for PR Titles
> PR titles should adhere to the following format:
>
> type(scope): summary
>
> Examples:
> fix(patch): keep a menu closed when its trigger is aria-disabled
> feat(minor): add thumbs-up and thumbs-down icons
> test(component): cover the split button menu reset
> refactor(major): rename the size prop on Button
>
> The summary starts with a lowercase letter.
> Do not add '!' before the colon. The title check rejects it.
> For a breaking change, use the "major" scope. It sets the "major" label,
> which is the only thing the release reads. Describe the break in the PR body.
>
> Valid types are:
> "feat" - new feature
> "fix" - bug fix
> "docs" - documentation only changes
> "style" - purely CSS/formatting changes
> "refactor" - neither fixes a bug nor adds a feature
> "perf" - code change to improve performance
> "test" - creating/deleting/changing tests only
> "build" - changes affecting build process or changes to external dependencies
> "ci" - changes to ci setup
> "chore" - small changes that don't apply to other types
> "revert" - reverting a commit
>
> Valid Scopes:
> "major", "minor", "patch" - publish a release of that size when the PR merges
> "component" - a change to a component that does not release, such as a test or a story
> "new", "change" - also allowed, no release
> "ticket" - fix pertaining to a ticket
> "config" - changes to a config setting (add/remove/delete)
> "script" - customer specific scripts that don't affect the greater codebase
> "cypress" - pertaining to cypress tests only
>
> A docs-only or Storybook-only PR uses no release scope, for example
> docs(component): add the localization docs page.

## Release Process

This project uses **Auto** for automated releases:

- **Trigger**: Every push to `main` runs the release workflow
- **Main branch**: `main` is the release branch
- **Merge strategy**: Release resolution assumes squash merges and reads the PR number from the squash commit title when possible
- **Publishing behavior**: A merged PR with a `major`, `minor`, or `patch` label publishes a stable release to npm's `latest` dist-tag. There is no prerelease path.
- **npm login**: npm accepts publishes from `release.yml` by checking the workflow's GitHub identity token (`id-token: write`). No npm token is stored. Do not add `NPM_TOKEN` back, and keep `setRcToken: false` in `.autorc`.
- **Version source of truth**: The workflow takes the highest published npm version, drops any prerelease suffix, and applies the PR's bump (`4.15.0-0` + `minor` = `4.16.0`). `package.json` is only a fallback when there is no published history yet
- **Never add `--prerelease`** to `auto shipit`: Auto then recalculates the version and ignores `--use-version`
- **Version format**: No `v` prefix (e.g., `4.16.0`)
- **Automatic labels**: The `Lint PR` workflow syncs labels from the PR title. The type sets the type label (`feat`, `fix`, and so on). The scope `major`, `minor`, or `patch` sets the release label. Change the title to change the labels.
- **Check before you merge**: A PR with no `major`, `minor`, or `patch` label publishes nothing. If the label is missing, add it by hand. If a PR merged without it, run `git fetch origin main` (stop if it fails), then check what merged since and what npm already has before you run `gh workflow run release.yml -f pr_number=<n>`. The manual run checks out the current `main`, so it publishes every later change under that PR's bump. See `.agents/skills/ds-pr/SKILL.md` § 5.
- **Labels**: Defined in `.autorc` for changelog generation (💥 Breaking Change, 🚀 Enhancement, 🐛 Bug Fix, etc.)
- **CHANGELOG**: Auto-generated in `CHANGELOG.md`

## Consumer Integration

Projects consuming this design system must:

1. Import the prebuilt stylesheet at the project root: `import "cetec-design-system/styles.css"`
2. Import components: `import { Button, Text } from "cetec-design-system"`
3. Load the icon sprite from `cetec-design-system/sprite.svg`
4. Wrap app with `<ThemeProvider>` for theme support
5. Optional: to generate their own Panda CSS, use the preset from `cetec-design-system/preset` and configure `include` paths in their `panda.config.ts`

## Working with This Codebase

### Adding a New Component

1. Create directory: `src/components/[ComponentName]/`
2. Create recipe in `src/recipes/[componentname].ts` with variants
3. Export the recipe from `src/recipes/recipes-regular.ts` or, for a slot recipe, `src/recipes/recipes-slot.ts`
4. Both files are registered automatically through the preset (`src/cetec-preset.ts`); no manual registration is needed
5. Run `npm run prepare` to regenerate Panda CSS types
6. Implement component using the recipe
7. Create Storybook stories, including uncontrolled examples when the API supports them
8. Export from `src/index.ts`
9. Add JSDoc to each public export and run `npm run check:jsdoc:strict` (`standards/components/jsdoc-documentation.md`)
10. Read built-in text from `useLocale().labels` (`standards/components/localized-text.md`)
11. For new public API, add a `Docs / <Topic>` page in `src/storybook/docs/`

### Modifying Design Tokens

1. Edit the relevant file in `src/styles/primitives/` or `src/styles/semantics/`
2. Run `npm run prepare` to regenerate Panda CSS
3. Update affected components if breaking changes

### Adding Icons

1. Add SVG file to `src/utils/svgsSource/`
2. Add `src/utils/svgsMetadata/<name>.json` with `aliases`, `tags`, `category`, and `deprecated`
3. Run `npm run generate-sprite` and confirm it reports that all icons have metadata
4. Update the icon catalog baselines in Docker: `npm run test:visual:docker:update -- src/components/Icon`
5. Use new icon with `<Icon name="newIconName" />`

## Important Files

- `panda.config.ts` - Panda CSS configuration (tokens, recipes, conditions)
- `vite.config.ts` - Vite build configuration
- `src/index.ts` - Public API exports
- `src/styles/` - Design tokens and global styles
- `src/recipes/` - Component style recipes
- `.autorc` - Auto release configuration
- `standards/` - Development guidelines and conventions
