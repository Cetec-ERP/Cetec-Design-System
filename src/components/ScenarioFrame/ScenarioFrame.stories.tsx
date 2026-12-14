import { useState } from 'react';

import { expect, userEvent, within } from 'storybook/test';

import { Box } from '../Box';
import { Button } from '../Button';
import { PageBanner } from '../PageBanner';
import { Text } from '../Text';

import { ScenarioFrame } from './ScenarioFrame';

import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * Marks a region whose changes are an unsaved scenario, such as a scheduling
 * what-if. One idea for this interaction, not a settled pattern.
 *
 * - The border is always there; only its color changes, so nothing shifts
 * - `header` sits on the top border while active, usually a `PageBanner`
 *   with the scenario's actions
 * - With `label`, the active frame is a named region
 */
const meta = {
  title: 'Components/ScenarioFrame',
  component: ScenarioFrame,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ScenarioFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

const Content = () => (
  <Box p="16" bg="bg.neutral.subtle" borderRadius="4">
    <Text>Content in the framed region keeps its place and state.</Text>
  </Box>
);

export const Active: Story = {
  args: {
    active: true,
    label: 'Scenario',
    header: (
      <PageBanner
        tone="warning"
        primaryAction={<Button>Review & apply</Button>}
      >
        Scenario. Nothing is saved until you apply it.
      </PageBanner>
    ),
    children: <Content />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('region', { name: 'Scenario' }),
    ).toBeVisible();
  },
};

export const Inactive: Story = {
  args: { active: false, children: <Content /> },
};

const ToggleExample = () => {
  const [active, setActive] = useState(false);
  return (
    <Box display="flex" flexDirection="column" gap="12">
      <Button onClick={() => setActive((a) => !a)}>
        {active ? 'Discard scenario' : 'Start scenario'}
      </Button>
      <ScenarioFrame
        active={active}
        label="Scenario"
        header={
          active ? <PageBanner tone="warning">Scenario</PageBanner> : undefined
        }
      >
        <Content />
      </ScenarioFrame>
    </Box>
  );
};

export const Toggle: Story = {
  args: { active: false, children: null },
  render: () => <ToggleExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start scenario' }),
    );
    await expect(
      canvas.getByRole('region', { name: 'Scenario' }),
    ).toBeVisible();
  },
};
