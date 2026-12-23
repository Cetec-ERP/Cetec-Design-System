import { useContext, type MouseEvent, type ReactNode } from 'react';

import { cx } from '@styled-system/css';
import { ganttBar, type GanttBarVariantProps } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { Tooltip } from '~/components/Tooltip';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import {
  GanttRowContext,
  place,
  useGanttContext,
  type GanttBarRef,
} from './GanttContext';

/** Bars narrower than this hide their text; the name stays the accessible name. */
const MIN_LABEL_WIDTH = 40;
/** Bars narrower than this hide their icon. */
const MIN_ICON_WIDTH = 30;

type GanttBarOwnProps = {
  /** Bar id. A move names it as `barId`. */
  id: string;
  /** Start time. */
  start: Date;
  /** End time. */
  end: Date;
  /** Accessible name, and the tooltip title unless `tooltipTitle` is set. */
  name: string;
  /** Visible text. Defaults to `name`; hidden when the bar is too narrow. */
  label?: ReactNode;
  /** Tooltip text on hover and focus. */
  description?: string;
  /** Tooltip title. Defaults to `name`. */
  tooltipTitle?: string;
  /** Leading icon, such as a material or setup marker. */
  icon?: ReactNode;
  /**
   * Lane in a row with `lanes` > 1, from 0.
   * @default 0
   */
  lane?: number;
  /**
   * Whether this bar can be dragged or nudged. The `Gantt` also needs
   * `onBarMove`.
   * @default true
   */
  movable?: boolean;
  /**
   * Why this bar cannot move, such as a lock. Shown when someone tries.
   * Implies `movable={false}`.
   */
  moveBlockedReason?: string | null;
  /** Called on click, Enter or Space. Not called right after a drag. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

/** Props for {@link GanttBar}. */
export type GanttBarProps = Omit<
  BoxProps,
  keyof GanttBarVariantProps | keyof GanttBarOwnProps | 'children'
> &
  Omit<GanttBarVariantProps, 'interaction'> &
  GanttBarOwnProps;

/**
 * A bar in a `GanttRow`: a button at its time span.
 *
 * `tone` is the fill and `variant` the kind of time (`solid` booked work,
 * `outline` reserved time, `baseline` where a bar was before a change, `wait`
 * calendar time with no capacity). `locked` draws a dark left edge.
 *
 * @example
 * ```tsx
 * <GanttBar id="10468-2" name="10468-2 · Acme" label="10468-2" description="Ships Fri" start={a} end={b} tone="danger" />
 * ```
 */
export const GanttBar = (props: GanttBarProps) => {
  const {
    id,
    start,
    end,
    name,
    label,
    description,
    tooltipTitle,
    icon,
    lane = 0,
    movable = true,
    moveBlockedReason = null,
    onClick,
    tone,
    variant,
    locked,
    selected,
    dimmed,
    ...rest
  } = props;
  const ctx = useGanttContext('GanttBar');
  const row = useContext(GanttRowContext);
  if (!row) throw new Error('GanttBar must be inside a GanttRow.');
  const [className, otherProps] = splitProps(rest);

  const x = ctx.scale.x(start);
  const width = Math.max(3, ctx.scale.x(end) - x - 1);
  if (x >= ctx.scale.width || ctx.scale.x(end) <= 0) return null;

  const blocked = moveBlockedReason ?? (movable ? null : '');
  const canDrag = ctx.canMove && !ctx.readOnlyReason && blocked === null;
  const tryBlocked =
    ctx.canMove && (Boolean(ctx.readOnlyReason) || Boolean(blocked));
  const ref: GanttBarRef = {
    id,
    rowId: row.rowId,
    name,
    start,
    end,
    blocked: blocked || null,
  };
  // A bar that cannot move for no stated reason ignores the pointer as a drag.
  const dragSource = ctx.canMove && blocked !== '';
  const classes = ganttBar({
    tone:
      variant === 'baseline'
        ? 'none'
        : (tone ?? (variant === 'wait' ? 'yellow' : 'default')),
    variant,
    locked,
    selected,
    dimmed,
    interaction: canDrag
      ? 'grab'
      : tryBlocked && blocked !== ''
        ? 'blocked'
        : onClick
          ? 'click'
          : 'none',
  });

  const button = (
    <Box
      {...dsComponent('GanttBar')}
      as="button"
      type="button"
      className={cx(classes, className)}
      style={place({
        left: x + 0.5,
        width,
        top: row.barTop(lane),
        height: row.barHeight,
      })}
      tabIndex={-1}
      aria-label={name}
      data-gantt-bar={id}
      data-x={x}
      data-dragging={ctx.draggingBarId === id || undefined}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        if (ctx.clickSuppressed()) return;
        onClick?.(event);
      }}
      onKeyDown={(event) => ctx.onBarKeyDown(event, ref)}
      onPointerDown={
        dragSource ? (event) => ctx.onBarPointerDown(event, ref) : undefined
      }
      onPointerMove={ctx.onBarPointerMove}
      onPointerUp={ctx.onBarPointerUp}
      onPointerCancel={ctx.onBarPointerCancel}
      {...otherProps}
    >
      {icon && width > MIN_ICON_WIDTH ? icon : null}
      {width > MIN_LABEL_WIDTH ? (label ?? name) : null}
    </Box>
  );

  return description ? (
    <Tooltip
      title={tooltipTitle ?? name}
      text={description}
      placement="top"
      asChild
    >
      {button}
    </Tooltip>
  ) : (
    button
  );
};
