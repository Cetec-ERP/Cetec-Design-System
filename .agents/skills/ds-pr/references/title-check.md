# Title check and release labels: how they work

Read this when a title check fails, a label is wrong, or a merge did not
release.

## The title check

File: `.github/workflows/cc_lint.yml`. Workflow "Lint PR", job
"Validate PR title".

- It runs on `pull_request_target` when a PR is opened, edited, reopened, or
  synchronized.
- It uses `amannn/action-semantic-pull-request@v6`.
- It sets no `types:` list, so the action's default types apply.
- It sets a `scopes:` list. A scope outside the list fails.
- `requireScope` is off, so a title with no scope passes.
- `subjectPattern: ^(?![A-Z]).+$` rejects a summary that starts with a
  capital letter.
- `disallowScopes` rejects `release` and any all-caps scope.
- `ignoreLabels: bot, ignore` skips the check on PRs with those labels.

A `!` before the colon fails this check with "No subject found" (PR #223).
For a breaking change, use the `major` scope. The release reads only the
label, not the PR body.

## The label sync

A `github-script` step in the same job reads the parsed title.

- It manages these type labels: `feat`, `fix`, `docs`, `style`, `refactor`,
  `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- It manages these scope labels: `major`, `minor`, `patch`.
- It adds the labels that match the title and removes managed labels that do
  not match.
- Other labels, such as `update-visual-baselines`, stay as they are.

When you change the title, the job runs again and fixes the labels.

## The release

File: `.github/workflows/release.yml`, config `.autorc`.

- It runs on every push to `main`, and by hand with the `pr_number` input.
- A commit message with `skip ci` or `ci skip` skips it. The release bot's own
  commits use `[skip ci]`.
- It resolves the PR for the pushed commit and reads its labels.
- `major`, `minor`, or `patch` publishes a stable version to npm `latest`.
- `.autorc` also maps a `skip-release` label to "skip". Check that the label
  exists on GitHub before you depend on it (`gh label list`).
- npm accepts the publish through the workflow's identity token. The repo
  stores no npm token. Do not add one.
- The version comes from the highest published npm version plus the bump.
  `package.json` is only a fallback.
- Do not add `--prerelease` to `auto shipit`.

## When a check does not report

If "Validate PR title" never appears on a PR, open the workflow's run list:

```bash
gh run list --workflow cc_lint.yml -L 5
```

A `startup_failure` means the workflow did not start. No title check ran, and
no labels were synced. Check and set the labels by hand (SKILL.md, section 5),
and tell a maintainer that the workflow does not start.
