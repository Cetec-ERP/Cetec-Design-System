---
name: ds-verify
description: >-
  Lists the checks to run before you call a change done, push it, or ask for
  review. Covers lint, types, the build, Storybook play tests, visual
  baselines made in Docker, and how to read a CI failure. Use when you finish
  a change, before a push, after you merge main, or when a check fails.
---

# ds-verify

A change is done when the commands below pass on your machine and the stories
show the change. Report the commands and their results in the PR body.

## 1. Pick the checks

| Change                                                                  | Run                                    |
| ----------------------------------------------------------------------- | -------------------------------------- |
| Any code                                                                | `npm run validate`                     |
| Public exports, types, recipes, tokens, `panda.config.ts`, or the build | `npm run validate:full`                |
| A component's behavior                                                  | `npm test -- src/components/<Name>`    |
| Tokens, recipes, `panda.config.ts`, `.storybook/`, or dependencies      | `npm test` (the full suite)            |
| Anything a story renders differently                                    | Visual baselines in Docker (section 4) |
| A new or changed public export                                          | `npm run check:jsdoc:strict`           |
| React code                                                              | `npm run doctor`                       |

Know what each command proves:

- `npm run validate` runs ESLint and `tsc --noEmit`. It does not build.
- `npm run validate:full` adds `npm run build`. The build runs Panda in
  static mode, `panda spec`, `panda ship`, Vite, the font and print builds,
  and the runtime dependency check. A change
  can pass `typecheck` and still fail the build.
- `npm test` runs every story as a test in headless Chromium and runs its
  `play` function. On a new machine, run `npx playwright install chromium`
  first.

## 2. Required checks in CI

The `main` ruleset requires two checks:

- **Validate PR title** (`cc_lint.yml`). See the `ds-pr` skill.
- **Validate** (`ci-validate.yml`). It runs `npm run validate` on Node 24.

These checks also run, but a merge does not require them:

- **Storybook tests** (`ci-test.yml`). A PR runs only the stories that its
  changed files affect. A change to `panda.config.ts`, `postcss.config.cjs`,
  `src/cetec-preset.ts`, `src/recipes/`, `src/styles/`, `package.json`,
  `package-lock.json`, `vitest.config.ts`, `.storybook/`, `public/`, or
  `__vis__/` runs the full suite.
- **Visual tests** (`ci-test.yml`). They run in the Playwright Docker image.

Treat a failure in a check that is not required as a real failure. Fix it, or
explain it in the PR.

## 3. Prove a behavior fix

A test that passes on the old code proves nothing. Use this order:

1. Write the story or `play` test that shows the bug.
2. Run it on the fixed code: `npm test -- <story file>`. It must pass.
3. Run it on the old code. It must fail. Use a separate checkout, so no
   stash is involved:

   Run this from the repo root. Set `story` to the story file. The script
   stops at the first failed step, and it changes files only inside the
   temporary checkout.

   ```bash
   bash -eu <<'SCRIPT'
   story=src/components/<Name>/<Name>.stories.tsx

   git fetch origin main
   old="$(mktemp -d)/old-code"
   git worktree add --detach "$old" origin/main

   # Note before the copy whether main tracks the story.
   if git -C "$old" ls-files --error-unmatch -- "$story" >/dev/null 2>&1; then
     tracked=yes
   else
     tracked=no
   fi
   mkdir -p "$(dirname "$old/$story")"
   cp -- "$story" "$old/$story"

   (cd "$old" && npm ci)
   if (cd "$old" && npm test -- "$story"); then
     echo "The test PASSED on old code. It does not prove the fix."
   else
     echo "The test failed on old code, as expected."
   fi

   # Undo the copy: restore a tracked story, delete a new one.
   if [ "$tracked" = yes ]; then
     git -C "$old" checkout -- "$story"
   else
     rm -- "$old/$story"
   fi
   if [ -n "$(git -C "$old" status --porcelain)" ]; then
     echo "Old checkout is not clean. Left in place: $old" >&2
     exit 1
   fi
   git worktree remove "$old"
   SCRIPT
   ```

   Do not add `--force` to `git worktree remove`. If the checkout is not
   clean, look at what the run left behind, clean it, and remove it by hand.

   Do not use `git stash` for this. If the fix is already committed, the stash
   is empty, and `git stash pop` applies and drops someone else's stash.

In `play` functions:

- Wait for state that React commits after an event. Use
  `await waitFor(() => expect(...))` or `findBy*`, not `getBy*`, right after a
  key press, a click, or `focus()`.
- Do not use fixed waits such as `setTimeout`.
- `userEvent.hover` does not set the CSS `:hover` state. To show a hover
  style, set `data-hover="true"` on the element.
- A story that passes in the browser can still fail in the test run. Run the
  test, do not only look at the story.

## 4. Visual baselines

Make baselines only in the Playwright Docker image, and before you push.

```bash
# Docker Desktop must be running
npm run test:visual:docker:update -- src/components/<Name>
git status __vis__/
```

- Pass the paths of the stories you changed. With no paths, the script
  deletes and regenerates every baseline.
- Review each changed PNG in `__vis__/linux/__baselines__/`.
- Commit only the images for stories you changed. A full update also rewrites
  some images with pixel noise. Restore those with `git restore`.
- Do not commit images from a plain Mac run. Fonts render differently there.
- Run one Docker baseline job at a time per machine. The jobs share one
  `node_modules` volume.
- Stop Storybook before a Docker run, or clear `node_modules/.vite` and
  `.cache/storybook` after it. The run regenerates `src/styled-system/`, which
  can leave a running Storybook with stale styles.
- A full run takes several minutes. You can run it in a second worktree while
  you work on something else.

Backup path, when Docker is not available: add the `update-visual-baselines`
label to the PR. Download the result and commit it:

```bash
gh run download <run-id> -n visual-baselines -D __vis__/linux/__baselines__
```

Details and known noisy images: [references/visual-baselines.md](references/visual-baselines.md).

## 5. After you merge main

1. Wait for the `Release` run on `main` to finish. The release bot pushes two
   commits after each release merge.
2. Merge `origin/main`.
3. Run `npm run prepare`. It runs `panda codegen`. Without it, TypeScript
   reports errors such as `TS2305` for recipes that `main` added.
4. Run `npm run validate`.
5. If `main` changed tokens or recipes, run the visual baselines again for
   your stories.

## 6. When a check fails

- Read the CI log first:

  ```bash
  gh pr checks <n>
  gh run view <run-id> --log-failed
  ```

- For a visual failure, download the `visual-diffs` artifact and look at the
  changed pixels.
- One failed run on a Mac does not prove a visual regression. CI runs on
  Linux x86 in Docker. Compare with the CI result.
- Before you report a failure as yours, run the same story on `origin/main`.
  Some stories fail now and then. See
  [references/flaky-stories.md](references/flaky-stories.md).
- If results do not change after an edit, clear the caches:
  `node_modules/.vite`, `node_modules/.vitest`, and `.cache/storybook`.
- If a job failed for a reason outside your change, such as a network error,
  rerun only the failed jobs: `gh run rerun <run-id> --failed`.

## 7. Before you report done

- [ ] The commands in section 1 pass, and you can name them.
- [ ] The stories show the change, in light and dark modes.
- [ ] Baselines for changed stories are committed, from Docker.
- [ ] No unrelated files are in the diff (`git status`, `git diff --stat`).
- [ ] You are on the branch you meant to build (`git branch --show-current`).
