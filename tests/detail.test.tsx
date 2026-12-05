import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VEHICLES } from '../src/data/vehicles';
import { VehicleDetailModal } from '../src/components/VehicleDetailModal';
import { App } from '../src/App';

describe('VehicleDetailModal and REQ-4 / REQ-7', () => {
  const sampleVehicle = VEHICLES[0]; // Bugatti Tourbillon

  it('renders technical specs accurately for selected vehicle', () => {
    const onClose = vi.fn();
    const onEnquire = vi.fn();

    render(
      <VehicleDetailModal
        vehicle={sampleVehicle}
        onClose={onClose}
        onEnquireFromDetail={onEnquire}
      />
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(`${sampleVehicle.make} ${sampleVehicle.model}`)).toBeInTheDocument();
    expect(screen.getByText(sampleVehicle.specs.engine)).toBeInTheDocument();
    expect(screen.getByText(sampleVehicle.specs.horsepower)).toBeInTheDocument();
    expect(screen.getByText(sampleVehicle.specs.topSpeed)).toBeInTheDocument();
    expect(screen.getByText(sampleVehicle.specs.acceleration)).toBeInTheDocument();
  });

  it('supports modal dismissal via Escape key and close button', () => {
    const onClose = vi.fn();
    const onEnquire = vi.fn();

    render(
      <VehicleDetailModal
        vehicle={sampleVehicle}
        onClose={onClose}
        onEnquireFromDetail={onEnquire}
      />
    );

    // Escape key
    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Close button
    const closeBtn = screen.getByRole('button', { name: /close specifications view/i });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('triggers enquiry from details view with selected car context', () => {
    const onClose = vi.fn();
    const onEnquire = vi.fn();

    render(
      <VehicleDetailModal
        vehicle={sampleVehicle}
        onClose={onClose}
        onEnquireFromDetail={onEnquire}
      />
    );

    const requestBtn = screen.getByRole('button', { name: /request private consultation/i });
    fireEvent.click(requestBtn);

    expect(onEnquire).toHaveBeenCalledWith(sampleVehicle);
  });

  it('opens details from main app card and allows selecting enquiry', () => {
    render(<App />);

    // Click 'Details' button for Bugatti Tourbillon
    const tourbillonDetailBtn = screen.getByRole('button', {
      name: /detailed specifications for bugatti tourbillon/i,
    });
    fireEvent.click(tourbillonDetailBtn);

    // Modal is open
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Curated Modern Automotive Artistry')).toBeInTheDocument();
  });
});
