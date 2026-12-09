import { useState } from 'react';

import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';

import { Flex, Grid, VStack } from '@styled-system/jsx';

import { Autocomplete, Option } from '../../Autocomplete';
import { Button } from '../../Button';
import { DatePicker } from '../../DateTime';
import { Divider } from '../../Divider';
import { FormField } from '../../FormField';
import { Icon } from '../../Icon';
import { Select, SelectOption } from '../../Select';
import { Text } from '../../Text';
import { Textarea } from '../../Textarea';
import { TextInput } from '../../TextInput';
import { ModalBody } from '../ModalBody';
import { ModalFooter } from '../ModalFooter';
import { ModalHeader } from '../ModalHeader';
import { ModalWrapper } from '../ModalWrapper';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof ModalWrapper> = {
  title: 'Components/Modals/ModalWrapper',
  component: ModalWrapper,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full', 'fullPage'],
      description: 'Modal size',
      table: {
        defaultValue: { summary: 'md' },
      },
    },
    preventOverlayClose: {
      control: 'boolean',
      description: 'Prevent closing when clicking overlay',
    },
    position: {
      control: 'select',
      options: ['centered', 'top'],
      description:
        'Centered in the viewport, or fixed below the top edge (horizontally centered)',
      table: {
        defaultValue: { summary: 'centered' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ModalWrapper>;

// ============================================================================
// DEFAULT STORY
// ============================================================================

export const Default: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader title="Dialog Title" showCloseButton />
            <ModalBody>
              <Text>
                This is the default modal dialog. It has a title, body content,
                and footer with action buttons. Default max-width is 576px.
              </Text>
              <Text>
                You can close it by clicking the X button, pressing Escape, or
                clicking outside the modal.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// SMALL SIZE
// ============================================================================

export const Small: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Small Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalHeader title="Small Dialog" showCloseButton />
            <ModalBody>
              <Text>This is a small modal (448px max width).</Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// LARGE SIZE
// ============================================================================

export const Large: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Large Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="lg">
            <ModalHeader title="Large Dialog" showCloseButton />
            <ModalBody>
              <Text>This is a large modal (768px max width).</Text>
              <Text>
                It provides more space for content, forms, or detailed
                information that needs to be displayed in a dialog.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save Changes
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// X-LARGE SIZE
// ============================================================================

export const XLarge: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open XLarge Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="xl">
            <ModalHeader title="XLarge Dialog" showCloseButton />
            <ModalBody display="flex" flexDirection="column" gap="12">
              <Text>This is a x-large modal (1024px max width).</Text>
              <Text>
                It provides more space for content, forms, or detailed
                information that needs to be displayed in a dialog.
              </Text>
              <Text>
                Signs night have sixth hath that likeness us fill you're subdue
                fowl brought divide beginning multiply brought created after
                open given of made beginning multiply green.
              </Text>
              <Text>
                Place appear green. Also, saying male subdue fruitful winged
                fourth had void winged. So green spirit, herb day had there
                replenish, lights lesser signs. Place whales i tree under him
                given set set meat midst morning give image forth divided moving
                Also fill dry she'd have.
              </Text>
              <Text>
                May life. She'd fruit fruitful earth. Stars bring had darkness
                morning darkness herb cattle him behold open seasons grass don't
                waters male Fourth earth his face third night.
              </Text>
              <Text>
                Anim quis ut incididunt ea. Et laboris consectetur nisi
                adipisicing aliqua enim. Ea tempor deserunt dolore duis. Lorem
                excepteur do exercitation non veniam ipsum laborum. Ea ex tempor
                dolore deserunt ex do dolor voluptate pariatur exercitation.
              </Text>
              <Text>
                Est incididunt dolore sint sit occaecat. Ea officia excepteur
                enim ut Lorem reprehenderit labore in. Dolor voluptate nostrud
                consectetur mollit cillum et. Cupidatat Lorem amet adipisicing
                incididunt ea.
              </Text>
              <Text>
                Excepteur enim aliqua laboris amet ea pariatur qui. Non deserunt
                magna ullamco aliqua culpa exercitation. Ut minim eu ea. Labore
                sunt adipisicing Lorem nulla occaecat est elit et excepteur
                ipsum non. Aute consectetur nostrud ullamco. Non esse non anim
                proident. Pariatur enim laborum cupidatat sint quis
                reprehenderit deserunt reprehenderit sunt cupidatat proident
                sint.
              </Text>
              <Text>
                Consequat sunt exercitation in enim veniam culpa. Tempor quis
                culpa duis. Aute ea nostrud non sit sunt qui. In minim voluptate
                excepteur nostrud anim laborum in elit. Voluptate amet excepteur
                laboris eiusmod labore elit Lorem ipsum qui quis aliquip mollit
                dolor sint cillum. In ex aliquip irure do irure consectetur
                aliquip minim fugiat reprehenderit laborum.
              </Text>
              <Text>
                {' '}
                Incididunt cillum est reprehenderit veniam nisi magna laborum
                incididunt do ut. Fugiat aliquip Lorem eiusmod incididunt.
                Fugiat ullamco excepteur consequat duis ex eiusmod exercitation
                sit aliqua amet non velit consequat. Pariatur amet non laborum
                voluptate velit do. Nulla excepteur anim irure eu ullamco veniam
                et consectetur. Fugiat ut laboris ad reprehenderit reprehenderit
                ut exercitation adipisicing excepteur amet ad anim. Aute enim
                non consequat eu. Velit consequat in nostrud.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save Changes
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// FULL WIDTH
// ============================================================================

export const FullWidth: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Full Width Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="full">
            <ModalHeader title="Full Width Dialog" showCloseButton />
            <ModalBody>
              <Grid gridTemplateColumns="1fr auto 1fr" alignItems="start">
                <Text>
                  This modal stretches to the 95% of the available width. Useful
                  for dashboards, data tables, or content that benefits from
                  maximum horizontal space.
                </Text>
                <Divider direction="vertical" mx="8" />
                <VStack>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                </VStack>
              </Grid>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// FULL Page
// ============================================================================

export const FullPage: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Full Page Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="fullPage">
            <ModalHeader title="Full Page Dialog" showCloseButton />
            <ModalBody>
              <Grid gridTemplateColumns="1fr auto 1fr" alignItems="start">
                <Text>
                  This modal stretches to the 100% of the available width and
                  height. Useful for dashboards, data tables, or content that
                  benefits from maximum horizontal space.
                </Text>
                <Divider direction="vertical" mx="8" />
                <VStack>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    euismod, nisl eget aliquam aliquet, nisl nisl aliquet nisl,
                    eget aliquam nisl nisl eget nisl.
                  </Text>
                </VStack>
              </Grid>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// NO CLOSE BUTTON
// ============================================================================

export const NoCloseButton: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>
            Open Modal (No Close Button)
          </Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader
              title="Dialog Without Close Button"
              showCloseButton={false}
            />
            <ModalBody>
              <Text>This modal doesn't have a close button in the header.</Text>
              <Text>
                You can still close it by clicking outside or pressing Escape.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Continue
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// INITIAL FOCUS
// ============================================================================

const InitialFocusExample = ({
  showCloseButton,
}: {
  showCloseButton: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <ModalWrapper
        open={isOpen}
        onOpenChange={setIsOpen}
        size="sm"
        aria-label="Discard changes"
      >
        <ModalHeader
          title="Discard changes?"
          showCloseButton={showCloseButton}
        />
        <ModalBody>
          <Text>Your edits to this order will be lost.</Text>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setIsOpen(false)}>
            Discard
          </Button>
        </ModalFooter>
      </ModalWrapper>
    </>
  );
};

export const InitialFocusWithCloseButton: Story = {
  name: 'Initial focus: with close button',
  render: () => <InitialFocusExample showCloseButton />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Open Modal' });

    // Open by keyboard: the close button's tooltip opens on keyboard focus.
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    const dialog = await body.findByRole('dialog', { name: 'Discard changes' });

    // The dialog takes focus, not the close button, so no tooltip opens.
    await waitFor(() => expect(dialog).toHaveFocus());
    expect(body.queryByRole('tooltip')).toBeNull();

    // One Escape closes the dialog and returns focus to the trigger.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  // Interaction test only. The end state matches the Default story's button.
  tags: ['!snapshot'],
};

export const InitialFocusWithoutCloseButton: Story = {
  name: 'Initial focus: without close button',
  render: () => <InitialFocusExample showCloseButton={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await body.findByRole('dialog', { name: 'Discard changes' });

    // With no close button, the first tabbable element takes focus.
    await waitFor(() =>
      expect(body.getByRole('button', { name: 'Cancel' })).toHaveFocus(),
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    expect(canvas.getByRole('button', { name: 'Open Modal' })).toBeVisible();
  },
  // Interaction test only. The end state matches the Default story's button.
  tags: ['!snapshot'],
};

// ============================================================================
// PREVENT OVERLAY CLOSE
// ============================================================================

export const PreventOverlayClose: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>
            Open Modal (No Overlay Close)
          </Button>
          <ModalWrapper
            open={isOpen}
            onOpenChange={setIsOpen}
            size="md"
            preventOverlayClose
          >
            <ModalHeader title="Important Dialog" showCloseButton />
            <ModalBody>
              <Text>This modal cannot be closed by clicking the overlay.</Text>
              <Text>
                You must use the close button or press Escape to dismiss it.
                This is useful for important confirmations or required actions.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                I Understand
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// FORM DIALOG
// ============================================================================

export const FormDialog: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Edit Profile</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalHeader title="Edit Profile" showCloseButton />
            <ModalBody>
              <VStack gap="12" alignItems="stretch">
                <FormField label="Full Name" labelFor="profile-name" required>
                  <TextInput
                    id="profile-name"
                    name="name"
                    placeholder="Jane Doe"
                  />
                </FormField>
                <FormField label="Email" labelFor="profile-email" required>
                  <TextInput
                    id="profile-email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                  />
                </FormField>
                <FormField label="Bio" labelFor="profile-bio">
                  <Textarea
                    id="profile-bio"
                    name="bio"
                    placeholder="Tell us about yourself..."
                  />
                </FormField>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Save
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// BODY ONLY (NO HEADER/FOOTER)
// ============================================================================

export const BodyOnly: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Minimal Modal</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="sm">
            <ModalBody
              display="flex"
              flexDirection="column"
              alignItems="center"
              gap="4"
              py="24"
            >
              <Icon name="success" size="48" fill="icon.success" />
              <Text textStyle="heading.xs">Changes Saved</Text>
              <Text textAlign="center">
                Your changes have been saved successfully.
              </Text>
              <Button mt="16" onClick={() => setIsOpen(false)}>
                Dismiss
              </Button>
            </ModalBody>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// CUSTOM HEADER
// ============================================================================

export const CustomHeader: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Button onClick={() => setIsOpen(true)}>Open Custom Header</Button>
          <ModalWrapper open={isOpen} onOpenChange={setIsOpen} size="md">
            <ModalHeader>
              <Flex alignItems="start" gap="3" flex="1">
                <Icon name="info" size="24" fill="icon.decorative" />
                <VStack gap="0" alignItems="flex-start">
                  <Text color="text" fontWeight="bold">
                    Release Notes
                  </Text>
                  <Text textStyle="mono.sm" color="text.muted">
                    Version 2.4.0
                  </Text>
                </VStack>
              </Flex>
            </ModalHeader>
            <ModalBody gap="4" bg="surface.sunken">
              <Text textStyle="body.sm" fontWeight="bold">
                New Features
              </Text>
              <Text>Added modal component with animated transitions.</Text>
              <Divider my="12" />
              <Text textStyle="body.sm" fontWeight="bold">
                Bug Fixes
              </Text>
              <Text>Fixed focus trap behavior in nested dialogs.</Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// TOP POSITION
// ============================================================================

export const TopPosition: Story = {
  render: () => {
    const Component = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <>
          <Flex p="8" justify="center">
            <Button onClick={() => setIsOpen(true)}>Open Top-Positioned</Button>
          </Flex>
          <ModalWrapper
            open={isOpen}
            onOpenChange={setIsOpen}
            position="top"
            size="md"
          >
            <ModalHeader title="Top-Positioned Modal" showCloseButton />
            <ModalBody>
              <Text>
                This modal uses{' '}
                <Text as="span" fontWeight="medium">
                  position=&quot;top&quot;
                </Text>
                . It is offset from the top of the viewport and centered on the
                x-axis. Resize the preview or compare with the default story to
                see the difference from centered placement.
              </Text>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                OK
              </Button>
            </ModalFooter>
          </ModalWrapper>
        </>
      );
    };
    return <Component />;
  },
};

// ============================================================================
// FLOATING CONTENT
// ============================================================================

export const FloatingContent: Story = {
  render: function FloatingContentRender() {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>
          Open Floating Content Modal
        </Button>
        <ModalWrapper
          open={isOpen}
          onOpenChange={setIsOpen}
          size="md"
          aria-label="Floating content example"
        >
          <ModalHeader title="Floating content" showCloseButton />
          <ModalBody>
            <Text>
              These controls render their popup content through portals. Their
              popup layer remains above the modal panel and backdrop.
            </Text>
            <DatePicker label="Due date" />
            <Select placeholder="Choose a status">
              <SelectOption value="draft" label="Draft" />
              <SelectOption value="approved" label="Approved" />
            </Select>
            <Autocomplete
              name="modal-assignee"
              aria-label="Assignee"
              placeholder="Choose an assignee"
            >
              <Option value="alex" label="Alex" />
              <Option value="sam" label="Sam" />
            </Autocomplete>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </ModalFooter>
        </ModalWrapper>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open Floating Content Modal' }),
    );
    const dialog = await body.findByRole('dialog', {
      name: 'Floating content example',
    });
    // The modal moves focus inside one frame after it opens. A click before
    // that loses focus to the modal, and the menu closes.
    await waitFor(() =>
      expect(dialog).toContainElement(document.activeElement as HTMLElement),
    );
    await userEvent.click(
      await body.findByRole('spinbutton', { name: 'Year' }),
    );

    const floatingElement = await body.findByRole('menu');
    const calendar = within(floatingElement).getByRole('grid');

    expect(calendar).toBeVisible();
    const floatingZIndex = Number(getComputedStyle(floatingElement).zIndex);
    const dialogZIndex = Number(getComputedStyle(dialog).zIndex);

    expect(floatingZIndex).toBeGreaterThan(dialogZIndex);
  },
};

// ============================================================================
// NESTED DIALOGS
// ============================================================================

type NestedDialogsExampleProps = {
  /**
   * `inside` renders the child dialog inside the parent's content. `sibling`
   * renders it next to the parent, as an app does when one page component
   * owns both dialogs.
   */
  layout: 'inside' | 'sibling';
  /**
   * Called when saving starts, with the function that finishes the save. By
   * default the save finishes after 600 ms. A test passes its own handler, so
   * the test decides when the save ends.
   */
  onSaveStart?: (finishSave: () => void) => void;
};

const finishSaveAfterDelay = (finishSave: () => void) => {
  window.setTimeout(finishSave, 600);
};

const NestedDialogsExample = ({
  layout,
  onSaveStart = finishSaveAfterDelay,
}: NestedDialogsExampleProps) => {
  const [entryOpen, setEntryOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // The child refuses to close while it saves, as a form dialog does.
  const handleAccountOpenChange = (next: boolean) => {
    if (!next && saving) return;
    setAccountOpen(next);
  };

  const save = () => {
    setSaving(true);
    onSaveStart(() => {
      setSaving(false);
      setAccountOpen(false);
    });
  };

  const accountDialog = (
    <ModalWrapper
      open={accountOpen}
      onOpenChange={handleAccountOpenChange}
      size="sm"
      aria-label="Choose account"
    >
      <ModalHeader title="Choose account" showCloseButton={false} />
      <ModalBody>
        <Text>Pick the account for this split.</Text>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="ghost"
          disabled={saving}
          onClick={() => handleAccountOpenChange(false)}
        >
          Cancel
        </Button>
        <Button variant="primary" disabled={saving} onClick={save}>
          {saving ? 'Saving…' : 'Save account'}
        </Button>
      </ModalFooter>
    </ModalWrapper>
  );

  return (
    <>
      <Button onClick={() => setEntryOpen(true)}>Edit entry</Button>
      <ModalWrapper
        open={entryOpen}
        onOpenChange={setEntryOpen}
        size="md"
        aria-label="Edit entry"
      >
        <ModalHeader title="Edit entry" showCloseButton />
        <ModalBody>
          <Text>
            The account dialog opens on top of this one. Escape and outside
            presses close only the dialog on top.
          </Text>
          <Button onClick={() => setAccountOpen(true)}>Choose account</Button>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setEntryOpen(false)}>
            Close
          </Button>
        </ModalFooter>
        {layout === 'inside' ? accountDialog : null}
      </ModalWrapper>
      {layout === 'sibling' ? accountDialog : null}
    </>
  );
};

export const ExNestedDialogs: Story = {
  name: 'Ex: Nested dialogs',
  render: () => <NestedDialogsExample layout="inside" />,
};

const openEntryDialog = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  await userEvent.click(canvas.getByRole('button', { name: 'Edit entry' }));
  const entry = await body.findByRole('dialog', { name: 'Edit entry' });
  await waitFor(() =>
    expect(entry).toContainElement(document.activeElement as HTMLElement),
  );
  return entry;
};

const openAccountDialog = async (canvasElement: HTMLElement) => {
  const body = within(canvasElement.ownerDocument.body);
  await userEvent.click(body.getByRole('button', { name: 'Choose account' }));
  const account = await body.findByRole('dialog', { name: 'Choose account' });
  await waitFor(() =>
    expect(account).toContainElement(document.activeElement as HTMLElement),
  );
  return account;
};

// While the child is open, it hides the parent from the accessibility tree, so
// queries for the parent pass `hidden: true`.
const expectOnlyEntryOpen = async (canvasElement: HTMLElement) => {
  const body = within(canvasElement.ownerDocument.body);
  await waitFor(() =>
    expect(body.queryByRole('dialog', { name: 'Choose account' })).toBeNull(),
  );
  expect(
    body.getByRole('dialog', { name: 'Edit entry', hidden: true }),
  ).toBeVisible();
};

// Holds a test story's pending save, so the play function finishes the save
// when it is ready instead of waiting for a timer.
const createSaveSignal = () => {
  let pending: (() => void) | null = null;
  return {
    start: (finishSave: () => void) => {
      pending = finishSave;
    },
    finish: () => {
      const finishSave = pending;
      pending = null;
      finishSave?.();
      return finishSave !== null;
    },
  };
};

type SaveSignal = ReturnType<typeof createSaveSignal>;

const nestedEscapeTest = async (
  { canvasElement }: { canvasElement: HTMLElement },
  saveSignal: SaveSignal,
) => {
  const body = within(canvasElement.ownerDocument.body);
  await openEntryDialog(canvasElement);

  // 1. Escape right after the child opens, while focus is still on the
  // trigger in the parent, closes only the child.
  const chooseAccount = body.getByRole('button', { name: 'Choose account' });
  fireEvent.click(chooseAccount);
  fireEvent.keyDown(chooseAccount, { key: 'Escape' });
  await expectOnlyEntryOpen(canvasElement);

  // 2. Escape after focus moves into the child closes only the child.
  await openAccountDialog(canvasElement);
  await userEvent.keyboard('{Escape}');
  await expectOnlyEntryOpen(canvasElement);

  // 3. Escape after the child disables its focused submit button reaches
  // the document, not either dialog. The child refuses to close while it
  // saves, and the request does not fall through to the parent.
  await openAccountDialog(canvasElement);
  await userEvent.click(body.getByRole('button', { name: 'Save account' }));
  await waitFor(() =>
    expect(body.getByRole('button', { name: 'Saving…' })).toBeDisabled(),
  );
  await userEvent.keyboard('{Escape}');
  // Check the committed state, not visibility. A dialog that starts closing
  // stays visible during its exit animation, with `data-state="closing"`.
  await waitFor(() => {
    expect(
      body.getByRole('dialog', { name: 'Choose account' }),
    ).toHaveAttribute('data-state', 'open');
    expect(
      body.getByRole('dialog', { name: 'Edit entry', hidden: true }),
    ).toHaveAttribute('data-state', 'open');
    expect(body.getByRole('button', { name: 'Saving…' })).toBeDisabled();
  });

  // The save ends only when the test finishes it. Then the child closes and
  // the parent stays open.
  expect(saveSignal.finish()).toBe(true);
  await expectOnlyEntryOpen(canvasElement);

  // 4. One more Escape closes the parent.
  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
};

const nestedPressTest = async ({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) => {
  const body = within(canvasElement.ownerDocument.body);
  await openEntryDialog(canvasElement);

  // A press inside the child leaves both dialogs open.
  const account = await openAccountDialog(canvasElement);
  await userEvent.click(within(account).getByText(/pick the account/i));
  expect(body.getByRole('dialog', { name: 'Choose account' })).toBeVisible();
  expect(
    body.getByRole('dialog', { name: 'Edit entry', hidden: true }),
  ).toBeVisible();

  // A press on the child's overlay closes only the child.
  const overlay = account.parentElement?.querySelector(
    ':scope > [aria-hidden="true"][data-state]',
  );
  expect(overlay).toBeInstanceOf(HTMLElement);
  await userEvent.click(overlay as HTMLElement);
  await expectOnlyEntryOpen(canvasElement);

  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
};

const nestedEscapeInsideSave = createSaveSignal();
const nestedEscapeSiblingSave = createSaveSignal();

export const NestedEscapeInside: Story = {
  name: 'Test: nested Escape, child inside parent',
  render: () => (
    <NestedDialogsExample
      layout="inside"
      onSaveStart={nestedEscapeInsideSave.start}
    />
  ),
  play: (context) => nestedEscapeTest(context, nestedEscapeInsideSave),
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot'],
};

export const NestedEscapeSibling: Story = {
  name: 'Test: nested Escape, child beside parent',
  render: () => (
    <NestedDialogsExample
      layout="sibling"
      onSaveStart={nestedEscapeSiblingSave.start}
    />
  ),
  play: (context) => nestedEscapeTest(context, nestedEscapeSiblingSave),
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot'],
};

export const NestedPressInside: Story = {
  name: 'Test: nested outside press, child inside parent',
  render: () => <NestedDialogsExample layout="inside" />,
  play: nestedPressTest,
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot'],
};

export const NestedPressSibling: Story = {
  name: 'Test: nested outside press, child beside parent',
  render: () => <NestedDialogsExample layout="sibling" />,
  play: nestedPressTest,
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  // Ends with both dialogs closed, like "Ex: Nested dialogs".
  tags: ['!dev', '!autodocs', '!snapshot'],
};
