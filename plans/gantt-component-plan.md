# Gantt component

Status: first version in this PR. Source of behavior: the scheduling board prototype (cetec-prototypes PR 2, `src/prototypes/scheduling-board/`) and the app-local Gantt in Cetec-ERP draft PR 24924 (`modules/productionscheduling/board/Gantt.tsx`), which this component replaces.

## Goal

One domain-free time chart in the design system, so the ERP stops carrying its own. Rows, bars and callbacks only; the app owns scheduling rules, text and data.

## Parts

| Part               | What it is                                                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `createGanttScale` | Date ↔ pixel mapping. Each visible day shows only the `dayStart`–`dayEnd` window, so pixel distance is working time. `hideDay` drops weekends. `snapX`, `shiftDays`, `dateAt` for drops.                                        |
| `Gantt`            | Frame, sticky header (day labels, hour ticks when an hour is ≥ 40px), sticky label column, day grid, status line, `now` marker, keyboard and drag handling, `loading` skeleton, `emptyState`, `draft` border, `readOnlyReason`. |
| `GanttGroup`       | Band over rows. `emphasis`: `default`, `subtle` (exclusive), `strong` (pool).                                                                                                                                                   |
| `GanttRow`         | Label, `meta`, focusable `summary` tooltip, `actions` slot, `size` `md`/`sm`, `lanes`, `showLoad`, `selected`, `droppable`. One tab stop per row.                                                                               |
| `GanttBar`         | Button at a time span. `tone`, `variant` (`solid`, `outline`, `baseline`, `wait`), `locked`, `selected`, `dimmed`, `icon`, `lane`, tooltip (`description`), `movable`, `moveBlockedReason`.                                     |
| `GanttRange`       | Hatched time a row cannot work: `offShift`, `down`, `unavailable`.                                                                                                                                                              |
| `GanttLoad`        | Load strip cell: `none`, `ok`, `high`, `full`, with tooltip.                                                                                                                                                                    |
| `GanttMarker`      | Inside a row: a tick (ship date). Directly in `Gantt`: a line across rows with a header label (now, material arrival).                                                                                                          |

## Prototype behavior coverage

| Prototype behavior                                                     | How the component supports it                                                    |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Rows by work location, by order, by order line                         | `GanttRow` `size="md"` or `"sm"`; one bar per order for the by-order view        |
| Pool, exclusive and plain bands                                        | `GanttGroup` `emphasis`                                                          |
| Pinned names while days scroll                                         | Sticky label column and band text                                                |
| Day columns show only the work day                                     | `createGanttScale` `dayStart`/`dayEnd`                                           |
| Fixed hour width; zoom                                                 | `hourWidth`; hour ticks turn on when wide                                        |
| Load strip per day, green to red, with tooltip                         | `GanttLoad` + `showLoad`; row `summary` gives the same numbers to keyboard users |
| Off shift (grey hatch), down window and unavailable day (yellow hatch) | `GanttRange` `kind`                                                              |
| Parallel location, one lane per segment                                | `lanes` on the row, `lane` on the bar                                            |
| Bar status colors (on time, late, newly late, later, earlier)          | `tone`: `default`, `danger`, `critical`, `success`, `warning`                    |
| Work-area hues in the order-line view                                  | `tone`: `tan`, `pink`, `violet`, `grass`, `cyan`, `blue`                         |
| Hold (dashed) and hold preview (grey dashed)                           | `variant="outline"` with `tone="neutral"` or `"muted"`                           |
| Wait / buffer (dashed yellow, no capacity)                             | `variant="wait"`                                                                 |
| Review Gantt: dashed before, solid after, ship tick                    | `variant="baseline"` + solid bar in two lanes + row `GanttMarker`                |
| Locked bar: dark left edge, cannot drag, says why                      | `locked` + `moveBlockedReason` (not-allowed cursor, reason in status)            |
| Setup skipped, waits on material icons                                 | `icon` slot (hidden on narrow bars)                                              |
| Material arrival line across the board on hover or select              | Chart-level `GanttMarker` with `tone="warning"` and `label`                      |
| Ship-date tick per row                                                 | Row-level `GanttMarker` (tick)                                                   |
| Selection outline, others dimmed                                       | `selected`, `dimmed`                                                             |
| Selected row label                                                     | Row `selected`                                                                   |
| Tooltip on hover and focus                                             | DS `Tooltip` (`asChild`)                                                         |
| Bars are buttons; one tab stop per row; Left/Right/Home/End            | Built in. Up/Down to the nearest bar in the next row is new                      |
| Shift+Left/Right nudges a day (ERP draft)                              | Built in, through `canDrop` and `onBarMove`                                      |
| Drag in time and to another row, 30 min snap                           | Built in, `snapMinutes`                                                          |
| Target outline, red when not allowed                                   | Ghost in the target row                                                          |
| Drop refused with a reason ("X cannot run Y. It can run on …")         | `canDrop` returns the reason; shown in a polite status line                      |
| Pointer-up without pointer-down ignored; click after a drag ignored    | Built in                                                                         |
| Read-only role with a reason                                           | `readOnlyReason`; bars stay focusable and clickable                              |
| Scenario mode border                                                   | `draft`                                                                          |
| Loading and empty states                                               | `loading`, `loadingRows`, `emptyState`                                           |
| Light and dark                                                         | Semantic tokens; subtlest fills step up to subtle in dark                        |

## Stays in the app

These compose DS parts around the chart; they are not chart features.

- Scheduling rules: which rows can take a bar, pools, overflow, locks, priority. The app answers through `canDrop`.
- Text: bar names, tooltips, refusal reasons, load numbers.
- Panels, Review & apply modal, impact panel, toasts, page header: existing DS `Drawer`, `Modal`, `Toast`, `Tag`, `Menu`.
- The row action menu: pass an `IconButton` or `Menu` in `actions`.

## Not in this version

- Dependency arrows between bars. The prototype has none.
- Virtualized rows. Fine for the sample sizes (17 rows, 120 lines); needed past a few hundred rows.
- Resize by dragging a bar's edge. The prototype changes length through the line panel.
- Keyboard move across rows (Shift+Up/Down). Shift+Left/Right moves in time; the line panel moves rows.
- Multi-bar drag.

## Checks

- `npm run lint`, `npm run typecheck`: pass.
- Story tests: 10 pass, including `Test: keyboard` (tab stops, arrows, nudge, lock refusal) and `Test: drag` (move across a pool, refusal outside it, lock refusal).
- Full `npm test`: 664 pass; 3 fail on `main` too (PrintSlot, PrintTotals, SplitButton) in this environment.
