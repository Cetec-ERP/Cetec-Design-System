import { cx } from '@styled-system/css';
import { gantt } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { Tooltip } from '~/components/Tooltip';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { place, useGanttContext } from './GanttContext';

type GanttLoadOwnProps = {
  /** Start of the period, usually a day. */
  start: Date;
  /** End of the period. */
  end: Date;
  /**
   * How booked the period is: `ok` green, `high` yellow, `full` red.
   * @default 'none'
   */
  level?: 'none' | 'ok' | 'high' | 'full';
  /** Tooltip text, such as "82% of 8 h booked". */
  text?: string;
  /** Tooltip title, such as the day. */
  title?: string;
};

/** Props for {@link GanttLoad}. */
export type GanttLoadProps = Omit<
  BoxProps,
  keyof GanttLoadOwnProps | 'children'
> &
  GanttLoadOwnProps;

/**
 * A load cell in the strip above a row's bars. Set `showLoad` on the row.
 * The strip is hover only, so give the same numbers in the row's `summary`.
 *
 * @example
 * ```tsx
 * <GanttLoad start={mon} end={tue} level="full" title="Mon, Oct 12" text="100% of 8 h booked" />
 * ```
 */
export const GanttLoad = (props: GanttLoadProps) => {
  const { start, end, level = 'none', text, title, ...rest } = props;
  const { scale } = useGanttContext('GanttLoad');
  const [className, otherProps] = splitProps(rest);
  const x = scale.x(start);
  const width = scale.x(end) - x;
  if (width <= 0) return null;
  const cell = (
    <Box
      {...dsComponent('GanttLoad')}
      className={cx(gantt({ loadLevel: level }).load, className)}
      style={place({ left: x, width })}
      data-level={level}
      {...otherProps}
    />
  );
  return text ? (
    <Tooltip text={text} title={title} placement="top" asChild>
      {cell}
    </Tooltip>
  ) : (
    cell
  );
};
