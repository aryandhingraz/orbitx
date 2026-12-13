import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../store/store.js';
import {
  ProtectedRoute,
  PRIVACY_LOCK_KEY,
  SESSION_UNLOCK_KEY,
} from './ProtectedRoute.jsx';

function renderProtected() {
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ProtectedRoute>
          <div>Protected Telemetry Ledger Content</div>
        </ProtectedRoute>
      </MemoryRouter>
    </Provider>
  );
}

describe('ProtectedRoute privacy gate', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('renders privacy lock gate instead of children when passcode is set and session is locked', () => {
    localStorage.setItem(PRIVACY_LOCK_KEY, '4826');
    renderProtected();

    expect(screen.queryByText('Protected Telemetry Ledger Content')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Local Privacy Lock/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Unlock Journal/i })).toBeInTheDocument();
  });

  it('rejects wrong passcode and unlocks protected content when correct 4-digit passcode is entered', () => {
    localStorage.setItem(PRIVACY_LOCK_KEY, '4826');
    renderProtected();

    const passcodeInput = screen.getByLabelText('Security Passcode');
    const unlockBtn = screen.getByRole('button', { name: /Unlock Journal/i });

    // Wrong passcode attempt
    fireEvent.change(passcodeInput, { target: { value: '0000' } });
    fireEvent.click(unlockBtn);

    expect(screen.getByRole('alert')).toHaveTextContent(/Incorrect passcode/i);
    expect(screen.queryByText('Protected Telemetry Ledger Content')).not.toBeInTheDocument();

    // Correct passcode attempt
    fireEvent.change(passcodeInput, { target: { value: '4826' } });
    fireEvent.click(unlockBtn);

    expect(screen.getByText('Protected Telemetry Ledger Content')).toBeInTheDocument();
    expect(sessionStorage.getItem(SESSION_UNLOCK_KEY)).toBe('true');
  });

  it('renders children directly when session is already unlocked', () => {
    localStorage.setItem(PRIVACY_LOCK_KEY, '4826');
    sessionStorage.setItem(SESSION_UNLOCK_KEY, 'true');
    renderProtected();

    expect(screen.getByText('Protected Telemetry Ledger Content')).toBeInTheDocument();
  });
});
