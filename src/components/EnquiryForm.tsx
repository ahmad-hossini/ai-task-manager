import React, { useState, useEffect } from 'react';
import { Vehicle, EnquiryFormData, EnquiryFormErrors } from '../types/vehicle';

interface EnquiryFormProps {
  vehicles: Vehicle[];
  preselectedVehicleId?: string;
  onComplete?: () => void;
}

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  vehicles,
  preselectedVehicleId,
  onComplete,
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    email: '',
    vehicleId: preselectedVehicleId || (vehicles[0]?.id ?? ''),
    message: '',
  });

  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedData, setSubmittedData] = useState<EnquiryFormData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedVehicleId) {
      setFormData((prev) => ({ ...prev, vehicleId: preselectedVehicleId }));
    }
  }, [preselectedVehicleId]);

  const validate = (): boolean => {
    const newErrors: EnquiryFormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      newErrors.name = 'Please provide your full legal name or representative name.';
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Name must be at least 2 characters long.';
    }

    if (!trimmedEmail) {
      newErrors.email = 'An email address is required for confidential correspondence.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      newErrors.email = 'Please provide a valid email format (e.g. client@example.com).';
    }

    if (!formData.vehicleId) {
      newErrors.vehicleId = 'Please select a vehicle of interest.';
    }

    if (!trimmedMessage) {
      newErrors.message = 'Please specify your requirements or timing preference.';
    } else if (trimmedMessage.length < 10) {
      newErrors.message = 'Enquiry message must contain at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulated safe client-side dispatch
    setTimeout(() => {
      setSubmittedData({ ...formData });
      setIsSubmitting(false);
      if (onComplete) onComplete();
    }, 200);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      name: '',
      email: '',
      vehicleId: vehicles[0]?.id ?? '',
      message: '',
    });
    setErrors({});
  };

  const selectedCar = vehicles.find((v) => v.id === formData.vehicleId);

  return (
    <section id="enquiry-section" aria-labelledby="enquiry-heading" className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="bg-[#14181F] border border-[#2C3542] p-6 sm:p-10 shadow-xl">
        <div className="mb-8 text-center sm:text-left">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C5A880] block mb-2">
            VIP Private Advisory
          </span>
          <h2 id="enquiry-heading" className="text-2xl sm:text-3xl font-bold tracking-wide text-slate-100">
            Request Vehicle Acquisition Dossier
          </h2>
          <p className="text-sm text-[#8E9AAB] mt-2 max-w-2xl">
            Complete the confidential enquiry below. Please note: this interface functions in a local demo mode for verification; requests are confirmed client-side without external network dispatch.
          </p>
        </div>

        {submittedData ? (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#0B0D10] border border-[#C5A880]/50 p-6 sm:p-8 space-y-4 text-center sm:text-left animate-fadeIn"
          >
            <div className="w-12 h-12 mx-auto sm:mx-0 rounded-full bg-[#C5A880]/20 border border-[#C5A880] flex items-center justify-center text-[#C5A880] text-xl font-bold">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100 uppercase tracking-wide">
                Enquiry Recorded Successfully (Demo Mode)
              </h3>
              <p className="text-sm text-[#8E9AAB] mt-1">
                Thank you, <strong className="text-slate-200">{submittedData.name}</strong>. Your advisory request for the{' '}
                <span className="text-[#C5A880] font-medium">
                  {vehicles.find((v) => v.id === submittedData.vehicleId)?.make}{' '}
                  {vehicles.find((v) => v.id === submittedData.vehicleId)?.model}
                </span>{' '}
                has been processed locally.
              </p>
            </div>
            <div className="bg-[#14181F] p-4 text-xs font-mono text-slate-300 border border-[#2C3542] space-y-1.5 text-left">
              <p><span className="text-[#8E9AAB]">Email Dispatch Target:</span> {submittedData.email}</p>
              <p><span className="text-[#8E9AAB]">Assigned Vehicle Ref:</span> {submittedData.vehicleId}</p>
              <p><span className="text-[#8E9AAB]">Client Note:</span> {submittedData.message}</p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 text-xs uppercase tracking-wider font-semibold bg-[#C5A880] text-[#0B0D10] hover:bg-[#D8BC95] transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label htmlFor="client-name" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Full Name <span className="text-[#C5A880]" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="client-name"
                name="name"
                autoComplete="name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'client-name-error' : undefined}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Lord Alexander Sterling"
                className="w-full bg-[#0B0D10] border border-[#2C3542] px-4 py-3 text-sm text-slate-100 placeholder-[#8E9AAB]/50 focus:border-[#C5A880] transition-colors rounded-none"
              />
              {errors.name && (
                <p id="client-name-error" role="alert" className="text-xs text-rose-400 mt-1.5 font-mono">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="client-email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Confidential Email Address <span className="text-[#C5A880]" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="client-email"
                name="email"
                autoComplete="email"
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'client-email-error' : undefined}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="client@private-office.com"
                className="w-full bg-[#0B0D10] border border-[#2C3542] px-4 py-3 text-sm text-slate-100 placeholder-[#8E9AAB]/50 focus:border-[#C5A880] transition-colors rounded-none"
              />
              {errors.email && (
                <p id="client-email-error" role="alert" className="text-xs text-rose-400 mt-1.5 font-mono">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="vehicle-select" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Selected Vehicle of Interest <span className="text-[#C5A880]" aria-hidden="true">*</span>
              </label>
              <select
                id="vehicle-select"
                name="vehicleId"
                aria-required="true"
                aria-invalid={!!errors.vehicleId}
                aria-describedby={errors.vehicleId ? 'vehicle-select-error' : undefined}
                value={formData.vehicleId}
                onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                className="w-full bg-[#0B0D10] border border-[#2C3542] px-4 py-3 text-sm text-slate-100 focus:border-[#C5A880] transition-colors rounded-none"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id} className="bg-[#14181F] text-slate-100">
                    {v.make} {v.model} ({v.powertrain}) — {v.priceLabel}
                  </option>
                ))}
              </select>
              {errors.vehicleId && (
                <p id="vehicle-select-error" role="alert" className="text-xs text-rose-400 mt-1.5 font-mono">
                  {errors.vehicleId}
                </p>
              )}
              {selectedCar && (
                <p className="text-xs text-[#8E9AAB] mt-1.5 font-mono">
                  Selected: {selectedCar.year} {selectedCar.make} {selectedCar.model} • Status: {selectedCar.priceLabel}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="client-message" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Acquisition Requirements / Timing <span className="text-[#C5A880]" aria-hidden="true">*</span>
              </label>
              <textarea
                id="client-message"
                name="message"
                rows={4}
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'client-message-error' : undefined}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Please share your delivery location, custom spec requests, or preferred consultation window..."
                className="w-full bg-[#0B0D10] border border-[#2C3542] px-4 py-3 text-sm text-slate-100 placeholder-[#8E9AAB]/50 focus:border-[#C5A880] transition-colors rounded-none resize-y"
              />
              {errors.message && (
                <p id="client-message-error" role="alert" className="text-xs text-rose-400 mt-1.5 font-mono">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#2C3542]">
              <span className="text-xs text-[#8E9AAB] font-mono">
                All consultations subject to non-disclosure protocols.
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 text-xs uppercase tracking-[0.15em] font-bold bg-[#C5A880] text-[#0B0D10] hover:bg-[#D8BC95] transition-all disabled:opacity-50 shadow-md"
              >
                {isSubmitting ? 'Transmitting Request...' : 'Submit Confidential Enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
