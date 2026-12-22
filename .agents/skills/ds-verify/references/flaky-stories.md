# Stories that fail now and then

These stories have failed in CI runs. Checked against 17 failed CI runs from
2026-10-01 to 2026-12-15. "Unconfirmed" means every failure was on a branch
that changed the component or the test setup, so it may have been a real
failure.
Before you call one of these failures a regression, run the same story on
`origin/main`. If it fails there too, say so in the PR and link the run.

| Story                                             | What happens                                                                |
| ------------------------------------------------- | --------------------------------------------------------------------------- |
| Popover: Edge Placement                           | Failed on 3 unrelated branches. Placement depends on the viewport.          |
| Tabs: Test: rapid keys in a narrow deferred strip | Failed once on an unrelated branch. Timing depends on two animation frames. |
| Autocomplete: Ex: Keyboard Token Editing          | Unconfirmed. Failed 4 times.                                                |
| Autocomplete: Filtering                           | Unconfirmed. Failed once.                                                   |
| Menu: Ex: Long Drill-In Menu (filtered)           | Unconfirmed. A very tall story, slow to render.                             |

When you fix the cause of one of these, remove its row in the same PR.

## Rules for new stories

- Wait for state with `waitFor` or `findBy*`. Do not use fixed waits.
- Do not depend on the viewport size unless the story sets it.
- Keep test stories small. A very tall story is slow to screenshot.
