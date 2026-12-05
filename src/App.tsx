import React, { useState } from 'react';
import { VEHICLES } from './data/vehicles';
import { Vehicle } from './types/vehicle';
import { AppHeader } from './components/AppHeader';
import { InventoryCatalog } from './components/InventoryCatalog';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { EnquiryForm } from './components/EnquiryForm';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'catalog' | 'enquiry'>('catalog');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [enquiryVehicleId, setEnquiryVehicleId] = useState<string>(VEHICLES[0]?.id || '');

  const handleSelectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleEnquireVehicle = (vehicle: Vehicle) => {
    setEnquiryVehicleId(vehicle.id);
    setActiveSection('enquiry');
    const enquiryEl = document.getElementById('enquiry-section');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireFromDetail = (vehicle: Vehicle) => {
    setSelectedVehicle(null);
    handleEnquireVehicle(vehicle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0D10] text-slate-100 selection:bg-[#C5A880] selection:text-[#0B0D10]">
      <AppHeader
        activeSection={activeSection}
        onNavigate={(section) => setActiveSection(section)}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section aria-labelledby="hero-heading" className="relative border-b border-[#2C3542] bg-gradient-to-b from-[#14181F] to-[#0B0D10] py-20 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 border border-[#C5A880]/40 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-[#C5A880] bg-[#C5A880]/5">
              <span>Independent Luxury Showroom</span>
            </div>
            <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase">
              Curated Modern Automotive Artistry
            </h1>
            <p className="text-base sm:text-lg text-[#8E9AAB] max-w-2xl mx-auto font-light leading-relaxed">
              An exclusive portfolio of hypercars, coachbuilt grand tourers, and electrified performance flagships. All client consultations handled under strict confidentiality.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveSection('catalog');
                  document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold bg-[#C5A880] text-[#0B0D10] hover:bg-[#D8BC95] transition-colors shadow-lg"
              >
                Explore 6 Featured Vehicles
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('enquiry');
                  document.getElementById('enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold border border-[#2C3542] hover:border-[#C5A880] text-slate-200 transition-colors"
              >
                Schedule Private Consultation
              </button>
            </div>
          </div>
        </section>

        {/* Inventory Section */}
        <InventoryCatalog
          vehicles={VEHICLES}
          onSelectVehicle={handleSelectVehicle}
          onEnquireVehicle={handleEnquireVehicle}
        />

        {/* Enquiry Section */}
        <EnquiryForm
          vehicles={VEHICLES}
          preselectedVehicleId={enquiryVehicleId}
        />
      </main>

      {/* Vehicle Detail Modal */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onEnquireFromDetail={handleEnquireFromDetail}
      />

      {/* Footer */}
      <footer className="border-t border-[#2C3542] bg-[#080A0D] py-10 px-4 sm:px-6 lg:px-8 text-center text-xs text-[#8E9AAB] font-mono">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="tracking-wider text-slate-300 font-sans text-sm font-semibold uppercase">
            VYRWEX LUXURY AUTO GALLERY
          </p>
          <p className="max-w-xl mx-auto text-[11px] leading-relaxed">
            Independent automotive showcase. Manufacturer trademarks and vehicle names are property of their respective owners and are presented strictly for portfolio editorial demonstration. Pricing is provided as Contact for price.
          </p>
          <p className="text-[#8E9AAB]/60 text-[10px]">
            © 2026 VYRWEX Luxury Auto Gallery. All rights reserved. Client enquiry demonstration mode active.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
