# Visual baselines: details

## How the Docker script works

`npm run test:visual:docker` runs `tools/visual-docker.sh`.

- It stops if Docker is not running.
- It reads the Playwright version from `package-lock.json` and uses the
  matching `mcr.microsoft.com/playwright:v<version>-noble` image.
- It stops if `.github/workflows/ci-test.yml` or
  `.github/workflows/update-visual-baselines.yml` names a different image tag.
- It runs as `linux/amd64`, the same as CI. On Apple silicon this runs under
  emulation and is slower.
- It keeps `node_modules` in a named Docker volume. It runs `npm ci` again
  only when `package-lock.json` changes.
- It runs `npm run prepare`, then `vitest run --project=visual`.
- With `--update` and no paths, it deletes `__vis__/linux/__baselines__/`
  first and regenerates every image.

## What the screenshots hold

- One light and one dark image for each story.
- `Date` is frozen at 2026-01-14 12:00.
- Animations are settled, and fonts and icons load before each screenshot
  (`.storybook/vitest.visual.setup.ts`).
- A story with `tags: ['!snapshot']` has no image. Add a comment that says
  why.

## Changes that move many images

- A token or recipe change can change every story that uses it. Run the full
  update, then keep only the images whose change you expect.
- A new icon changes the icon catalog story images
  (`Icon.stories.tsx/ex--searchable-catalog-{light,dark}.png`).
- A Playwright upgrade changes the image tag. Change it in both workflows in
  the same PR, and regenerate every baseline.

## Images that change with pixel noise

These stories have rewritten their images on a full update with no code
change. Restore them unless your change touches the component:

- CodeBlock: copy writes plain text
- Chip: with slots
- Drawer: stacking
- Skeleton: animations
- Menu: long drill-in menu (filtered)
- Autocomplete: controlled open

This list comes from past runs. Check it against your own `git status` before
you trust it.

## When CI and your run disagree

- Download the `visual-diffs` artifact from the failed `Visual tests` job.
- Check that your branch has the latest `origin/main`. Merging `main` reruns
  the visual tests against the new baselines.
- Check that you made the images in Docker, not with a plain Mac run. A plain
  run writes to `__vis__/local/`, which git ignores.
