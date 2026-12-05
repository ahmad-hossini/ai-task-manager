import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VehicleCard } from './components/VehicleCard';
import { InventoryFilter } from './components/InventoryFilter';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { EnquiryForm } from './components/EnquiryForm';
import { Footer } from './components/Footer';
import { VEHICLES } from './data/vehicles';
import { Vehicle } from './types';
import { Compass, Award, ShieldCheck, HelpCircle } from 'lucide-react';

export const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'power-desc'>('featured');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [enquiryVehicleId, setEnquiryVehicleId] = useState<string | undefined>(undefined);

  // Filter and sort logic
  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((v) => {
      const matchesCategory =
        selectedCategory === 'ALL' || v.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        v.make.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.engine.toLowerCase().includes(q) ||
        v.powertrainType.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-desc') {
        return b.estimatedValue - a.estimatedValue;
      }
      if (sortBy === 'price-asc') {
        return a.estimatedValue - b.estimatedValue;
      }
      if (sortBy === 'power-desc') {
        return b.horsepower - a.horsepower;
      }
      return 0; // 'featured' retains curated order
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireFromCard = (vehicle: Vehicle) => {
    setEnquiryVehicleId(vehicle.id);
    scrollToSection('enquiry');
  };

  const handleOpenGeneralEnquiry = () => {
    setEnquiryVehicleId(VEHICLES[0].id);
    scrollToSection('enquiry');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c10] text-[#e0e2ec]">
      {/* Navigation Header */}
      <Navbar
        onNavigate={scrollToSection}
        onEnquiryClick={handleOpenGeneralEnquiry}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreInventory={() => scrollToSection('inventory')}
          onOpenEnquiry={handleOpenGeneralEnquiry}
        />

        {/* Inventory Section */}
        <section id="inventory" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-2">
              <Compass className="w-4 h-4" />
              <span>Curated Showroom</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              The Featured Collection
            </h2>
            <p className="text-sm sm:text-base text-[#9195aa] mt-3 leading-relaxed">
              Six icons representing the zenith of hypercar engineering, hand-crafted opulence, and revolutionary powertrain capability.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <InventoryFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={handleResetFilters}
            totalResults={filteredVehicles.length}
          />

          {/* Vehicles Grid */}
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onSelect={(v) => setSelectedVehicle(v)}
                  onEnquire={handleEnquireFromCard}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#11131a] border border-[#232635] p-12 text-center rounded-sm max-w-lg mx-auto">
              <HelpCircle className="w-10 h-10 text-[#c5a059] mx-auto mb-3 opacity-80" />
              <h3 className="text-lg font-serif font-bold text-white mb-1">
                No Vehicles Found Matching Criteria
              </h3>
              <p className="text-xs text-[#84889c] mb-5 leading-relaxed">
                Try adjusting your search terms or clearing the selected category filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-[#c5a059] text-[#0b0c10] text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#b59049] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

        {/* Heritage & Advisory Section */}
        <section id="about" className="py-20 bg-[#0d0f15] border-y border-[#1c1f2a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#12151e] p-8 border border-[#212431] rounded-sm">
                <div className="w-10 h-10 rounded border border-[#c5a059]/40 flex items-center justify-center bg-[#171a25] text-[#c5a059] mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">
                  Uncompromising Pedigree
                </h3>
                <p className="text-xs text-[#888c9f] leading-relaxed">
                  Every vehicle in the gallery undergoes exhaustive documentation scrutiny, provenance confirmation, and independent physical inspection prior to client representation.
                </p>
              </div>

              <div className="bg-[#12151e] p-8 border border-[#212431] rounded-sm">
                <div className="w-10 h-10 rounded border border-[#c5a059]/40 flex items-center justify-center bg-[#171a25] text-[#c5a059] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">
                  Discreet Acquisition
                </h3>
                <p className="text-xs text-[#888c9f] leading-relaxed">
                  Our private office coordinates bespoke cross-border logistics, escrow settlements, customs clearance, and delivery directly into climate-controlled storage vaults.
                </p>
              </div>

              <div className="bg-[#12151e] p-8 border border-[#212431] rounded-sm">
                <div className="w-10 h-10 rounded border border-[#c5a059]/40 flex items-center justify-center bg-[#171a25] text-[#c5a059] mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">
                  Bespoke Commissioning
                </h3>
                <p className="text-xs text-[#888c9f] leading-relaxed">
                  Direct liaison with factory atelier teams in Sant\'Agata Bolognese, Maranello, Molsheim, and Goodwood for personal paint-to-sample and interior tailoring.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Validated Enquiry Form Section */}
        <EnquiryForm preselectedVehicleId={enquiryVehicleId} />
      </main>

      {/* Vehicle Details Modal */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onEnquire={handleEnquireFromCard}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};
export default App;
