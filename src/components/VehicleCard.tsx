import React from 'react';
import { Vehicle } from '../types/vehicle';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  onEnquire: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onSelect, onEnquire }) => {
  return (
    <article
      className="group bg-[#14181F] border border-[#2C3542] rounded-none flex flex-col justify-between hover:border-[#C5A880]/70 transition-all duration-300 shadow-lg hover:shadow-[#C5A880]/5"
      aria-labelledby={`vehicle-heading-${vehicle.id}`}
    >
      <div>
        <div className="relative h-56 sm:h-64 w-full cursor-pointer overflow-hidden" onClick={() => onSelect(vehicle)} tabIndex={0} role="button" aria-label={`View specs for ${vehicle.make} ${vehicle.model}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(vehicle); } }}>
          <VehicleImage src={vehicle.image} alt={`${vehicle.make} ${vehicle.model}`} className="w-full h-full" />
          <div className="absolute top-3 left-3 bg-[#0B0D10]/80 backdrop-blur px-2.5 py-1 text-[11px] font-mono tracking-wider text-[#C5A880] border border-[#C5A880]/30 uppercase">
            {vehicle.category}
          </div>
          <div className="absolute top-3 right-3 bg-[#0B0D10]/80 backdrop-blur px-2.5 py-1 text-[11px] font-mono tracking-wider text-slate-300 border border-[#2C3542] uppercase">
            {vehicle.powertrain}
          </div>
        </div>

        <div className="p-5">
          <div className="mb-2">
            <p className="text-xs font-mono text-[#8E9AAB] uppercase tracking-wider">{vehicle.year} • {vehicle.make}</p>
            <h3 id={`vehicle-heading-${vehicle.id}`} className="text-xl font-bold text-slate-100 tracking-wide">
              {vehicle.model}
            </h3>
          </div>

          <p className="text-sm text-[#8E9AAB] line-clamp-2 leading-relaxed mb-4">
            {vehicle.description}
          </p>

          <div className="grid grid-cols-2 gap-2 py-3 border-y border-[#2C3542] text-xs font-mono">
            <div>
              <span className="text-[#8E9AAB] block text-[10px] uppercase">Acceleration</span>
              <span className="text-slate-200 font-medium">{vehicle.specs.acceleration}</span>
            </div>
            <div>
              <span className="text-[#8E9AAB] block text-[10px] uppercase">Horsepower</span>
              <span className="text-slate-200 font-medium">{vehicle.specs.horsepower}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 pt-0 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[10px] font-mono uppercase text-[#8E9AAB]">Price status</span>
          <span className="text-xs font-semibold text-[#C5A880] tracking-wider uppercase">{vehicle.priceLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-[#2C3542] hover:border-slate-400 transition-colors uppercase tracking-wider"
            aria-label={`Detailed specifications for ${vehicle.make} ${vehicle.model}`}
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(vehicle)}
            className="px-3 py-1.5 text-xs font-medium bg-[#C5A880] hover:bg-[#D8BC95] text-[#0B0D10] font-semibold transition-colors uppercase tracking-wider"
            aria-label={`Enquire about ${vehicle.make} ${vehicle.model}`}
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
};
