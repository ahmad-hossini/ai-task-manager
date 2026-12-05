import React, { useState, useEffect } from 'react';
import { Vehicle, EnquiryData } from '../types';
import { VEHICLES } from '../data/vehicles';
import { Send, CheckCircle, AlertCircle, Info, ShieldCheck } from 'lucide-react';

interface EnquiryFormProps {
  preselectedVehicleId?: string;
  onSubmittedNotice?: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  vehicleId?: string;
  message?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ preselectedVehicleId }) => {
  const [formData, setFormData] = useState<EnquiryData>({
    fullName: '',
    email: '',
    phone: '',
    vehicleId: preselectedVehicleId || VEHICLES[0].id,
    message: '',
    preferredContact: 'email',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<EnquiryData | null>(null);

  useEffect(() => {
    if (preselectedVehicleId) {
      setFormData((prev) => ({ ...prev, vehicleId: preselectedVehicleId }));
    }
  }, [preselectedVehicleId]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full legal name is required.';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter at least 3 characters.';
    }

    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,6}$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Valid email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g. client@domain.com).';
    }

    if (!formData.vehicleId) {
      newErrors.vehicleId = 'Please designate a vehicle of interest.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide acquisition or consultation inquiries.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Inquiry details should be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedSnapshot({ ...formData });
      setIsSubmitted(true);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      vehicleId: VEHICLES[0].id,
      message: '',
      preferredContact: 'email',
    });
    setErrors({});
    setIsSubmitted(false);
    setSubmittedSnapshot(null);
  };

  const selectedCar = VEHICLES.find((v) => v.id === (submittedSnapshot?.vehicleId || formData.vehicleId));

  return (
    <section id="enquiry" className="py-20 bg-[#0e1017] border-t border-[#1d202b]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Confidential Acquisition Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Private Client Consultation
          </h2>
          <p className="text-sm text-[#8f93a8] max-w-xl mx-auto mt-2">
            Initiate confidential commissioning or delivery inquiries for any of our six featured vehicles.
          </p>
        </div>

        {/* Demonstration Disclaimer Banner */}
        <div className="bg-[#161922] border-l-4 border-[#c5a059] p-4 mb-8 text-xs text-[#a0a4b8] flex items-start space-x-3 rounded-r-sm">
          <Info className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block uppercase tracking-wider mb-0.5">Demonstration Notice</span>
            This luxury auto dealership is an interactive demonstration showcase. Inquiries submitted via this form are verified in client state for user validation and are not dispatched over remote mail servers or stored externally.
          </div>
        </div>

        {isSubmitted && submittedSnapshot ? (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#141720] border border-[#c5a059]/40 p-8 rounded-sm text-center animate-in fade-in duration-300"
          >
            <div className="w-12 h-12 mx-auto rounded-full bg-[#c5a059]/10 border border-[#c5a059] flex items-center justify-center text-[#c5a059] mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white mb-2">
              Inquiry Form Successfully Verified
            </h3>
            <p className="text-sm text-[#a2a6ba] max-w-md mx-auto mb-6">
              Thank you, <strong className="text-white">{submittedSnapshot.fullName}</strong>. Your acquisition request for the{' '}
              <strong className="text-[#c5a059]">{selectedCar ? `${selectedCar.make} ${selectedCar.model}` : 'selected vehicle'}</strong>{' '}
              has been validated under our client concierge protocol.
            </p>

            <div className="bg-[#0c0d12] border border-[#212431] p-4 max-w-md mx-auto text-left text-xs space-y-2 mb-6 rounded-sm">
              <div><span className="text-[#75788d]">Contact Email:</span> <span className="text-white font-mono">{submittedSnapshot.email}</span></div>
              {submittedSnapshot.phone && <div><span className="text-[#75788d]">Telephone:</span> <span className="text-white font-mono">{submittedSnapshot.phone}</span></div>}
              <div><span className="text-[#75788d]">Preferred Channel:</span> <span className="text-white capitalize">{submittedSnapshot.preferredContact}</span></div>
              <div><span className="text-[#75788d]">Inquiry Note:</span> <p className="text-[#ced2e5] mt-1 italic">"{submittedSnapshot.message}"</p></div>
            </div>

            <button
              onClick={handleResetForm}
              className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08d48] text-[#0b0c10] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="bg-[#131620] border border-[#222633] p-6 sm:p-8 rounded-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                  Full Legal Name <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Lord Alexander Sterling"
                  className={`w-full px-4 py-2.5 bg-[#181c27] border ${errors.fullName ? 'border-red-500' : 'border-[#2a2f3f]'} focus:border-[#c5a059] rounded-sm text-sm text-white placeholder-[#5e6377] focus:outline-none transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-400 mt-1 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                  Private Email Address <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="client@privateholding.com"
                  className={`w-full px-4 py-2.5 bg-[#181c27] border ${errors.email ? 'border-red-500' : 'border-[#2a2f3f]'} focus:border-[#c5a059] rounded-sm text-sm text-white placeholder-[#5e6377] focus:outline-none transition-colors`}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Telephone */}
              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                  Telephone / Mobile (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 019-2834"
                  className="w-full px-4 py-2.5 bg-[#181c27] border border-[#2a2f3f] focus:border-[#c5a059] rounded-sm text-sm text-white placeholder-[#5e6377] focus:outline-none transition-colors"
                />
              </div>

              {/* Target Vehicle */}
              <div>
                <label htmlFor="vehicleId" className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                  Vehicle of Interest <span className="text-[#c5a059]">*</span>
                </label>
                <select
                  id="vehicleId"
                  name="vehicleId"
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                  className={`w-full px-4 py-2.5 bg-[#181c27] border ${errors.vehicleId ? 'border-red-500' : 'border-[#2a2f3f]'} focus:border-[#c5a059] rounded-sm text-sm text-white focus:outline-none transition-colors`}
                >
                  {VEHICLES.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.make} {car.model} ({car.year})
                    </option>
                  ))}
                </select>
                {errors.vehicleId && (
                  <p className="text-xs text-red-400 mt-1 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.vehicleId}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Contact Preference */}
            <div>
              <span className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                Preferred Consultation Method
              </span>
              <div className="flex items-center space-x-6 text-sm text-[#c0c4d7]">
                <label className="inline-flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="preferredContact"
                    value="email"
                    checked={formData.preferredContact === 'email'}
                    onChange={() => setFormData({ ...formData, preferredContact: 'email' })}
                    className="accent-[#c5a059]"
                  />
                  <span>Encrypted Email</span>
                </label>
                <label className="inline-flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="preferredContact"
                    value="phone"
                    checked={formData.preferredContact === 'phone'}
                    onChange={() => setFormData({ ...formData, preferredContact: 'phone' })}
                    className="accent-[#c5a059]"
                  />
                  <span>Direct Concierge Phone Call</span>
                </label>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-wider text-[#9ba0b4] mb-2 font-medium">
                Acquisition Inquiry / Commission Notes <span className="text-[#c5a059]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Specify your requirements, delivery country, timeline, bespoke options, or trade-in inquiries..."
                className={`w-full px-4 py-2.5 bg-[#181c27] border ${errors.message ? 'border-red-500' : 'border-[#2a2f3f]'} focus:border-[#c5a059] rounded-sm text-sm text-white placeholder-[#5e6377] focus:outline-none transition-colors`}
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1 flex items-center space-x-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex items-center justify-between">
              <p className="text-xs text-[#707488]">
                All inquiries are treated with extreme discretion.
              </p>
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#c5a059] hover:bg-[#b08d48] text-[#0b0c10] font-semibold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center space-x-2 shadow-lg shadow-[#c5a059]/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Private Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
