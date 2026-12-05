import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VEHICLES } from '../src/data/vehicles';
import { EnquiryForm } from '../src/components/EnquiryForm';

describe('EnquiryForm validation and security (REQ-5 / REQ-8)', () => {
  it('rejects empty submissions with accessible error alerts', async () => {
    render(<EnquiryForm vehicles={VEHICLES} />);

    const submitBtn = screen.getByRole('button', { name: /submit confidential enquiry/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/please provide your full legal name/i)).toBeInTheDocument();
    expect(screen.getByText(/an email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/enquiry message must contain at least 10 characters/i)).toBeInTheDocument();
  });

  it('rejects invalid email formats', async () => {
    render(<EnquiryForm vehicles={VEHICLES} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/confidential email address/i);
    const msgInput = screen.getByLabelText(/acquisition requirements/i);

    fireEvent.change(nameInput, { target: { value: 'Arthur Pendelton' } });
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.change(msgInput, { target: { value: 'Requesting allocation slot for delivery in Q3.' } });

    fireEvent.click(screen.getByRole('button', { name: /submit confidential enquiry/i }));

    expect(await screen.findByText(/please provide a valid email format/i)).toBeInTheDocument();
  });

  it('safely processes valid submission and displays confirmation with client-side demo notice', async () => {
    render(<EnquiryForm vehicles={VEHICLES} preselectedVehicleId="ferrari-12cilindri" />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/confidential email address/i);
    const msgInput = screen.getByLabelText(/acquisition requirements/i);

    // Test input with potential script injection to verify safe rendering (XSS defense)
    fireEvent.change(nameInput, { target: { value: 'Count Dracula <script>alert(1)</script>' } });
    fireEvent.change(emailInput, { target: { value: 'count@dracula-castle.com' } });
    fireEvent.change(msgInput, { target: { value: 'Inquiring on chassis allocation for European delivery.' } });

    fireEvent.click(screen.getByRole('button', { name: /submit confidential enquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    expect(screen.getByText(/enquiry recorded successfully \(demo mode\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Count Dracula <script>alert\(1\)<\/script>/)).toBeInTheDocument();
    expect(screen.getByText(/Ferrari 12Cilindri/)).toBeInTheDocument();
  });

  it('has accessible form labels and aria-required attributes on all fields', () => {
    render(<EnquiryForm vehicles={VEHICLES} />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/confidential email address/i);
    const vehicleSelect = screen.getByLabelText(/selected vehicle of interest/i);
    const msgInput = screen.getByLabelText(/acquisition requirements/i);

    expect(nameInput).toHaveAttribute('aria-required', 'true');
    expect(emailInput).toHaveAttribute('aria-required', 'true');
    expect(vehicleSelect).toHaveAttribute('aria-required', 'true');
    expect(msgInput).toHaveAttribute('aria-required', 'true');
  });
});
