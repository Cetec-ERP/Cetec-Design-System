import { expect, userEvent, waitFor, within } from 'storybook/test';

export const defaultTrigger = 'Create process';

export async function expectDefaultTrigger(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  await expect(canvas.getAllByRole('button')).toHaveLength(1);
  await expect(
    canvas.getByRole('button', { name: defaultTrigger }),
  ).toBeVisible();
}

export async function checkSubmitOwnership(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  await userEvent.click(canvas.getByRole('button', { name: defaultTrigger }));
  const dialog = await body.findByRole('dialog', { name: 'Create Process' });
  const modal = within(dialog);
  const form = modal.getByRole('textbox').closest('form');
  const submit = modal.getByRole('button', { name: 'Create' });
  await expect(form).not.toBeNull();
  await expect(submit).toBeInstanceOf(HTMLButtonElement);
  await expect(submit).toHaveAttribute('type', 'submit');
  await expect(submit).not.toHaveAttribute('href');
  await expect(submit).toHaveProperty('form', form);
  await userEvent.click(submit);
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
}
