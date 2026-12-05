import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VEHICLES } from '../src/data/vehicles';
import { InventoryCatalog } from '../src/components/InventoryCatalog';
import { VehicleCard } from '../src/components/VehicleCard';
import { VehicleImage } from '../src/components/VehicleImage';

describe('InventoryCatalog and REQ-1/REQ-2/REQ-3/REQ-6', () => {
  it('contains exactly 6 approved premium vehicles with Contact for price status', () => {
    expect(VEHICLES).toHaveLength(6);

    const expectedModels = [
      'Tourbillon',
      'Phantom',
      'Revuelto',
      '12Cilindri',
      'W1',
      'Cybertruck Cyberbeast',
    ];

    expectedModels.forEach((modelName) => {
      const found = VEHICLES.find((v) => v.model === modelName);
      expect(found).toBeDefined();
      expect(found?.priceLabel).toBe('Contact for price');
    });
  });

  it('renders all 6 vehicle cards in the catalog', () => {
    render(
      <InventoryCatalog
        vehicles={VEHICLES}
        onSelectVehicle={() => {}}
        onEnquireVehicle={() => {}}
      />
    );

    expect(screen.getByText('Showing 6 of 6 world-class vehicles')).toBeInTheDocument();
    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.getByText('Phantom')).toBeInTheDocument();
    expect(screen.getByText('Revuelto')).toBeInTheDocument();
    expect(screen.getByText('12Cilindri')).toBeInTheDocument();
    expect(screen.getByText('W1')).toBeInTheDocument();
    expect(screen.getByText('Cybertruck Cyberbeast')).toBeInTheDocument();
  });

  it('performs case-insensitive search by make and model', () => {
    render(
      <InventoryCatalog
        vehicles={VEHICLES}
        onSelectVehicle={() => {}}
        onEnquireVehicle={() => {}}
      />
    );

    const searchInput = screen.getByLabelText(/search inventory/i);

    // Search lowercase 'bugatti'
    fireEvent.change(searchInput, { target: { value: 'bugatti' } });
    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.queryByText('Phantom')).not.toBeInTheDocument();

    // Search 'cyberbeast'
    fireEvent.change(searchInput, { target: { value: 'cyberbeast' } });
    expect(screen.getByText('Cybertruck Cyberbeast')).toBeInTheDocument();
    expect(screen.queryByText('Tourbillon')).not.toBeInTheDocument();
  });

  it('displays empty state when search finds no matches and allows reset', () => {
    render(
      <InventoryCatalog
        vehicles={VEHICLES}
        onSelectVehicle={() => {}}
        onEnquireVehicle={() => {}}
      />
    );

    const searchInput = screen.getByLabelText(/search inventory/i);
    fireEvent.change(searchInput, { target: { value: 'NonexistentVehicleXYZ' } });

    expect(screen.getByText(/no vehicles match your active criteria/i)).toBeInTheDocument();

    // Reset
    const resetButton = screen.getByRole('button', { name: /reset search & filters/i });
    fireEvent.click(resetButton);
    expect(screen.getByText('Showing 6 of 6 world-class vehicles')).toBeInTheDocument();
  });

  it('filters inventory by powertrain', () => {
    render(
      <InventoryCatalog
        vehicles={VEHICLES}
        onSelectVehicle={() => {}}
        onEnquireVehicle={() => {}}
      />
    );

    const electricBtn = screen.getByRole('button', { name: /^electric$/i });
    fireEvent.click(electricBtn);

    expect(screen.getByText('Cybertruck Cyberbeast')).toBeInTheDocument();
    expect(screen.queryByText('Phantom')).not.toBeInTheDocument();
    expect(screen.queryByText('Tourbillon')).not.toBeInTheDocument();
  });

  it('switches to fallback visualization when an image fails to load', () => {
    render(
      <VehicleImage
        src="https://broken-domain-example.invalid/car.jpg"
        alt="Rolls-Royce Phantom"
      />
    );

    const img = screen.getByAltText('Rolls-Royce Phantom');
    fireEvent.error(img);

    expect(screen.getByText('Curated Imagery Unavailable')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /fallback visualization/i })).toBeInTheDocument();
  });
});
