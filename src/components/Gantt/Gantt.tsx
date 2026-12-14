import {
  Children,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

import { cx } from '@styled-system/css';
import { gantt, type GanttVariantProps } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { InlineNote } from '~/components/InlineNote';
import { Skeleton } from '~/components/Skeleton';
import { useLocale } from '~/system/context/useLocale';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import {
  GanttContext,
  place,
  type GanttBarRef,
  type GanttContextValue,
  type GanttDropTarget,
  type GanttMove,
} from './GanttContext';
import { GanttMarker } from './GanttMarker';

import type { GanttScale } from './ganttScale';

/** Pixels a pointer must travel before a press becomes a drag. */
const DRAG_THRESHOLD = 5;
/** How long a click after a drag is ignored, in milliseconds. */
const CLICK_SUPPRESS_MS = 400;
/** Hours wider than this get hour ticks in the header. */
const HOUR_TICK_MIN_WIDTH = 40;

type GanttOwnProps = {
  /** Date-to-pixel mapping from `createGanttScale`. */
  scale: GanttScale;
  /** Accessible name of the chart, such as "Production schedule". */
  label: string;
  /** Header of the row label column, such as "Work location". */
  rowHeader?: ReactNode;
  /** Second line under `rowHeader`, such as the day window. */
  rowHeaderMeta?: ReactNode;
  /** Draws a marker at this time across every row, such as the current time. */
  now?: Date;
  /**
   * Drags snap to this many minutes.
   * @default 30
   */
  snapMinutes?: number;
  /**
   * Why the viewer cannot move bars, such as a role. Bars stay clickable and
   * focusable; a drag or nudge shows this reason in the status line.
   */
  readOnlyReason?: string | null;
  /**
   * Called with a valid move after a drag or a Shift+Arrow nudge. Without it,
   * bars cannot be moved.
   */
  onBarMove?: (move: GanttMove) => void;
  /**
   * Checks a move while it is dragged. Return `true` to allow it, or a reason
   * to refuse it; the reason shows in the status line when the bar is dropped.
   */
  canDrop?: (move: GanttMove) => true | string;
  /** Shows hour ticks in the header. Defaults to on when an hour is wide enough. */
  hourTicks?: boolean;
  /**
   * Shows skeleton rows in place of the children.
   * @default false
   */
  loading?: boolean;
  /**
   * Skeleton rows while loading.
   * @default 6
   */
  loadingRows?: number;
  /** Shown in place of rows when there are no children. */
  emptyState?: ReactNode;
  /** Height limit of the scroll area. The header stays pinned when rows scroll. */
  maxBodyHeight?: BoxProps['maxH'];
  /** `GanttGroup`, `GanttRow` and chart-wide `GanttMarker` elements. */
  children?: ReactNode;
};

/** Props for {@link Gantt}. */
export type GanttProps = Omit<
  BoxProps,
  keyof GanttVariantProps | keyof GanttOwnProps
> &
  Pick<GanttVariantProps, 'draft'> &
  GanttOwnProps;

type DragState = {
  bar: GanttBarRef;
  pointerId: number;
  startX: number;
  barX: number;
  barWidth: number;
  moved: boolean;
  target: GanttDropTarget | null;
  reason: string | null;
};

type Status = { text: string; tone: 'warning' | 'neutral' };

/**
 * A time chart: rows of bars on a day axis, with optional groups, lanes, load
 * strips, unavailable time and markers.
 *
 * Build the axis with `createGanttScale`. Bars are buttons: one tab stop per
 * row, Left and Right (and Home and End) move between bars in a row, Up and
 * Down move to the nearest bar in the next row, and Enter or Space clicks.
 * When `onBarMove` is set, bars can be dragged in time and across rows (with
 * `snapMinutes` snapping), and Shift+Left or Shift+Right moves the focused bar
 * one day. `canDrop` refuses a move with a reason, shown in a polite status
 * line. Escape cancels a drag.
 *
 * @example
 * ```tsx
 * const scale = createGanttScale({ start, days: 5, dayStart: 420, dayEnd: 900 });
 * <Gantt scale={scale} label="Schedule" rowHeader="Work location" onBarMove={move}>
 *   <GanttRow id="mill-1" label="Mill 1">
 *     <GanttBar id="10468-2" name="10468-2 · Acme" label="10468-2" start={a} end={b} />
 *   </GanttRow>
 * </Gantt>
 * ```
 */
export const Gantt = (props: GanttProps) => {
  const {
    scale,
    label,
    rowHeader,
    rowHeaderMeta,
    now,
    snapMinutes = 30,
    readOnlyReason = null,
    onBarMove,
    canDrop,
    hourTicks,
    loading = false,
    loadingRows = 6,
    emptyState,
    maxBodyHeight,
    draft,
    children,
    ...rest
  } = props;
  const { locale, labels } = useLocale();
  const showHours = hourTicks ?? scale.hourWidth >= HOUR_TICK_MIN_WIDTH;
  const classes = gantt({ draft, hourTicks: showHours });
  const [className, otherProps] = splitProps(rest);
  const hatchId = `gantt-hatch-${useId().replace(/:/g, '')}`;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [overlayEl, setOverlayEl] = useState<HTMLElement | null>(null);
  const [axisEl, setAxisEl] = useState<HTMLElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const suppressUntil = useRef(0);
  const [status, setStatus] = useState<Status | null>(null);
  const canMove = Boolean(onBarMove);

  const timeFormat = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    [locale],
  );

  const check = useCallback(
    (move: GanttMove): true | string | false => {
      const row = rootRef.current?.querySelector<HTMLElement>(
        `[data-gantt-row="${CSS.escape(move.rowId)}"]`,
      );
      if (row?.dataset.droppable === 'false') return false;
      return canDrop ? canDrop(move) : true;
    },
    [canDrop],
  );

  const endDrag = () => {
    dragRef.current = null;
    setDrag(null);
  };

  const onBarPointerDown = (
    event: PointerEvent<HTMLElement>,
    bar: GanttBarRef,
  ) => {
    if (!canMove || event.button !== 0) return;
    // Synthetic pointers (tests, some assistive tech) cannot be captured.
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* keep the drag without capture */
    }
    const barX = scale.x(bar.start);
    const next: DragState = {
      bar: { ...bar, blocked: readOnlyReason ?? bar.blocked },
      pointerId: event.pointerId,
      startX: event.clientX,
      barX,
      barWidth: scale.x(bar.end) - barX,
      moved: false,
      target: null,
      reason: null,
    };
    dragRef.current = next;
    setDrag(next);
    setStatus(null);
  };

  const onBarPointerMove = (event: PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== event.pointerId) return;
    const dx = event.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < DRAG_THRESHOLD) return;
    if (d.bar.blocked) {
      if (!d.moved) {
        dragRef.current = { ...d, moved: true };
        setStatus({ text: d.bar.blocked, tone: 'warning' });
      }
      return;
    }
    const rowEl = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>('[data-gantt-row]');
    const rowId =
      rowEl && rootRef.current?.contains(rowEl)
        ? (rowEl.dataset.ganttRow ?? d.bar.rowId)
        : d.bar.rowId;
    const x = scale.snapX(d.barX + dx, snapMinutes);
    const start = scale.dateAt(x);
    const end = scale.dateAt(scale.x(start) + d.barWidth, 'end');
    const move: GanttMove = {
      barId: d.bar.id,
      fromRowId: d.bar.rowId,
      rowId,
      start,
      end,
      via: 'pointer',
    };
    const result = check(move);
    const next: DragState = {
      ...d,
      moved: true,
      target: { rowId, start, end, valid: result === true },
      reason: typeof result === 'string' ? result : null,
    };
    dragRef.current = next;
    setDrag(next);
  };

  const onBarPointerUp = (event: PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    // Only the pointer that pressed a bar ends its drag.
    if (!d || d.pointerId !== event.pointerId) return;
    endDrag();
    if (!d.moved) return;
    suppressUntil.current = performance.now() + CLICK_SUPPRESS_MS;
    if (d.bar.blocked || !d.target) return;
    if (!d.target.valid) {
      if (d.reason) setStatus({ text: d.reason, tone: 'warning' });
      return;
    }
    const unchanged =
      d.target.rowId === d.bar.rowId &&
      d.target.start.getTime() === d.bar.start.getTime();
    if (unchanged) return;
    onBarMove?.({
      barId: d.bar.id,
      fromRowId: d.bar.rowId,
      rowId: d.target.rowId,
      start: d.target.start,
      end: d.target.end,
      via: 'pointer',
    });
  };

  const onBarKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    bar: GanttBarRef,
  ) => {
    if (!event.shiftKey || !canMove) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    const blocked = readOnlyReason ?? bar.blocked;
    if (blocked) {
      setStatus({ text: blocked, tone: 'warning' });
      return;
    }
    const start = scale.shiftDays(
      bar.start,
      event.key === 'ArrowRight' ? 1 : -1,
    );
    if (start.getTime() === bar.start.getTime()) return;
    const end = scale.dateAt(
      scale.x(start) + scale.x(bar.end) - scale.x(bar.start),
      'end',
    );
    const move: GanttMove = {
      barId: bar.id,
      fromRowId: bar.rowId,
      rowId: bar.rowId,
      start,
      end,
      via: 'keyboard',
    };
    const result = check(move);
    if (result !== true) {
      if (typeof result === 'string')
        setStatus({ text: result, tone: 'warning' });
      return;
    }
    onBarMove?.(move);
    setStatus({
      text: labels.ganttMoved({
        bar: bar.name,
        start: timeFormat.format(start),
      }),
      tone: 'neutral',
    });
  };

  // Escape cancels a drag in progress.
  const dragging = Boolean(drag);
  useEffect(() => {
    if (!dragging) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || !dragRef.current) return;
      event.preventDefault();
      if (dragRef.current.moved) {
        suppressUntil.current = performance.now() + CLICK_SUPPRESS_MS;
        setStatus({ text: labels.ganttMoveCancelled, tone: 'neutral' });
      }
      endDrag();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dragging, labels.ganttMoveCancelled]);

  // Arrow keys move between bars: Left and Right in a row, Up and Down to the
  // nearest bar in the next row.
  const onNavKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.shiftKey || event.altKey || event.metaKey || event.ctrlKey)
      return;
    if (
      ![
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
      ].includes(event.key)
    )
      return;
    const current = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-gantt-bar]',
    );
    const row = current?.closest<HTMLElement>('[data-gantt-row]');
    if (!current || !row || !rootRef.current) return;
    const barsIn = (el: Element) =>
      [...el.querySelectorAll<HTMLElement>('[data-gantt-bar]')].sort(
        (a, b) => Number(a.dataset.x) - Number(b.dataset.x),
      );
    let next: HTMLElement | undefined;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const rows = [
        ...rootRef.current.querySelectorAll<HTMLElement>('[data-gantt-row]'),
      ];
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const x = Number(current.dataset.x);
      for (
        let i = rows.indexOf(row) + step;
        i >= 0 && i < rows.length;
        i += step
      ) {
        const candidates = barsIn(rows[i]!);
        if (!candidates.length) continue;
        next = candidates.reduce((best, el) =>
          Math.abs(Number(el.dataset.x) - x) <
          Math.abs(Number(best.dataset.x) - x)
            ? el
            : best,
        );
        break;
      }
    } else {
      const items = barsIn(row);
      const i = items.indexOf(current);
      next =
        event.key === 'Home'
          ? items[0]
          : event.key === 'End'
            ? items[items.length - 1]
            : items[i + (event.key === 'ArrowRight' ? 1 : -1)];
    }
    if (!next) return;
    event.preventDefault();
    next.focus();
  };

  const value: GanttContextValue = {
    scale,
    classes,
    locale,
    hatchId,
    overlayEl,
    axisEl,
    readOnlyReason,
    canMove,
    dropTarget: drag?.target ?? null,
    draggingBarId: drag?.moved ? drag.bar.id : null,
    onBarPointerDown,
    onBarPointerMove,
    onBarPointerUp,
    onBarPointerCancel: endDrag,
    onBarKeyDown,
    clickSuppressed: () => performance.now() < suppressUntil.current,
  };

  const dayFormat = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const hourFormat = new Intl.DateTimeFormat(locale, { hour: 'numeric' });
  const hours: { x: number; date: Date }[] = [];
  if (showHours) {
    for (const day of scale.days) {
      for (
        let m = Math.ceil(scale.dayStart / 60) * 60;
        m < scale.dayEnd;
        m += 60
      ) {
        if (m === scale.dayStart) continue;
        hours.push({
          x: day.x + ((m - scale.dayStart) / 60) * scale.hourWidth,
          date: new Date(day.date.getTime() + m * 60_000),
        });
      }
    }
  }

  const isEmpty = !loading && Children.toArray(children).length === 0;

  return (
    <GanttContext.Provider value={value}>
      <Box
        {...dsComponent('Gantt')}
        ref={rootRef}
        className={cx(classes.root, className)}
        {...otherProps}
      >
        <div className={classes.status} role="status">
          {status && <InlineNote tone={status.tone}>{status.text}</InlineNote>}
        </div>
        <Box
          className={classes.frame}
          maxH={maxBodyHeight}
          role="region"
          aria-label={label}
          aria-busy={loading || undefined}
        >
          <svg className={classes.defs} aria-hidden focusable="false">
            <defs>
              {/* Diagonal lines for time a row cannot work. */}
              <pattern
                id={hatchId}
                width={6}
                height={6}
                patternUnits="userSpaceOnUse"
              >
                <polygon
                  className={classes.hatchStroke}
                  points="5 0 6 0 0 6 0 5"
                />
                <polygon className={classes.hatchStroke} points="6 5 6 6 5 6" />
              </pattern>
            </defs>
          </svg>
          <div className={classes.content} onKeyDown={onNavKeyDown}>
            <div className={classes.underlay} aria-hidden>
              <div className={classes.spacer} />
              <div
                className={classes.layer}
                style={place({ width: scale.width })}
              >
                {scale.days.map((day) => (
                  <div
                    key={day.x}
                    className={classes.gridLine}
                    style={place({ left: day.x })}
                  />
                ))}
              </div>
            </div>
            <div className={classes.header}>
              <div className={classes.corner}>
                {rowHeader}
                {rowHeaderMeta && (
                  <Box color="text.subtlest">{rowHeaderMeta}</Box>
                )}
              </div>
              <div
                ref={setAxisEl}
                className={classes.axis}
                style={place({ width: scale.width })}
              >
                {scale.days.map((day) => (
                  <div key={day.x}>
                    <div
                      className={classes.gridLine}
                      style={place({ left: day.x })}
                    />
                    <div
                      className={classes.dayLabel}
                      style={place({ left: day.x })}
                    >
                      {dayFormat.format(day.date)}
                    </div>
                  </div>
                ))}
                {hours.map((h) => (
                  <div key={h.x} aria-hidden>
                    <div
                      className={classes.hourTick}
                      style={place({ left: h.x })}
                    />
                    <div
                      className={classes.hourLabel}
                      style={place({ left: h.x })}
                    >
                      {hourFormat.format(h.date)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {loading
              ? Array.from({ length: loadingRows }, (_, i) => (
                  <div key={i} className={classes.row}>
                    <div className={classes.label}>
                      <Skeleton variant="text" width="60%" />
                    </div>
                    <div
                      className={classes.lane}
                      style={place({ width: scale.width, height: 48 })}
                    >
                      <Box position="absolute" top="12" left="16">
                        <Skeleton
                          variant="rounded"
                          width={Math.min(scale.width / 3, 240)}
                          height={24}
                        />
                      </Box>
                    </div>
                  </div>
                ))
              : isEmpty
                ? emptyState && (
                    <Box position="sticky" left="0" width="fit" p="16">
                      {emptyState}
                    </Box>
                  )
                : children}
            <div className={classes.overlay}>
              <div className={classes.spacer} />
              <div
                ref={setOverlayEl}
                className={classes.layer}
                style={place({ width: scale.width })}
              />
            </div>
          </div>
        </Box>
        {now && <GanttMarker at={now} tone="info" label={labels.ganttNow} />}
      </Box>
    </GanttContext.Provider>
  );
};
