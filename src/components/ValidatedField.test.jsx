import { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ValidatedField } from './ValidatedField.jsx';

function minLengthValidator(val) {
  if (!val || val.trim().length < 3) {
    return 'Observation note must be at least 3 characters.';
  }
  return null;
}

function ControlledHarness({ initialValue = '', forceShowError = false }) {
  const [val, setVal] = useState(initialValue);
  return (
    <ValidatedField
      label="Observation Note"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      validate={minLengthValidator}
      forceShowError={forceShowError}
    />
  );
}

describe('ValidatedField component', () => {
  it('renders no error message initially before the field is touched', () => {
    render(<ControlledHarness initialValue="" />);
    const input = screen.getByLabelText('Observation Note');

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('shows inline validation error after field is touched with invalid input, then clears once valid', () => {
    render(<ControlledHarness initialValue="ab" />);
    const input = screen.getByLabelText('Observation Note');

    // Touch via blur with invalid short value
    fireEvent.blur(input);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Observation note must be at least 3 characters.');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    // Update to valid value (>= 3 characters)
    fireEvent.change(input, { target: { value: 'Clear skies over New Delhi' } });

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('displays validation error immediately when forceShowError is true on submit attempt', () => {
    render(<ControlledHarness initialValue="" forceShowError={true} />);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Observation note must be at least 3 characters.');
  });
});
