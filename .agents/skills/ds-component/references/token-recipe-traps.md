# Token and recipe traps

These rules come from bugs that passed lint and type checks.

## Values the type check does not catch

- `strictTokens` checks utility props in components. It does not check values
  inside recipes. A typo in a recipe value can reach the CSS.
- Panda adds `px` to a bare number. A unitless value you meant as a ratio,
  such as a line height, can become a pixel value.
- Panda writes an unknown keyword as it is. The browser then drops the rule.
- After a recipe change, run `npm run build` and search `dist/styles.css` for
  the property you changed. Confirm the value is what you meant.

## Line height

- `lineHeight` tokens are `calc()` values that depend on the font size. Set
  the line height in the same rule as the font size.

## Specificity

- A utility prop on the component beats a recipe rule. Do not fight this with
  `!important`. Lint bans it.
- To change a style in one state, use a condition such as `_hidden`,
  `_disabled`, or `_open` in the recipe.

## Runtime variants

- Panda reads variant values from source text only. It finds
  `size="sm"`, but not `size={size}`.
- Storybook and the package build set `PANDA_STATIC=true`, which emits every
  variant of a recipe with no entry in `recipeOverrides`. For a recipe with an
  entry, the entry replaces the wildcard, so only the variants it lists are
  emitted. Tooltip lists only `size`, for example, so `hasTitle` is not
  guaranteed. Check the generated CSS for a runtime variant on such a recipe.
  The tests do not set `PANDA_STATIC`. A missing variant can work in
  Storybook and fail in a test or in a consumer app.
- When a component picks a variant at runtime, add it to `recipeOverrides` in
  `panda.config.ts`.
- Do not declare `staticCss` inside a recipe file.

## Lint suppressions

- Use `// validate-ignore: <rule> — <reason>` instead of `eslint-disable`.
- `cetec/use-correct-conditional-variant-type` does not read
  `validate-ignore`. For that rule only, use
  `// eslint-disable-next-line cetec/use-correct-conditional-variant-type -- <reason>`.

## Hover in tests

- `userEvent.hover` does not set the CSS `:hover` state. To show a hover
  style in a story, set `data-hover="true"`.
