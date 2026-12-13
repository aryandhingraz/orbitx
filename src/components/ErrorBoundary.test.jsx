import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary.jsx';

function BuggyStation({ shouldThrow }) {
  if (shouldThrow) {
    // Deliberate runtime null-access error to verify ErrorBoundary fallback
    const missing = null;
    return <div>{missing.telemetryValue}</div>;
  }
  return <div>Station Telemetry Healthy</div>;
}

describe('ErrorBoundary production fallback', () => {
  it('catches runtime component errors and displays recovery UI instead of crashing', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let shouldThrow = true;

    const { rerender } = render(
      <ErrorBoundary>
        <BuggyStation shouldThrow={shouldThrow} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Something Went Wrong/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry Station/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Return to Home/i })).toBeInTheDocument();

    // Recover once underlying issue resolves
    shouldThrow = false;
    rerender(
      <ErrorBoundary>
        <BuggyStation shouldThrow={shouldThrow} />
      </ErrorBoundary>
    );
    fireEvent.click(screen.getByRole('button', { name: /Retry Station/i }));
    expect(screen.getByText('Station Telemetry Healthy')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
