import React, { useState, useMemo } from 'react';
import { Vehicle, PowertrainType } from '../types/vehicle';
import { VehicleCard } from './VehicleCard';

interface InventoryCatalogProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  onEnquireVehicle: (vehicle: Vehicle) => void;
}

export const InventoryCatalog: React.FC<InventoryCatalogProps> = ({
  vehicles,
  onSelectVehicle,
  onEnquireVehicle,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [powertrainFilter, setPowertrainFilter] = useState<'ALL' | PowertrainType>('ALL');

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return vehicles.filter((v) => {
      const matchesSearch =
        query === '' ||
        v.make.toLowerCase().includes(query) ||
        v.model.toLowerCase().includes(query) ||
        `${v.make} ${v.model}`.toLowerCase().includes(query);

      const matchesPowertrain =
        powertrainFilter === 'ALL' || v.powertrain === powertrainFilter;

      return matchesSearch && matchesPowertrain;
    });
  }, [vehicles, searchQuery, powertrainFilter]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setPowertrainFilter('ALL');
  };

  return (
    <section id="catalog-section" aria-labelledby="showroom-inventory-heading" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-[#2C3542] pb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C5A880] block mb-2">
            Curated Fleet
          </span>
          <h2 id="showroom-inventory-heading" className="text-3xl font-bold tracking-tight text-slate-100">
            Showroom Inventory
          </h2>
          <p className="text-sm text-[#8E9AAB] mt-1">
            Showing {filteredVehicles.length} of {vehicles.length} world-class vehicles
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative">
            <label htmlFor="vehicle-search" className="sr-only">
              Search inventory by make or model
            </label>
            <input
              id="vehicle-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search make or model..."
              className="w-full sm:w-64 bg-[#14181F] border border-[#2C3542] px-3.5 py-2 text-sm text-slate-100 placeholder-[#8E9AAB] focus:border-[#C5A880] transition-colors rounded-none"
            />
          </div>

          <div className="flex items-center gap-1 border border-[#2C3542] bg-[#14181F] p-1">
            <button
              type="button"
              onClick={() => setPowertrainFilter('ALL')}
              className={`px-3 py-1.5 text-xs font-mono uppercase transition-colors ${
                powertrainFilter === 'ALL'
                  ? 'bg-[#C5A880] text-[#0B0D10] font-semibold'
                  : 'text-[#8E9AAB] hover:text-white'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setPowertrainFilter('Hybrid')}
              className={`px-3 py-1.5 text-xs font-mono uppercase transition-colors ${
                powertrainFilter === 'Hybrid'
                  ? 'bg-[#C5A880] text-[#0B0D10] font-semibold'
                  : 'text-[#8E9AAB] hover:text-white'
              }`}
            >
              Hybrid
            </button>
            <button
              type="button"
              onClick={() => setPowertrainFilter('Gasoline')}
              className={`px-3 py-1.5 text-xs font-mono uppercase transition-colors ${
                powertrainFilter === 'Gasoline'
                  ? 'bg-[#C5A880] text-[#0B0D10] font-semibold'
                  : 'text-[#8E9AAB] hover:text-white'
              }`}
            >
              Gasoline
            </button>
            <button
              type="button"
              onClick={() => setPowertrainFilter('Electric')}
              className={`px-3 py-1.5 text-xs font-mono uppercase transition-colors ${
                powertrainFilter === 'Electric'
                  ? 'bg-[#C5A880] text-[#0B0D10] font-semibold'
                  : 'text-[#8E9AAB] hover:text-white'
              }`}
            >
              Electric
            </button>
          </div>
        </div>
      </div>

      {filteredVehicles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" data-testid="inventory-grid">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={onSelectVehicle}
              onEnquire={onEnquireVehicle}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 border border-[#2C3542] bg-[#14181F] space-y-4" role="status">
          <p className="text-lg text-slate-200 font-medium">
            No vehicles match your active criteria.
          </p>
          <p className="text-sm text-[#8E9AAB] max-w-md mx-auto">
            Try broadening your search term or powertrain filter to explore available luxury inventory.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#C5A880] text-[#0B0D10] font-semibold hover:bg-[#D8BC95] transition-colors"
          >
            Reset Search & Filters
          </button>
        </div>
      )}
    </section>
  );
};
