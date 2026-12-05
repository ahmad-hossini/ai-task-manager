import React, { useState } from 'react';
import { Vehicle } from '../types';
import { Gauge, Zap, Activity, Eye, ShieldCheck } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  onEnquire: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onSelect, onEnquire }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group relative bg-[#13151c] rounded-sm border border-[#212530] hover:border-[#c5a059]/60 transition-all duration-300 flex flex-col overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#c5a059]/5">
      {/* Vehicle Media Header */}
      <div className="relative h-64 w-full bg-[#1c1f2a] overflow-hidden cursor-pointer" onClick={() => onSelect(vehicle)}>
        {!imgError ? (
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.make} ${vehicle.model}`}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#171922] text-[#6b6f82] p-4 text-center">
            <ShieldCheck className="w-10 h-10 mb-2 text-[#c5a059]/50" />
            <span className="text-sm uppercase tracking-wider font-medium text-white">{vehicle.make} {vehicle.model}</span>
            <span className="text-xs text-[#888c9f] mt-1">Exclusive Showroom Specimen</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#13151c] via-transparent to-black/30" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase bg-[#0b0c10]/85 border border-[#c5a059]/50 text-[#c5a059] rounded-sm backdrop-blur-sm">
            {vehicle.category}
          </span>
          <span className="px-2 py-0.5 text-[10px] tracking-wide uppercase bg-black/60 border border-white/10 text-white/80 rounded-sm">
            {vehicle.powertrainType}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 text-[10px] font-medium tracking-wide uppercase bg-[#181b24]/90 border border-white/15 text-[#d0d3e2] rounded-sm">
            {vehicle.year}
          </span>
        </div>
      </div>

      {/* Vehicle Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#a1a5b8] mb-1">
            {vehicle.make}
          </div>
          <h3
            onClick={() => onSelect(vehicle)}
            className="text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors cursor-pointer"
          >
            {vehicle.model}
          </h3>

          <p className="text-xs text-[#8f93a7] line-clamp-2 mt-2 leading-relaxed">
            {vehicle.description}
          </p>

          {/* Key Quick Specifications Grid */}
          <div className="grid grid-cols-3 gap-2 my-5 py-3 border-y border-[#1e222c] text-center">
            <div className="px-1">
              <div className="flex items-center justify-center space-x-1 text-[#c5a059] mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span className="text-xs font-bold text-white">{vehicle.horsepower}</span>
              </div>
              <span className="text-[10px] uppercase text-[#73778a] tracking-wider block">Horsepower</span>
            </div>

            <div className="px-1 border-x border-[#1e222c]">
              <div className="flex items-center justify-center space-x-1 text-[#c5a059] mb-1">
                <Activity className="w-3.5 h-3.5" />
                <span className="text-xs font-bold text-white">{vehicle.acceleration}</span>
              </div>
              <span className="text-[10px] uppercase text-[#73778a] tracking-wider block">0-100 km/h</span>
            </div>

            <div className="px-1">
              <div className="flex items-center justify-center space-x-1 text-[#c5a059] mb-1">
                <Gauge className="w-3.5 h-3.5" />
                <span className="text-xs font-bold text-white truncate">{vehicle.topSpeed.split(' ')[0]}</span>
              </div>
              <span className="text-[10px] uppercase text-[#73778a] tracking-wider block">Top Speed</span>
            </div>
          </div>
        </div>

        {/* Pricing Note & Actions */}
        <div>
          <div className="mb-4">
            <span className="text-[10px] uppercase text-[#7b7f94] tracking-wider block">Estimated Valuation</span>
            <span className="text-sm font-semibold text-[#e1e4f0] tracking-wide">
              {vehicle.priceNote}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => onSelect(vehicle)}
              className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#1d202a] hover:bg-[#252936] text-[#c5a059] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
              aria-label={`View details for ${vehicle.make} ${vehicle.model}`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
            <button
              onClick={() => onEnquire(vehicle)}
              className="flex-1 inline-flex items-center justify-center py-2.5 px-3 bg-[#c5a059] hover:bg-[#b08d48] text-[#0b0c10] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
              aria-label={`Enquire about ${vehicle.make} ${vehicle.model}`}
            >
              Enquire
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
