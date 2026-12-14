import { useContext } from 'react';

import { createPortal } from 'react-dom';

import { cx } from '@styled-system/css';
import { gantt } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { GanttRowContext, place, useGanttContext } from './GanttContext';

type GanttMarkerOwnProps = {
  /** Time of the marker. */
  at: Date;
  /** @default 'neutral' */
  tone?: 'neutral' | 'warning' | 'danger' | 'info';
  /**
   * `line` is dashed, such as a material date. `tick` is solid, such as a ship date.
   * @default 'line' outside a row, 'tick' inside one
   */
  variant?: 'line' | 'tick';
  /** Text in the header. Only for a marker across the whole chart. */
  label?: string;
};

/** Props for {@link GanttMarker}. */
export type GanttMarkerProps = Omit<
  BoxProps,
  keyof GanttMarkerOwnProps | 'children'
> &
  GanttMarkerOwnProps;

/**
 * A vertical line at one time. Inside a `GanttRow` it spans that row, such as
 * a ship date. Directly inside a `Gantt` it spans every row, with its label in
 * the header, such as the current time or a material date.
 *
 * @example
 * ```tsx
 * <GanttMarker at={materialDate} tone="warning" label="10468-2 material arrives" />
 * ```
 */
export const GanttMarker = (props: GanttMarkerProps) => {
  const { at, tone = 'neutral', variant, label, ...rest } = props;
  const { scale, overlayEl, axisEl } = useGanttContext('GanttMarker');
  const row = useContext(GanttRowContext);
  const [className, otherProps] = splitProps(rest);
  const classes = gantt({
    markerTone: tone,
    markerVariant: variant ?? (row ? 'tick' : 'line'),
  });
  const x = scale.x(at);
  if (x < 0 || x > scale.width) return null;
  const line = (
    <Box
      {...dsComponent('GanttMarker')}
      className={cx(classes.marker, className)}
      style={place({ left: Math.max(0, x - 1) })}
      aria-hidden
      {...otherProps}
    />
  );
  if (row) return line;
  return (
    <>
      {overlayEl && createPortal(line, overlayEl)}
      {axisEl &&
        label &&
        createPortal(
          <span className={classes.markerLabel} style={place({ left: x })}>
            {label}
          </span>,
          axisEl,
        )}
    </>
  );
};
