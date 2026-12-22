---
name: ds-component
description: >-
  Gives the steps and rules to add or change a component, recipe, token, or
  icon in this design system. Covers exports, JSDoc, localized text, stories,
  the Docs page for new public API, and a review checklist for behavior.
  Use when you build or change anything under src/components, src/recipes,
  src/styles, or src/utils/svgsSource.
---

# ds-component

Read the standard for each part you touch. The standards in `standards/` are
the source. This skill gives the order of work and the rules that are easy to
miss.

## 1. Before you start

- Find what exists. Search `src/components/` and `src/recipes/` for a
  component or recipe that already does the job. Extend it before you add a
  new one.
- Match the sibling components. A new trigger, divider, icon color, or open
  state behaves the same way as the nearest existing component. For example,
  a menu button rotates its icon on open in the same way that `Select` does.
- Keep the React code and its recipe together. A component in this package
  must work on its own, with the props a consumer needs. Do not leave its
  styles or behavior in the consumer app.
- Start from `origin/main` on a new branch. See the `ds-pr` skill.

## 2. Add a component

1. Create `src/components/<Name>/`.
2. Create the recipe in `src/recipes/<name>.ts` with a camelCase file name.
   Name the export with a `Recipe` suffix, such as `menuButtonRecipe`. Use
   only tokens. See `standards/recipes/naming-registration.md` and
   `standards/recipes/token-only-styling.md`.
3. Export the recipe from `src/recipes/recipes-regular.ts`, or from
   `src/recipes/recipes-slot.ts` for a slot recipe. The preset registers it.
4. Run `npm run prepare` to regenerate `src/styled-system/`.
5. Write the component in `src/components/<Name>/<Name>.tsx`:
   - Render through `Box`. Merge class names with `cx(generated, className)`.
     See `standards/components/polymorphic-box.md`.
   - Type props as `Omit<BoxProps, keyof <Name>VariantProps> &
<Name>VariantProps & { ... }`. See
     `standards/components/prop-type-convention.md`.
   - Use controlled state first. Add `default*` props where they match native
     behavior. See `standards/components/controlled-state.md`.
   - Overlays use the shared Floating UI core. See
     `standards/components/floating-ui-integration.md`.
6. Get every built-in string from the locale labels. See section 5.
7. Write stories in `src/components/<Name>/<Name>.stories.tsx`. See section 6.
8. Export the component and its `Props` type from `src/index.ts`. See
   section 4.
9. Add JSDoc to every public export. See section 4.
10. Add a Docs page if the change adds public API. See section 7.
11. Run the checks in the `ds-verify` skill.

## 3. Change a recipe or a token

- Edit tokens in `src/styles/primitives/` or `src/styles/semantics/`.
- Run `npm run prepare` after each token or recipe change.
- Use `{ base: '...', _dark: '...' }` when light and dark differ. Check both
  modes in Storybook.
- Do not use `compoundVariants` in a recipe that takes conditional values.
  See `standards/recipes/conditional-variants.md`.
- When a component picks a variant at runtime (`variant={value}`), add the
  variant to `recipeOverrides` in `panda.config.ts`. Panda reads only literal
  values in source.
- A token or recipe change runs the full Storybook suite in CI and can change
  many baselines. Plan for that.
- Read [references/token-recipe-traps.md](references/token-recipe-traps.md)
  before you change a recipe.

## 4. Public API: exports and JSDoc

- Export each public component and its `Props` type from `src/index.ts`. Use
  named exports only.
- Do not export a runtime value as type-only.
- Export hooks and helpers from their own module, not from a `.tsx` barrel.
- Removing or renaming an export, prop, or token is a breaking change. Use the
  `major` scope (see `ds-pr`).
- Add JSDoc to every root export. Include an `@example` in a fenced `tsx`
  block, `@default` for each default, and `@deprecated` with the replacement
  where it applies. See `standards/components/jsdoc-documentation.md`.
- Run `npm run check:jsdoc:strict`. CI does not block on it, so you must run
  it.
- After an export change, run `npm run build`. Then read
  `dist/types/index.d.ts` and confirm the new names are there.

## 5. Localized text

The `i18next/no-literal-string` rule fails on a literal string in
`src/components/**/*.tsx`.

- Read built-in text from `useLocale().labels`.
- Add each key to `LocaleLabels` and `defaultLocaleLabels` in
  `src/system/context/locale-labels.ts`.
- Write a label that takes values as a function.
- When a component takes a label prop, default it to the provider label.
- For a function key, add a sample to `functionLabels` in
  `src/storybook/docs/localization.mdx`.
- For the first keys of a component, add a story to
  `LocaleProvider.stories.tsx`.

See `standards/components/localized-text.md`.

## 6. Stories

See `standards/components/storybook-conventions.md`. The rules people miss
most:

- Type the meta with `satisfies Meta<typeof Component>`.
- Use Panda layout props, not inline `style`.
- Add at least one realistic `Ex: ...` story that shows the component in use.
- Name a test story `Test: ...`. Tag it `tags: ['!dev', '!autodocs']` so it
  does not show in the Storybook sidebar or docs, and add a comment that says
  what it tests. Add `'!snapshot'` when it repeats another story's image.
- Give a story that opens an overlay by default `tags: ['!autodocs']`.
- Show each variant in light and dark modes.
- Do not copy an existing component into a new story group. Import it, and
  say in the story which component it is.
- Do not add stories for `MenuLegacy`.

## 7. Docs page for new public API

A new public component, hook, provider, or pattern gets a page under
`src/storybook/docs/`. Stories show the parts. The Docs page explains how
they fit together.

```mdx
import { Meta } from '@storybook/addon-docs/blocks';

<Meta title="Docs / <Topic>" />

# <Topic>

What it is, when to use it, and when not to.
A short example.
How it works with the components it depends on.
```

Use `src/storybook/docs/localization.mdx` as the model.

## 8. Icons

Icons have their own pipeline: a source SVG, a metadata file, a generated
sprite, and a catalog baseline. Follow
[references/icons.md](references/icons.md).

## 9. Before review

Check the behavior list in
[references/review-checklist.md](references/review-checklist.md). Reviewers
ask about these items most.
