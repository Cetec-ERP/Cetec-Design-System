import { type ReactNode } from 'react';

import { cx } from '@styled-system/css';
import { gantt } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

import { useGanttContext } from './GanttContext';

type GanttGroupOwnProps = {
  /** Band text, pinned on the left while the days scroll. */
  label?: ReactNode;
  /** Quieter text after the label, such as "Pool of 4". */
  description?: ReactNode;
  /**
   * Band weight. `strong` for a group whose rows share work, such as a pool.
   * @default 'default'
   */
  emphasis?: 'default' | 'subtle' | 'strong';
  /** `GanttRow` elements. */
  children?: ReactNode;
};

/** Props for {@link GanttGroup}. */
export type GanttGroupProps = Omit<BoxProps, keyof GanttGroupOwnProps> &
  GanttGroupOwnProps;

/**
 * Rows under one band, such as an area or a pool. Without `label` and
 * `description`, the rows join the band above.
 *
 * @example
 * ```tsx
 * <GanttGroup label="CNC mills" description="Pool of 4 · work can move between these" emphasis="strong">
 *   <GanttRow id="cnc-1" label="CNC mill 1" />
 * </GanttGroup>
 * ```
 */
export const GanttGroup = (props: GanttGroupProps) => {
  const { label, description, emphasis = 'default', children, ...rest } = props;
  const { classes } = useGanttContext('GanttGroup');
  const groupClasses = gantt({ emphasis });
  const [className, otherProps] = splitProps(rest);
  const hasBand = Boolean(label || description);
  return (
    <Box
      {...dsComponent('GanttGroup')}
      className={cx(classes.group, className)}
      role="group"
      {...otherProps}
    >
      {hasBand && (
        <div className={groupClasses.groupBand}>
          <div className={groupClasses.groupLabel}>
            {label && <span>{label}</span>}
            {description && (
              <span className={classes.groupDescription}>{description}</span>
            )}
          </div>
        </div>
      )}
      {children}
    </Box>
  );
};
