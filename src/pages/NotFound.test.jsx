import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../store/store.js';
import { SettingsProvider } from '../context/SettingsContext.jsx';
import { AppRouter } from '../router.jsx';

describe('NotFound 404 Route', () => {
  it('renders the custom 404 Lost In Space page when navigated to an unknown route', async () => {
    render(
      <Provider store={store}>
        <SettingsProvider>
          <MemoryRouter initialEntries={['/this-route-does-not-exist']}>
            <AppRouter />
          </MemoryRouter>
        </SettingsProvider>
      </Provider>
    );

    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Lost In Space/i })).toBeInTheDocument();
    expect(screen.getByText(/ORBITAL COORDINATE UNRESOLVED/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Return to Mission Control/i })).toHaveAttribute(
      'href',
      '/'
    );
  });
});
