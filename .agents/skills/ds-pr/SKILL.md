---
name: ds-pr
description: >-
  Writes branch names, commit messages, PR titles, and PR bodies for this
  repo, and picks the release scope. Checks the release label and the merge
  rules before a merge. Use when you commit, open or retitle a PR, pick
  major, minor, or patch, or get a PR ready to merge.
---

# ds-pr

The PR title controls the release. Read this before you commit, open a PR,
or merge one.

## 1. Branch names

Use `<type>/<area>-<slug>`. Examples:

- `feat/menu-split-button`
- `fix/tabs-overflow-focus`
- `chore/ci-node-24`
- `feat/icons-thumbs`

Start each branch from a fresh `origin/main`. Do not base a branch on another
open PR branch.

## 2. Commit messages

Use Conventional Commits: `type(scope): summary`.

- Write the summary in lowercase, in the imperative mood.
- Commits on a branch do not set the release. The PR title and its label do.
- The release workflow reads the PR number from a squash commit title when it
  can. Keep commit summaries in the same format as the PR title.
- A pre-commit hook runs `lint-staged` (ESLint `--fix` and Prettier). Do not
  skip it with `--no-verify`.

## 3. PR titles

The "Validate PR title" check reads the title. Format:

```
type(scope): summary
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
`build`, `ci`, `chore`, `revert`.

**Scopes** (from `.github/workflows/cc_lint.yml`):

| Scope                                                    | Use                                                                                     |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `major`                                                  | A breaking change to the public API. Publishes a major version.                         |
| `minor`                                                  | A new component, prop, token, icon, or other new public API. Publishes a minor version. |
| `patch`                                                  | A fix or a visual change to existing behavior. Publishes a patch version.               |
| `component`                                              | A change that does not ship, such as a test or a story.                                 |
| `new`, `change`, `config`, `ticket`, `script`, `cypress` | Also allowed. They do not release.                                                      |

Rules the check enforces:

- The summary starts with a lowercase letter. `fix(patch): IconButton ...`
  fails. Write `fix(patch): keep the icon button ...` instead.
- Do not put `!` before the colon. It fails the check. For a breaking change,
  use the `major` scope. The release reads only the `major` label, not the
  PR body.
- The scope `release` and any all-caps scope are not allowed.
- A scope not in the list fails. `deps` is one example.
- The scope is optional. `ci: pin the node version` is valid and does not
  release.

## 4. Pick the release scope

The title scope becomes the release label. The label decides what ships.

```
Does the change alter what a consumer gets from npm?
  no  -> docs(component), test(component), ci, chore  (no release)
  yes -> Can it break code that uses the package as documented?
         (removes or renames an export, prop, or token, makes an optional
         prop required, or narrows the values a prop accepts)
           yes -> feat(major) or refactor(major), with migration steps in the body
           no  -> Does it add public API?
                    yes -> feat(minor)
                    no  -> fix(patch)
```

- A docs-only or Storybook-only change uses no release scope. Example:
  `docs(component): add the localization docs page`.
- A story or test change uses `test(component): ...`.
- A merged PR with `major`, `minor`, or `patch` publishes a stable version to
  the npm `latest` tag. There is no prerelease path.
- Release label choice belongs to the maintainers. If you are not sure, say
  which scope you picked and why in the PR body.

## 5. Check the labels before a merge

A workflow step in `cc_lint.yml` syncs labels from the title. It adds the
type label (`feat`, `fix`, and so on) and the `major`, `minor`, or `patch`
label. It removes stale ones.

If that workflow did not run, the PR has no release label, and the merge
publishes nothing. Before you merge, run:

```bash
gh pr view <n> --json labels -q '[.labels[].name]'
```

- A release PR must show exactly one of `major`, `minor`, or `patch`, and it
  must match the scope in the current title. A failed sync after a retitle can
  leave the old label in place.
- A release PR must not show `skip-release`. `release.yml` publishes nothing
  when that label is present, even with a semver label.
- A PR that does not release must show none of `major`, `minor`, or `patch`.
- If the label is missing or wrong, fix it with `gh pr edit <n> --add-label`
  and `--remove-label`.
- If a PR already merged without its label, do not start the release by hand
  until you do three things. The manual run checks out the current `main`
  and uses that one PR's label for the version bump, so it publishes every
  change merged since.
  1. Update your copy of `main`: `git fetch origin main`. If the fetch fails,
     stop. A stale `origin/main` can hide a later merge.
  2. List what merged after the PR: `git log --oneline <merge commit>..origin/main`.
  3. Check what npm already has: `npm view cetec-design-system version`.

  If nothing else merged, or every later change fits under that PR's bump,
  add the label and run:

  ```bash
  gh workflow run release.yml -f pr_number=<n>
  ```

  If a later PR needs a larger bump, ask a maintainer before you run it.

## 6. PR body

Write three parts, in this order:

1. **Problem.** What was wrong or missing, from the consumer's view.
2. **Fix.** What changed, in plain words. Name new props, tokens, or exports.
3. **Proof.** The commands you ran and their result, and the stories that
   show the change. See the `ds-verify` skill.

Add these when they apply:

- The migration steps, for a `major` scope.
- The visual baselines that changed, and why.
- Follow-up work you left out, as a linked issue.

Keep the body true to the code. Update it when a later push changes the
behavior.

## 7. Merge rules on `main`

The `main` ruleset requires all of these:

- Two approving reviews.
- A review from a code owner (`.github/CODEOWNERS`).
- An approval from someone other than the last person who pushed.
- All review threads resolved.
- The required checks "Validate PR title" and "Validate" pass.

Each push dismisses earlier approvals. Batch your fixes into one push after
review, and ask for re-review once.

Before you call a PR ready to merge, run:

```bash
gh pr view <n> --json mergeStateStatus,reviewDecision,statusCheckRollup
```

- `mergeStateStatus` must be `CLEAN`.
- If it is `BLOCKED`, name the rule that blocks it. Read the rules with
  `gh api repos/Cetec-ERP/Cetec-Design-System/rules/branches/main`.
- If it is `DIRTY`, the branch has conflicts. CI does not run on a dirty PR.
  Merge `origin/main` first. Then follow "After you merge main" in the
  `ds-verify` skill.

## 8. No stacked PRs

Do not open a PR whose base is another PR branch. The merge method can differ
per PR, so a stacked branch can carry commits that are already on `main`
under another hash. Wait for the first PR to merge. Then start the next
branch from `origin/main`.

## 9. After a merge

- Every push to `main` runs `release.yml`. The release bot then pushes two
  commits to `main` (the changelog and the version bump).
- Wait for that run to finish before you merge `main` into another branch.
- Before you report a version as shipped, check npm:
  `npm view cetec-design-system version`.

## 10. Public repo

This repo is public. Do not commit tokens, `.env` files, internal URLs,
customer names or data, or paths from your own machine. Check the diff before
each commit.

More detail: [references/title-check.md](references/title-check.md).
