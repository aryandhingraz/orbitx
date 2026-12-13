import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { PageLoadingFallback } from './components/PageLoadingFallback.jsx';
import { AppRouter } from './router.jsx';

describe('Route-level Suspense fallback and document title routing', () => {
  beforeEach(() => {
    document.title = 'Initial';
  });

  it('renders PageLoadingFallback while a lazy route module promise is pending and swaps cleanly when resolved', async () => {
    let resolveChunk;
    const DeferredStation = lazy(
      () =>
        new Promise((resolve) => {
          resolveChunk = resolve;
        })
    );

    render(
      <Suspense fallback={<PageLoadingFallback />}>
        <DeferredStation />
      </Suspense>
    );

    expect(screen.getByRole('status', { name: /Loading station telemetry/i })).toBeInTheDocument();
    expect(screen.getByText(/Loading Observatory Station/i)).toBeInTheDocument();

    resolveChunk({
      default: function LoadedStation() {
        return <h1>Station Chunk Ready</h1>;
      },
    });

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Station Chunk Ready/i })).toBeInTheDocument();
    });
  });

  it('syncs document.title per route and resolves unknown paths to the 404 station via AppRouter', async () => {
    render(
      <MemoryRouter initialEntries={['/this-route-does-not-exist']}>
        <AppRouter />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Lost In Space/i })).toBeInTheDocument();
    });
    expect(document.title).toBe('OrbitX — 404 Coordinate Unresolved');
  });
});
