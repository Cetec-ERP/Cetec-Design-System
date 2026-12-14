import { cx } from '@styled-system/css';
import { gantt } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { useLocale } from '~/system/context/useLocale';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { place, useGanttContext } from './GanttContext';

/** Ranges narrower than this hide their text. */
const MIN_TEXT_WIDTH = 40;

/** Why a row cannot work during a {@link GanttRange}. */
export type GanttRangeKind = 'offShift' | 'down' | 'unavailable';

type GanttRangeOwnProps = {
  /** Start time. */
  start: Date;
  /** End time. */
  end: Date;
  /**
   * Why the row cannot work then. `down` and `unavailable` are darker.
   * @default 'offShift'
   */
  kind?: GanttRangeKind;
  /** Text in the range. Defaults to the locale text for `kind`; `null` hides it. */
  label?: string | null;
};

/** Props for {@link GanttRange}. */
export type GanttRangeProps = Omit<
  BoxProps,
  keyof GanttRangeOwnProps | 'children'
> &
  GanttRangeOwnProps;

/**
 * Hatched time in a `GanttRow` when it cannot work: off shift, down or
 * unavailable. Bars are drawn over it.
 *
 * @example
 * ```tsx
 * <GanttRange start={wed10am} end={wed1pm} kind="down" />
 * ```
 */
export const GanttRange = (props: GanttRangeProps) => {
  const { start, end, kind = 'offShift', label, ...rest } = props;
  const { scale, hatchId } = useGanttContext('GanttRange');
  const { labels } = useLocale();
  const [className, otherProps] = splitProps(rest);
  const classes = gantt({ rangeKind: kind });
  const x = scale.x(start);
  const width = scale.x(end) - x;
  if (width <= 0) return null;
  const text =
    label === undefined
      ? {
          offShift: labels.ganttOffShift,
          down: labels.ganttDown,
          unavailable: labels.ganttUnavailable,
        }[kind]
      : label;
  return (
    <Box
      {...dsComponent('GanttRange')}
      className={cx(classes.range, className)}
      style={place({ left: x, width })}
      data-kind={kind}
      {...otherProps}
    >
      <svg className={classes.rangeHatch} aria-hidden focusable="false">
        <rect width="100%" height="100%" fill={`url(#${hatchId})`} />
      </svg>
      {text && width > MIN_TEXT_WIDTH && (
        <span className={classes.rangeText}>{text}</span>
      )}
    </Box>
  );
};
