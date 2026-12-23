import { useState, type ChangeEvent } from 'react';

import { expect, userEvent, waitFor, within } from 'storybook/test';

import { HStack, VStack } from '@styled-system/jsx';

import { Button } from '../../Button';
import { FormField } from '../../FormField';
import { TextInput } from '../../TextInput';
import { Modal, type ModalSubmitButtonProps } from '../Modal';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modals/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Pre-built form modal with TanStack Form wiring and default footer actions. Use `ModalWrapper` when you need full compositional control.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  name: 'Default',
  render: function DefaultRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Create process</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Create Process"
          submitLabel="Create"
          size="sm"
          defaultValues={{ name: '' }}
          onSubmit={async ({ close }) => {
            close();
          }}
        >
          {(form) => (
            <form.Field name="name">
              {(field) => (
                <FormField label="Process Name" labelFor="processName">
                  <TextInput
                    id="processName"
                    name="processName"
                    value={field.state.value}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      field.handleChange(event.target.value)
                    }
                    autoFocus
                  />
                </FormField>
              )}
            </form.Field>
          )}
        </Modal>
      </>
    );
  },
};

export const ValidationErrors: Story = {
  name: 'Validation Errors',
  render: function ValidationErrorsRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Edit profile</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Edit Profile"
          submitLabel="Save"
          size="sm"
          defaultValues={{ name: '', email: '' }}
          onSubmit={async ({ close }) => {
            close();
          }}
        >
          {(form) => (
            <VStack gap="12" alignItems="stretch">
              <form.Field
                name="name"
                validators={{
                  onChange: ({ value }) =>
                    !value.trim() ? 'Name is required' : undefined,
                }}
              >
                {(field) => (
                  <FormField
                    label="Full Name"
                    labelFor="profile-name"
                    required
                    invalid={!field.state.meta.isValid}
                    errorText={field.state.meta.errors.join(', ')}
                  >
                    <TextInput
                      id="profile-name"
                      name="name"
                      value={field.state.value}
                      onChange={(event: ChangeEvent<HTMLInputElement>) =>
                        field.handleChange(event.target.value)
                      }
                    />
                  </FormField>
                )}
              </form.Field>
              <form.Field
                name="email"
                validators={{
                  onChange: ({ value }) =>
                    !value.includes('@') ? 'Enter a valid email' : undefined,
                }}
              >
                {(field) => (
                  <FormField
                    label="Email"
                    labelFor="profile-email"
                    required
                    invalid={!field.state.meta.isValid}
                    errorText={field.state.meta.errors.join(', ')}
                  >
                    <TextInput
                      id="profile-email"
                      name="email"
                      type="email"
                      value={field.state.value}
                      onChange={(event: ChangeEvent<HTMLInputElement>) =>
                        field.handleChange(event.target.value)
                      }
                    />
                  </FormField>
                )}
              </form.Field>
            </VStack>
          )}
        </Modal>
      </>
    );
  },
};

export const AsyncSubmit: Story = {
  name: 'Async Submit',
  render: function AsyncSubmitRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Create project</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Create Project"
          submitLabel="Create"
          size="sm"
          defaultValues={{ name: '' }}
          onSubmit={async ({ close }) => {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            close();
          }}
        >
          {(form) => (
            <form.Field name="name">
              {(field) => (
                <FormField label="Project Name" labelFor="projectName">
                  <TextInput
                    id="projectName"
                    name="projectName"
                    value={field.state.value}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      field.handleChange(event.target.value)
                    }
                  />
                </FormField>
              )}
            </form.Field>
          )}
        </Modal>
      </>
    );
  },
};

export const CustomFooter: Story = {
  name: 'Custom Footer',
  parameters: {
    docs: {
      description: {
        story:
          'Use the `footer` prop for non-standard action layouts. Submit wiring is consumer-owned; prefer `ModalWrapper` when the footer must call `form.handleSubmit()`.',
      },
    },
  },
  render: function CustomFooterRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Batch close</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Close Selected Quotes"
          defaultValues={{ resolution: '' }}
          onSubmit={async ({ close }) => {
            close();
          }}
          footer={
            <>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => setOpen(false)}
              >
                Close Lines
              </Button>
            </>
          }
        >
          {() => (
            <FormField label="Resolution" labelFor="resolution">
              <TextInput id="resolution" name="resolution" />
            </FormField>
          )}
        </Modal>
      </>
    );
  },
};

export const SubmitButtonProps: Story = {
  name: 'Submit Button Props',
  // The closed state looks the same as "Default", so no visual snapshot.
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story:
          'Use `submitButtonProps` to put extra attributes, such as `data-testid` or `data-*` tracking attributes, on the default submit button. The modal still owns `type`, `onClick`, `disabled`, `loading`, `href`, `as`, `form`, and the label. It has no effect when `footer` is set.',
      },
    },
  },
  render: function SubmitButtonPropsRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Create process</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Create Process"
          submitLabel="Create"
          size="sm"
          defaultValues={{ name: '' }}
          submitButtonProps={{
            'data-testid': 'create-process-submit',
            'data-track-object': 'process',
            'data-track-action': 'create',
          }}
          onSubmit={async ({ close }) => {
            close();
          }}
        >
          {(form) => (
            <form.Field name="name">
              {(field) => (
                <FormField label="Process Name" labelFor="processNameTracked">
                  <TextInput
                    id="processNameTracked"
                    name="processNameTracked"
                    value={field.state.value}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      field.handleChange(event.target.value)
                    }
                  />
                </FormField>
              )}
            </form.Field>
          )}
        </Modal>
      </>
    );
  },
};

export const SubmitButtonPropsBehavior: Story = {
  name: 'Test: submitButtonProps',
  // Test-only: hidden from the sidebar and docs; open by URL or a test runner.
  tags: ['!dev', '!autodocs'],
  render: function SubmitButtonPropsBehaviorRender() {
    const [defaultOpen, setDefaultOpen] = useState(false);
    const [footerOpen, setFooterOpen] = useState(false);
    const submitButtonProps = {
      'data-testid': 'tracked-submit',
      'data-track-object': 'process',
      'data-track-action': 'create',
    };
    // Reserved keys that the types reject. A caller without types can still
    // pass them, so the modal must drop them at runtime.
    const reservedProps = {
      ...submitButtonProps,
      href: '/processes',
      as: 'a',
      form: 'some-other-form',
    } as unknown as ModalSubmitButtonProps;

    return (
      <HStack gap="8">
        <Button onClick={() => setDefaultOpen(true)}>Open default</Button>
        <Button onClick={() => setFooterOpen(true)}>Open custom</Button>
        <Modal
          open={defaultOpen}
          onOpenChange={setDefaultOpen}
          title="Default Footer"
          submitLabel="Create"
          submitDisabled
          defaultValues={{}}
          submitButtonProps={reservedProps}
          onSubmit={async ({ close }) => {
            close();
          }}
        >
          {() => null}
        </Modal>
        <Modal
          open={footerOpen}
          onOpenChange={setFooterOpen}
          title="Custom Footer"
          defaultValues={{}}
          submitButtonProps={submitButtonProps}
          onSubmit={async ({ close }) => {
            close();
          }}
          footer={
            <Button
              type="button"
              variant="primary"
              onClick={() => setFooterOpen(false)}
            >
              Done
            </Button>
          }
        >
          {() => null}
        </Modal>
      </HStack>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    // Default footer: the attributes reach the submit button, and the modal
    // keeps ownership of `type` and `disabled`.
    await userEvent.click(canvas.getByRole('button', { name: 'Open default' }));
    const dialog = await body.findByRole('dialog', { name: 'Default Footer' });
    const submit = within(dialog).getByRole('button', { name: 'Create' });
    await expect(submit).toHaveAttribute('data-testid', 'tracked-submit');
    await expect(submit).toHaveAttribute('data-track-object', 'process');
    await expect(submit).toHaveAttribute('data-track-action', 'create');
    await expect(submit).toHaveAttribute('type', 'submit');
    await expect(submit).toBeDisabled();
    // `href`, `as`, and `form` are dropped, so the button stays a submit
    // button inside the modal's form.
    await expect(submit.tagName).toBe('BUTTON');
    await expect(submit).not.toHaveAttribute('href');
    await expect(submit).not.toHaveAttribute('form');
    await expect(submit.closest('form')).not.toBeNull();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' }),
    );
    await waitFor(() =>
      expect(body.queryByRole('dialog', { name: 'Default Footer' })).toBeNull(),
    );

    // Custom footer: `footer` replaces the default buttons, so the props go
    // nowhere.
    await userEvent.click(canvas.getByRole('button', { name: 'Open custom' }));
    const custom = await body.findByRole('dialog', { name: 'Custom Footer' });
    await expect(
      within(custom).getByRole('button', { name: 'Done' }),
    ).not.toHaveAttribute('data-track-object');
    await expect(body.queryByTestId('tracked-submit')).toBeNull();
    await userEvent.click(within(custom).getByRole('button', { name: 'Done' }));
    await waitFor(() =>
      expect(body.queryByRole('dialog', { name: 'Custom Footer' })).toBeNull(),
    );
  },
};

export const ExCreateProcess: Story = {
  name: 'Ex: Create Process',
  render: function ExCreateProcessRender() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Create New Process</Button>
        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Create New Process"
          submitLabel="Create"
          size="sm"
          defaultValues={{ name: '' }}
          onSubmit={async ({ value, close }) => {
            await new Promise((resolve) => setTimeout(resolve, 800));
            window.alert(`Created process: ${value.name}`);
            close();
          }}
        >
          {(form) => (
            <form.Field
              name="name"
              validators={{
                onChange: ({ value }) =>
                  !value.trim() ? 'Process name is required' : undefined,
              }}
            >
              {(field) => (
                <FormField
                  label="Process Name"
                  labelFor="processName"
                  required
                  invalid={!field.state.meta.isValid}
                  errorText={field.state.meta.errors.join(', ')}
                >
                  <TextInput
                    id="processName"
                    name="processName"
                    value={field.state.value}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      field.handleChange(event.target.value)
                    }
                    autoFocus
                  />
                </FormField>
              )}
            </form.Field>
          )}
        </Modal>
      </>
    );
  },
};
