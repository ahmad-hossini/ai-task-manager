import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { App } from './App';
import { VEHICLES } from './data/vehicles';

describe('VYRWEX Luxury Auto Showroom - Core Vertical Slice', () => {
  it('renders the showroom branding, hero title, and exactly 6 luxury vehicles', () => {
    render(<App />);
    
    // Verify Brand Identity
    expect(screen.getAllByText('VYRWEX').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Curated Automotive/i)).toBeInTheDocument();

    // Verify All 6 Required Luxury Vehicles are listed in the catalogue
    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.getByText('Phantom Extended')).toBeInTheDocument();
    expect(screen.getByText('Revuelto')).toBeInTheDocument();
    expect(screen.getByText('12Cilindri')).toBeInTheDocument();
    expect(screen.getByText('W1')).toBeInTheDocument();
    expect(screen.getByText('Cybertruck Cyberbeast')).toBeInTheDocument();

    // Verify total registered vehicles in dataset
    expect(VEHICLES).toHaveLength(6);
  });

  it('allows live text search by make or model and updates matching cards', async () => {
    render(<App />);
    const searchInput = screen.getByLabelText(/Search vehicles by make or model/i);

    // Search for Bugatti
    await userEvent.type(searchInput, 'Bugatti');
    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.queryByText('Phantom Extended')).not.toBeInTheDocument();
    expect(screen.queryByText('Cybertruck Cyberbeast')).not.toBeInTheDocument();

    // Clear search
    await userEvent.clear(searchInput);
    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.getByText('Cybertruck Cyberbeast')).toBeInTheDocument();
  });

  it('filters vehicles by category', async () => {
    render(<App />);
    
    // Click 'Hypercar' category button
    const hypercarFilter = screen.getByRole('button', { name: /^Hypercar$/i });
    await userEvent.click(hypercarFilter);

    expect(screen.getByText('Tourbillon')).toBeInTheDocument();
    expect(screen.getByText('W1')).toBeInTheDocument();
    expect(screen.queryByText('Phantom Extended')).not.toBeInTheDocument();
    expect(screen.queryByText('Cybertruck Cyberbeast')).not.toBeInTheDocument();
  });

  it('opens and closes the vehicle detail modal with full technical specifications', async () => {
    render(<App />);
    
    const bugattiDetailBtn = screen.getByRole('button', { name: /View details for Bugatti Tourbillon/i });
    await userEvent.click(bugattiDetailBtn);

    // Modal header and specs should now be visible
    expect(screen.getByRole('heading', { name: 'Tourbillon', level: 2 })).toBeInTheDocument();
    expect(screen.getByText(/Comprehensive Technical Specification/i)).toBeInTheDocument();
    expect(screen.getByText(/Cosworth-engineered 8.3L 9,000 RPM V16/i)).toBeInTheDocument();

    // Close modal
    const closeBtn = screen.getByLabelText(/Close vehicle details modal/i);
    await userEvent.click(closeBtn);
    expect(screen.queryByRole('heading', { name: 'Tourbillon', level: 2 })).not.toBeInTheDocument();
  });

  it('validates enquiry form required fields and displays validation errors', async () => {
    render(<App />);
    
    const submitBtn = screen.getByRole('button', { name: /Submit Private Inquiry/i });
    await userEvent.click(submitBtn);

    // Form validation messages appear
    expect(screen.getByText(/Full legal name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Valid email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Please provide acquisition or consultation inquiries/i)).toBeInTheDocument();
  });

  it('submits a valid enquiry and provides instant client-side confirmation in demo mode', async () => {
    render(<App />);
    
    const nameInput = screen.getByLabelText(/Full Legal Name/i);
    const emailInput = screen.getByLabelText(/Private Email Address/i);
    const messageInput = screen.getByLabelText(/Acquisition Inquiry \/ Commission Notes/i);
    const submitBtn = screen.getByRole('button', { name: /Submit Private Inquiry/i });

    await userEvent.type(nameInput, 'Duchess Eleanor Vance');
    await userEvent.type(emailInput, 'eleanor@vance-holdings.ch');
    await userEvent.type(messageInput, 'Requesting private delivery terms for the vehicle in Geneva.');

    await userEvent.click(submitBtn);

    // Success status should be visible
    expect(screen.getByText(/Inquiry Form Successfully Verified/i)).toBeInTheDocument();
    expect(screen.getByText(/Duchess Eleanor Vance/i)).toBeInTheDocument();
    expect(screen.getByText(/eleanor@vance-holdings.ch/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Submit Another Request/i })).toBeInTheDocument();
  });
});
