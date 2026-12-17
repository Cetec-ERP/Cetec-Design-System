# Add or change an icon

The icon name is public API. Pick it with care. Renaming or removing an icon
is a breaking change.

## Files

| Path                                                                          | What it is                                     |
| ----------------------------------------------------------------------------- | ---------------------------------------------- |
| `src/utils/svgsSource/<name>.svg`                                             | The source SVG. You edit this.                 |
| `src/utils/svgsMetadata/<name>.json`                                          | Search aliases, tags, category. You edit this. |
| `public/svgs/<name>.svg`                                                      | The optimized SVG. Generated.                  |
| `public/sprite.svg`, `public/sprite.symbol.html`, `public/icon-metadata.json` | Generated.                                     |
| `src/components/Icon/iconNames.ts`, `icons.d.ts`, `iconMetadata.json`         | Generated.                                     |
| `src/components/Icon/sprite.symbol.html`                                      | Stale copy. Do not use it to check an icon.    |

Commit the source files and the generated files together.

## Steps

1. Start a branch from `origin/main`, such as `feat/icons-<slug>`.
2. Run `npm run generate-sprite` once before you change anything. Note any
   warnings that already exist.
3. Add the SVG to `src/utils/svgsSource/<name>.svg`:
   - `viewBox="0 0 24 24"`.
   - The glyph fits a 20 px area, centered in the 24 px frame.
   - Use filled paths. The generator strips `fill` and `stroke`, so a
     stroke-only icon renders empty.
4. Add `src/utils/svgsMetadata/<name>.json`:

   ```json
   {
     "aliases": [],
     "tags": [],
     "category": "<category>",
     "deprecated": false
   }
   ```

   - Add the words a person would search for to `aliases`.
   - For a pair of icons (outline and filled), add `on` to the filled icon's
     aliases and `off` to the outline icon's aliases.
   - The same alias on more than one icon is fine.

5. Run `npm run generate-sprite`. Confirm it reports that all icons have
   metadata.
6. Run Prettier on the generated JSON files.
7. Open `public/sprite.symbol.html` or the Icon story and check
   the new icon at its normal size, in light and dark modes.
8. Run `npm run validate`.
9. Update the catalog baselines in Docker:

   ```bash
   npm run test:visual:docker:update -- src/components/Icon
   ```

   Stage only the catalog images
   (`Icon.stories.tsx/ex--searchable-catalog-{light,dark}.png`) and any icon
   story you changed. Restore the rest.

10. Title: `feat(minor): add <name> icon`. A changed glyph is
    `fix(patch): ...`.

## Draw a filled variant

A filled icon is not the outline with its holes filled. Where two parts of
the outline touch, such as a hand and an arm, keep a gap the width of the
outline stroke between the filled shapes. Without the gap, the parts merge
into one shape.

## When `generate-sprite` fails

- If `node_modules` is empty, run `npm ci` first.
- `generate-sprite` does not delete files. When you rename or remove an icon,
  delete the old source file, the old metadata file, and the old
  `public/svgs/<name>.svg` yourself. Then run it
  again.
