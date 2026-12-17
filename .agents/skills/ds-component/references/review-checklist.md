# Behavior checklist for review

Check each item that applies before you ask for review. Reviewers find these
issues most often in this repo. Render the component and use it. A diff alone
does not show most of them.

## Disabled state

- [ ] `disabled` reaches every part of the component, including custom
      children such as editors and slots.
- [ ] A disabled link button also blocks middle-click and other ways to open
      the link.
- [ ] A disabled reason is in the accessible description. It shows on
      keyboard focus, and it shows when a focused control becomes disabled.
- [ ] The control's own label stays reachable while it is disabled.
- [ ] `aria-disabled` gets `pointer-events: none` from the global reset. If
      the element must still show a tooltip on hover, test that the tooltip
      opens.

## Text and layout

- [ ] Truncated text is reachable in full by keyboard and touch, not only by
      mouse hover.
- [ ] Flex children that must shrink have `minW="0"`.
- [ ] Nothing jumps in size when the component enters or leaves an edit mode
      or shows more items. Do not fix this with a fixed width.
- [ ] A tooltip wrapper does not change the layout. Use `asChild` on the
      trigger.

## Keyboard and input

- [ ] Enter and other shortcuts do nothing while
      `event.nativeEvent.isComposing` is true (IME input).
- [ ] Escape inside an overlay calls `stopPropagation()`, so a parent Modal,
      Drawer, or Popover does not close too.
- [ ] Every action a mouse can do, a keyboard can do.

## State

- [ ] A draft in edit mode survives a parent re-render that changes `value`.
- [ ] `value` and `defaultValue` never conflict. Controlled and uncontrolled
      use follow `standards/components/controlled-state.md`.

## Generated ids

- [ ] Generated ids are unique.
- [ ] An id is escaped before you use it in a CSS selector.
- [ ] A raw `useId()` value is never a form field `name`.

## Panda responsive props

- [ ] A conditional value (`{ base: ..., md: ... }`) passes the type check.
- [ ] The default holds when `base` is undefined.
- [ ] The breakpoint CSS is in the generated output. Search `dist/styles.css`
      after `npm run build` when you are not sure.

## Stories

- [ ] No fixed waits. Use `waitFor` or `findBy*`.
- [ ] Stories pass in the published Storybook.
- [ ] Each test story tests the code path its name says.
- [ ] Test stories are hidden from the sidebar and docs
      (`tags: ['!dev', '!autodocs']`).

## Consistency

- [ ] The component matches its siblings for the same job: open-state icons,
      divider colors, icon colors per variant, and focus rings.
- [ ] Each variant looks right in both light and dark modes.

## PR

- [ ] The PR description matches the code in its final state.
