import type { ReactNode } from 'react';

import { cx } from '@styled-system/css';
import { scenarioFrame } from '@styled-system/recipes';

import { Box, type BoxProps } from '~/components/Box';
import { dsComponent } from '~/utils/dsComponent';
import { splitProps } from '~/utils/splitProps';

/** Props for {@link ScenarioFrame}. */
export type ScenarioFrameProps = Omit<BoxProps, 'children'> & {
  /** Draws the frame and shows `header`. */
  active: boolean;
  /** Shown along the top border while active, usually a `PageBanner` with the scenario's actions. */
  header?: ReactNode;
  /** Accessible name for the framed region while active. */
  label?: string;
  children: ReactNode;
};

/**
 * Marks a region whose changes are an unsaved scenario.
 * The tree keeps its shape when `active` toggles, so children keep their state.
 */
export const ScenarioFrame = ({
  active,
  header,
  label,
  children,
  ...rest
}: ScenarioFrameProps) => {
  const classes = scenarioFrame({ active });
  const [className, otherProps] = splitProps(rest);
  const region = active && label ? { role: 'region', 'aria-label': label } : {};

  return (
    <Box
      {...dsComponent('ScenarioFrame')}
      className={cx(classes.root, className)}
      data-active={active}
      {...region}
      {...otherProps}
    >
      {active && header}
      <Box className={classes.body}>{children}</Box>
    </Box>
  );
};
