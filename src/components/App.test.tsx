import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { StoreProvider } from '../contexts/StoreContext';
import MoviesPage from '../pages/MoviesPage';

describe('Movie Store app', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('filters movies by search and lets users add an item to the cart', async () => {
    const user = userEvent.setup();

    render(
      <StoreProvider>
        <MoviesPage />
      </StoreProvider>
    );

    const searchInput = await screen.findByPlaceholderText(/search movies/i);
    await user.type(searchInput, 'Inception');

    expect(await screen.findByText(/inception/i)).toBeInTheDocument();
    expect(screen.queryByText(/the dark knight/i)).not.toBeInTheDocument();

    const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(screen.getByText(/cart/i)).toBeInTheDocument();
  });
});
