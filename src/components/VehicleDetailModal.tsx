import React, { useState } from 'react';
import { Vehicle } from '../types';
import { X, CheckCircle2, ChevronRight, Zap, Gauge, Activity, Shield, Fuel } from 'lucide-react';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onEnquire: (vehicle: Vehicle) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onEnquire,
}) => {
  if (!vehicle) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      {/* Modal Dialog Backdrop Click */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-4xl bg-[#11131b] border border-[#272b38] rounded-sm overflow-hidden shadow-2xl z-10 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close vehicle details modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white/80 hover:text-white hover:bg-black/90 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Showcase Gallery */}
        <div className="relative h-72 sm:h-96 w-full bg-[#161822] overflow-hidden">
          <img
            src={vehicle.images[activeImageIndex] || vehicle.images[0]}
            alt={`${vehicle.make} ${vehicle.model}`}
            className="w-full h-full object-cover object-center transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11131b] via-transparent to-black/40" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 text-xs uppercase font-semibold tracking-wider bg-[#c5a059] text-[#0b0c10] rounded-sm">
              {vehicle.category}
            </span>
            <span className="px-3 py-1 text-xs uppercase font-medium tracking-wide bg-black/60 text-white border border-white/10 rounded-sm backdrop-blur-sm">
              {vehicle.availability}
            </span>
          </div>

          {/* Thumbnail switcher if multiple images */}
          {vehicle.images.length > 1 && (
            <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
              {vehicle.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-9 rounded-sm overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#c5a059] scale-105' : 'border-white/30 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detailed Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[#a1a5b8]">
              {vehicle.make} • Model Year {vehicle.year}
            </div>
            <h2 id="modal-title" className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
              {vehicle.model}
            </h2>
            <p className="text-sm text-[#9da2b8] mt-3 leading-relaxed">
              {vehicle.description}
            </p>
          </div>

          {/* Specification Grid */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#c5a059] font-semibold mb-3">
              Comprehensive Technical Specification
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#161824] p-4 rounded-sm border border-[#202331]">
              <div>
                <span className="text-[10px] uppercase text-[#7a7e92] block">Powertrain</span>
                <div className="flex items-center space-x-1.5 text-white font-medium text-xs mt-1">
                  <Fuel className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span className="truncate">{vehicle.powertrainType}</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#7a7e92] block">Output</span>
                <div className="flex items-center space-x-1.5 text-white font-medium text-xs mt-1">
                  <Zap className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>{vehicle.horsepower} HP</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#7a7e92] block">Acceleration</span>
                <div className="flex items-center space-x-1.5 text-white font-medium text-xs mt-1">
                  <Activity className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>{vehicle.acceleration}</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#7a7e92] block">Top Speed</span>
                <div className="flex items-center space-x-1.5 text-white font-medium text-xs mt-1">
                  <Gauge className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span className="truncate">{vehicle.topSpeed}</span>
                </div>
              </div>
              <div className="col-span-2 pt-2 border-t border-[#232737]">
                <span className="text-[10px] uppercase text-[#7a7e92] block">Engine / Motor Architecture</span>
                <span className="text-xs text-white mt-1 block">{vehicle.engine}</span>
              </div>
              <div className="col-span-2 pt-2 border-t border-[#232737]">
                <span className="text-[10px] uppercase text-[#7a7e92] block">Transmission & Drivetrain</span>
                <span className="text-xs text-white mt-1 block">{vehicle.transmission} • {vehicle.drivetrain}</span>
              </div>
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#c5a059] font-semibold mb-3">
              Distinguished Engineering Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {vehicle.keyFeatures.map((feature, i) => (
                <li key={i} className="flex items-start space-x-2 text-xs text-[#bac0d6]">
                  <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Valuation and Acquisition Action */}
          <div className="pt-4 border-t border-[#212431] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#797d91] block">
                Price / Valuation Guide
              </span>
              <span className="text-lg font-serif font-bold text-white">
                {vehicle.priceNote}
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={onClose}
                className="px-5 py-3 border border-[#2f3344] text-[#a4a8bd] hover:text-white text-xs uppercase tracking-wider rounded-sm transition-colors"
              >
                Close Window
              </button>
              <button
                onClick={() => {
                  onClose();
                  onEnquire(vehicle);
                }}
                className="px-6 py-3 bg-[#c5a059] hover:bg-[#b08d48] text-[#0b0c10] font-semibold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center space-x-2 shadow-lg shadow-[#c5a059]/20"
              >
                <span>Inquire For Purchase</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
