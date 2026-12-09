import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { HStack, VStack, Grid, Flex, Wrap } from '@styled-system/jsx';

import { Box } from '../Box';
import { BreakpointIndicator } from '../BreakpointIndicator';
import { Button } from '../Button';
import { Heading } from '../Heading';
import { Icon } from '../Icon';
import { Text } from '../Text';

import { Card } from './Card';

import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * Card component for containing content with optional interactivity.
 *
 * Features:
 * - Non-interactive by default (renders as div)
 * - Five visual variants: default, flat, sunken, ghost, overlay
 * - Polymorphic `as` prop for semantic elements (article, section, etc.)
 * - Interactive mode for clickable cards
 * - Auto-interactive when href or onClick is provided
 * - Accessible focus and disabled states
 */
const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'flat', 'ghost', 'sunken', 'overlay'],
      description: 'Visual style variants',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    interactive: {
      control: 'boolean',
      description:
        'Makes card interactive (clickable). Auto-set when href or onClick provided.',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state for interactive cards',
    },
    href: {
      control: 'text',
      description:
        'When provided, card renders as anchor and becomes interactive',
    },
    as: {
      control: 'select',
      options: ['div', 'article', 'section', 'aside', 'button', 'a'],
      description: 'Semantic element to render as',
      table: {
        defaultValue: { summary: 'div' },
      },
    },
    children: {
      control: false,
      description: 'Card content',
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof Card>;

// Click spy for buttons inside a card. It records clicks without a dialog.
const buttonClick = fn();

// Helper component for card content
const CardContent = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <VStack p="16" gap="8" alignItems="flex-start">
    <Heading level="h3">{title}</Heading>
    <Text>{description}</Text>
  </VStack>
);

export const Default: Story = {
  name: 'Static',
  render: () => (
    <Wrap justifyContent="center" gap="24" p="40">
      <Card>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
      <Card variant="overlay">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Overlay Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
    </Wrap>
  ),
};

export const Interactive: Story = {
  name: 'Interactive',
  render: (args) => (
    <Wrap justifyContent="center" gap="24" p="40">
      <Card onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost" onClick={args.onClick}>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
    </Wrap>
  ),
};

// Prevents navigation, so the test page stays where it is.
const linkClick = fn((event: MouseEvent) => event.preventDefault());

export const ClickHandler: Story = {
  name: 'Click Handler',
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: { onClick: fn() },
  render: (args) => (
    <HStack gap="16" p="16">
      <Card onClick={args.onClick}>
        <Text p="16">Enabled card</Text>
      </Card>
      <Card onClick={args.onClick} disabled>
        <Text p="16">Disabled card</Text>
      </Card>
      <Card href="#" onClick={linkClick}>
        <Text p="16">Enabled link card</Text>
      </Card>
      <Card href="#" onClick={linkClick} disabled>
        <Text p="16">Disabled link card</Text>
      </Card>
    </HStack>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const location = canvasElement.ownerDocument.location;
    linkClick.mockClear();

    await userEvent.click(canvas.getByRole('button', { name: 'Enabled card' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await expect(
      canvas.getByRole('button', { name: 'Disabled card' }),
    ).toBeDisabled();

    // A link card calls onClick.
    const link = canvas.getByRole('link', { name: 'Enabled link card' });
    await expect(link).toHaveAttribute('href', '#');
    await userEvent.click(link);
    await expect(linkClick).toHaveBeenCalledTimes(1);

    // A disabled link card neither calls onClick nor navigates. It has no
    // href, so a middle-click or the context menu cannot open it either. It
    // stays a focusable link, so a keyboard user can still reach it.
    const disabledLink = canvas.getByRole('link', {
      name: 'Disabled link card',
    });
    await expect(disabledLink).not.toHaveAttribute('href');
    await expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
    await expect(disabledLink).toHaveAttribute('tabindex', '0');
    // The disabled style turns off pointer events. Click anyway, as a
    // script or assistive technology can, to check the click guard.
    const urlBefore = location.href;
    await userEvent.click(disabledLink, { pointerEventsCheck: 0 });
    await expect(linkClick).toHaveBeenCalledTimes(1);
    await expect(location.href).toBe(urlBefore);
  },
};

export const DisabledLinkKeyboard: Story = {
  name: 'Test: keyboard on a disabled link card',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  args: { onClick: fn() },
  render: (args) => (
    <HStack gap="16" p="16">
      <Button>Start here</Button>
      <Card href="#disabled-link-target" onClick={args.onClick} disabled>
        <Text p="16">Disabled link card</Text>
      </Card>
    </HStack>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const disabledLink = canvas.getByRole('link', {
      name: 'Disabled link card',
    });

    // Record any click that would follow a link, then stop it, so a broken
    // card fails this check instead of leaving the test page.
    const followedLinks: string[] = [];
    const recordFollowedLink = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest('a[href]');
      if (anchor && !event.defaultPrevented) {
        followedLinks.push(anchor.getAttribute('href') ?? '');
      }
      event.preventDefault();
    };
    doc.addEventListener('click', recordFollowedLink);

    try {
      // Tab reaches the disabled link card, so a keyboard user can find it
      // and hear that it is disabled.
      await userEvent.click(canvas.getByRole('button', { name: 'Start here' }));
      await userEvent.tab();
      await waitFor(() => expect(disabledLink).toHaveFocus());

      // Enter neither calls onClick nor follows the link, and focus stays on
      // the card.
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(disabledLink).toHaveFocus());
      await expect(args.onClick).not.toHaveBeenCalled();
      await expect(followedLinks).toEqual([]);
    } finally {
      doc.removeEventListener('click', recordFollowedLink);
    }
  },
};

export const LinkCard: Story = {
  name: 'Link Card',
  render: () => (
    <Card href="#link-target">
      <Flex flexDir="column" p={'16'}>
        <Heading level="h3">Link Card</Heading>
        <Text>Renders as anchor element automatically.</Text>
      </Flex>
    </Card>
  ),
};

export const Disabled: Story = {
  name: 'Disabled states',
  render: () => (
    <Wrap justifyContent="center" gap="24" p="40">
      <Card disabled href="#link-target">
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Default Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
      <Card variant="flat" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Flat Card</Heading>
          <Text>Static card with flat style</Text>
        </Flex>
      </Card>
      <Card variant="sunken" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Sunken Card</Heading>
          <Text>Static with sunken background</Text>
        </Flex>
      </Card>
      <Card variant="ghost" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Ghost Card</Heading>
          <Text>Static with transparent background</Text>
        </Flex>
      </Card>
      <Card variant="overlay" disabled>
        <Flex flexDir="column" p={'16'}>
          <Heading level="h3">Overlay Card</Heading>
          <Text>Static card with shadow</Text>
        </Flex>
      </Card>
    </Wrap>
  ),
};

export const SemanticElements: Story = {
  render: () => (
    <Grid gridTemplateColumns="repeat(3, 1fr)" gap="16">
      <Card as="article">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            article
          </Box>
          <Text>For blog posts, news</Text>
        </VStack>
      </Card>
      <Card as="section" variant="flat">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            section
          </Box>
          <Text>For grouped content</Text>
        </VStack>
      </Card>
      <Card as="aside" variant="ghost">
        <VStack p="12" gap="4" alignItems="flex-start">
          <Box as="code" fontSize="14" color="blue.50">
            aside
          </Box>
          <Text>For supplementary content</Text>
        </VStack>
      </Card>
    </Grid>
  ),
  parameters: { controls: { disable: true } },
};

export const ConditionalBreakpoints: Story = {
  render: () => (
    <Grid
      w="full"
      h="full"
      position="relative"
      placeContent="center"
      alignItems="center"
      justifyItems="center"
      gap="16"
    >
      <Card
        p={{ base: '56', xs: '40', sm: '24', md: '16' }}
        variant={{
          base: 'sunken',
          xs: 'flat',
          sm: 'default',
        }}
      >
        Conditional Card
      </Card>
      <VStack gap="4">
        <Text
          textAlign="center"
          textStyle="mono.sm"
          _after={{
            display: 'inline',
            content: { base: '"56"', xs: '"40"', sm: '"24"', md: '"16"' },
            color: 'text.bold',
            fontWeight: 'bold',
          }}
        >
          Padding:{' '}
        </Text>
        <Text
          textAlign="center"
          textStyle="mono.sm"
          _after={{
            display: 'inline',
            content: {
              base: '"sunken"',
              xs: '"flat"',
              sm: '"default"',
            },
            color: 'text.bold',
            fontWeight: 'bold',
          }}
        >
          Variant:{' '}
        </Text>
      </VStack>
      <BreakpointIndicator />
    </Grid>
  ),
  parameters: { controls: { disable: true } },
};

export const ProductCard: Story = {
  name: 'Product Card',
  render: () => (
    <Card overflow="hidden">
      <VStack gap="0">
        <Box bg="blue.50" aspectRatio="wide" w="280" />
        <Flex flexDir="column" p="16" gap="8" alignItems="flex-start" w="full">
          <Heading level="h4">Product Name</Heading>
          <Text>$99.99</Text>
          <Button variant="primary" onClick={buttonClick}>
            Add to Cart
          </Button>
        </Flex>
      </VStack>
    </Card>
  ),
  parameters: { controls: { disable: true } },
};

/**
 * Profile card
 */
export const ProfileCard: Story = {
  name: 'Profile',
  render: () => (
    <Card variant="flat">
      <HStack p="16" gap="16">
        <Box
          bg="blue.60"
          w="64"
          h="64"
          borderRadius="100"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexShrink="0"
        >
          <Icon name="user" size="32" fill="icon.inverse" />
        </Box>
        <Flex flexDir="column" alignItems="flex-start" w="full">
          <Heading level="h4">Jane Doe</Heading>
          <Text color="text.muted">Product Designer</Text>
          <Button size="sm" mt="12">
            View Profile
          </Button>
        </Flex>
      </HStack>
    </Card>
  ),
  parameters: { controls: { disable: true } },
};

/**
 * Stats card
 */
export const StatsCard: Story = {
  name: 'Stats Card',
  render: () => (
    <HStack gap="16">
      <Card variant="overlay">
        <VStack p="16" gap="4" alignItems="flex-start">
          <Text color="text.subtlest" fontSize="14">
            Total Users
          </Text>
          <Heading level="h2">12,345</Heading>
          <Text color="text.subtlest" fontSize="14">
            +12% from last month
          </Text>
        </VStack>
      </Card>
      <Card variant="overlay">
        <VStack p="16" gap="4" alignItems="flex-start">
          <Text color="text.subtlest" fontSize="14">
            Revenue
          </Text>
          <Heading level="h2">$54,321</Heading>
          <Text color="text.subtlest" fontSize="14">
            +8% from last month
          </Text>
        </VStack>
      </Card>
    </HStack>
  ),
  parameters: { controls: { disable: true } },
};

/**
 * Card grid layout
 */
export const CardGrid: Story = {
  render: () => (
    <Grid gridTemplateColumns="repeat(3, 1fr)" gap="16" w="4xl" p="40">
      {[1, 2, 3, 4, 5, 6].map((cardNumber) => (
        <Card key={`card-${cardNumber}`} variant="flat" interactive>
          <VStack p="16" gap="8" alignItems="flex-start">
            <Heading level="h4">Card {cardNumber}</Heading>
            <Text>Card content goes here.</Text>
          </VStack>
        </Card>
      ))}
    </Grid>
  ),
  parameters: { controls: { disable: true } },
};

/**
 * Interactive vs Non-interactive comparison
 */
export const InteractiveComparison: Story = {
  name: 'Interactive vs Non-interactive',
  render: (args) => (
    <VStack gap="24" alignItems="flex-start">
      <div>
        <Box mb="8" fontSize="14" fontWeight="bold">
          Non-Interactive (Content Container)
        </Box>
        <Card>
          <VStack p="16" gap="0" alignItems="flex-start">
            <Heading level="h4">Static Card</Heading>
            <Text>This is a content container. No hover effects.</Text>
            <Button variant="primary" mt="16" onClick={buttonClick}>
              Action Inside
            </Button>
          </VStack>
        </Card>
      </div>
      <div>
        <Box mb="8" fontSize="14" fontWeight="bold">
          Interactive (Clickable Card)
        </Box>
        <Card onClick={args.onClick}>
          <VStack p="16" gap="8" alignItems="flex-start">
            <Heading level="h4">Clickable Card</Heading>
            <Text>The entire card is clickable. Hover to see effects.</Text>
          </VStack>
        </Card>
      </div>
    </VStack>
  ),
  parameters: { controls: { disable: true } },
};

// ============================================================================
// Interactive Playground
// ============================================================================

/**
 * Interactive playground to test all props
 */
export const Playground: Story = {
  args: {
    interactive: false,
    disabled: false,
    children: (
      <CardContent
        title="Playground Card"
        description="Adjust the controls to see different variations."
      />
    ),
  },
};
