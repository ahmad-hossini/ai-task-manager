import React, { useEffect, useRef } from 'react';
import { Vehicle } from '../types/vehicle';
import { VehicleImage } from './VehicleImage';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onEnquireFromDetail: (vehicle: Vehicle) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onEnquireFromDetail,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!vehicle) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-vehicle-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative bg-[#14181F] border border-[#2C3542] max-w-3xl w-full text-slate-100 shadow-2xl overflow-hidden my-8"
      >
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-[#2C3542]">
          <div>
            <span className="text-xs font-mono uppercase text-[#C5A880] tracking-widest">
              {vehicle.category} • {vehicle.year}
            </span>
            <h2 id="modal-vehicle-title" className="text-2xl font-bold tracking-wide mt-0.5">
              {vehicle.make} {vehicle.model}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close specifications view"
            className="p-2 text-slate-400 hover:text-white border border-[#2C3542] hover:border-slate-400 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          <VehicleImage
            src={vehicle.image}
            alt={`${vehicle.make} ${vehicle.model}`}
            className="w-full h-64 sm:h-80"
          />

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#8E9AAB] mb-2">
              Editorial Overview
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-light">
              {vehicle.description}
            </p>
          </div>

          <div className="border border-[#2C3542] bg-[#0B0D10]/50 p-4 sm:p-5">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A880] mb-4">
              Verified Technical Specifications
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">Powertrain / Engine</dt>
                <dd className="text-slate-100 font-medium mt-0.5">{vehicle.specs.engine}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">Total Output</dt>
                <dd className="text-slate-100 font-medium mt-0.5">{vehicle.specs.horsepower}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">0 - 100 km/h (62 mph)</dt>
                <dd className="text-slate-100 font-medium mt-0.5">{vehicle.specs.acceleration}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">Governed Top Speed</dt>
                <dd className="text-slate-100 font-medium mt-0.5">{vehicle.specs.topSpeed}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">Drivetrain Architecture</dt>
                <dd className="text-slate-100 font-medium mt-0.5">{vehicle.specs.drivetrain}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#8E9AAB] uppercase">Commercial Terms</dt>
                <dd className="text-[#C5A880] font-semibold mt-0.5">{vehicle.priceLabel}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-[#0B0D10] border-t border-[#2C3542] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-[#8E9AAB] block">Inquire about bespoke acquisition:</span>
            <span className="text-sm font-semibold text-[#C5A880]">{vehicle.priceLabel}</span>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs uppercase tracking-wider text-slate-300 border border-[#2C3542] hover:text-white transition-colors"
            >
              Return
            </button>
            <button
              type="button"
              onClick={() => onEnquireFromDetail(vehicle)}
              className="px-5 py-2 text-xs uppercase tracking-wider font-semibold bg-[#C5A880] hover:bg-[#D8BC95] text-[#0B0D10] transition-colors shadow"
            >
              Request Private Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
