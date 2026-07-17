import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SettingsForm from './SettingsForm';

function createDeferred() {
  let resolve!: () => void;
  const promise = new Promise<void>((res) => {
    resolve = res;
  });

  return { promise, resolve };
}

describe('SettingsForm', () => {
  it('shows inline validation feedback and saves successfully when the form is valid', async () => {
    const user = userEvent.setup();
    const deferred = createDeferred();
    const onSubmit = vi.fn(() => deferred.promise);

    render(<SettingsForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.queryByText(/settings saved successfully/i)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/full name/i), 'Ada Lovelace');
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/portfolio url/i), 'https://ada.dev');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    const button = screen.getByRole('button', { name: /saving/i });
    expect(button).toBeDisabled();

    deferred.resolve();

    expect(await screen.findByText(/settings saved successfully/i)).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      portfolioUrl: 'https://ada.dev',
    });
  });

  it('shows a validation message for invalid email and url values', async () => {
    const user = userEvent.setup();

    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/full name/i), 'Grace Hopper');
    await user.type(screen.getByLabelText(/email/i), 'grace@');
    await user.type(screen.getByLabelText(/portfolio url/i), 'not-a-url');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid url/i)).toBeInTheDocument();
  });
});
