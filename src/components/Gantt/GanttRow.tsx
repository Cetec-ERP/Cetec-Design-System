import {
  useId,
  useLayoutEffect,
  useRef,
  type FocusEvent,
  type ReactNode,
} from 'react';

import { cx } from '@styled-system/css';
import { gantt } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { Tooltip } from '~/components/Tooltip';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { GanttRowContext, place, useGanttContext } from './GanttContext';

const ROW_HEIGHT = { md: 48, sm: 30 } as const;
const LOAD_HEIGHT = 6;
const PAD = { md: 6, sm: 5 } as const;
const LANE_HEIGHT = 16;

type GanttRowOwnProps = {
  /** Row id. A move names it as `rowId`. */
  id: string;
  /** Row name, pinned on the left while the days scroll. */
  label: ReactNode;
  /** Second line under the name, such as hours or a status. */
  meta?: ReactNode;
  /**
   * Summary shown in a tooltip on the name, which then takes focus so
   * keyboard users can read it, such as each day's load.
   */
  summary?: { title?: string; text: string };
  /** Trailing content in the label cell, such as a `Tag` or an `IconButton` menu. */
  actions?: ReactNode;
  /**
   * Row height. `md` for resources, `sm` for dense rows such as order lines.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Bars that can overlap get one thin lane each. Set `lane` on each bar.
   * @default 1
   */
  lanes?: number;
  /**
   * Leaves room above the bars for `GanttLoad` cells.
   * @default false
   */
  showLoad?: boolean;
  /** Highlights the label, such as when the row's record is selected. */
  selected?: boolean;
  /**
   * Whether bars can be dropped here.
   * @default true
   */
  droppable?: boolean;
  /** `GanttBar`, `GanttRange`, `GanttLoad` and `GanttMarker` elements. */
  children?: ReactNode;
};

/** Props for {@link GanttRow}. */
export type GanttRowProps = Omit<BoxProps, keyof GanttRowOwnProps> &
  GanttRowOwnProps;

/**
 * One row of a `Gantt`: a pinned label cell and a time lane. Its bars share
 * one tab stop, which remembers the bar last focused.
 *
 * @example
 * ```tsx
 * <GanttRow id="oven" label="Curing oven" meta="Parallel, 4 segments" lanes={4} showLoad>
 *   <GanttLoad start={mon} end={tue} level="high" text="82% of 8 h booked" />
 *   <GanttBar id="a" name="10487-1" start={a} end={b} lane={0} />
 * </GanttRow>
 * ```
 */
export const GanttRow = (props: GanttRowProps) => {
  const {
    id,
    label,
    meta,
    summary,
    actions,
    size = 'md',
    lanes = 1,
    showLoad = false,
    selected = false,
    droppable = true,
    children,
    ...rest
  } = props;
  const { scale, classes, dropTarget } = useGanttContext('GanttRow');
  const rowClasses = gantt({ rowSelected: selected });
  const [className, otherProps] = splitProps(rest);
  const nameId = useId();
  const laneRef = useRef<HTMLDivElement | null>(null);
  const activeBar = useRef<string | null>(null);

  const loadOffset = showLoad ? LOAD_HEIGHT : 0;
  const pad = PAD[size];
  const multi = lanes > 1;
  const height = multi
    ? loadOffset + pad + lanes * LANE_HEIGHT + pad
    : Math.max(ROW_HEIGHT[size], loadOffset + pad * 2 + 16);
  const barHeight = multi ? LANE_HEIGHT - 3 : height - loadOffset - pad * 2;
  const barTop = (lane: number) =>
    loadOffset +
    pad +
    (multi ? Math.min(Math.max(0, lane), lanes - 1) * LANE_HEIGHT : 0);

  // One tab stop per row: the bar last focused, or else the first in time.
  useLayoutEffect(() => {
    const bars = [
      ...(laneRef.current?.querySelectorAll<HTMLElement>('[data-gantt-bar]') ??
        []),
    ].sort((a, b) => Number(a.dataset.x) - Number(b.dataset.x));
    const stop =
      bars.find((b) => b.dataset.ganttBar === activeBar.current) ?? bars[0];
    for (const bar of bars) bar.tabIndex = bar === stop ? 0 : -1;
  });
  const onFocus = (event: FocusEvent<HTMLElement>) => {
    const bar = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-gantt-bar]',
    );
    if (!bar || bar.dataset.ganttBar === activeBar.current) return;
    activeBar.current = bar.dataset.ganttBar ?? null;
    for (const el of laneRef.current?.querySelectorAll<HTMLElement>(
      '[data-gantt-bar]',
    ) ?? [])
      el.tabIndex = el === bar ? 0 : -1;
  };

  const ghost = dropTarget?.rowId === id ? dropTarget : null;
  const name = (
    <span
      id={nameId}
      className={rowClasses.labelName}
      tabIndex={summary ? 0 : undefined}
    >
      {label}
    </span>
  );

  return (
    <GanttRowContext.Provider value={{ rowId: id, barTop, barHeight, height }}>
      <Box
        {...dsComponent('GanttRow')}
        className={cx(classes.row, className)}
        role="group"
        aria-labelledby={nameId}
        data-gantt-row={id}
        data-droppable={droppable ? undefined : 'false'}
        {...otherProps}
      >
        <div className={rowClasses.label}>
          <div className={classes.labelText}>
            {summary ? (
              <Tooltip
                title={summary.title}
                text={summary.text}
                placement="right"
                asChild
              >
                {name}
              </Tooltip>
            ) : (
              name
            )}
            {meta && <div className={classes.labelMeta}>{meta}</div>}
          </div>
          {actions && <div className={classes.labelActions}>{actions}</div>}
        </div>
        <div
          ref={laneRef}
          className={classes.lane}
          style={place({ width: scale.width, height })}
          onFocus={onFocus}
        >
          {children}
          {ghost && (
            <div
              className={gantt({ ghostInvalid: !ghost.valid }).ghost}
              data-testid="gantt-ghost"
              data-valid={ghost.valid}
              style={place({
                left: scale.x(ghost.start),
                width: Math.max(4, scale.x(ghost.end) - scale.x(ghost.start)),
                top: loadOffset + 2,
                bottom: 2,
              })}
            />
          )}
        </div>
      </Box>
    </GanttRowContext.Provider>
  );
};
