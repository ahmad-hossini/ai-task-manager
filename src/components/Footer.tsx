import React from 'react';
import { Shield, MapPin, Mail, Phone, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090a0d] border-t border-[#1a1c24] text-[#8e92a4] text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded border border-[#c5a059]/40 flex items-center justify-center bg-[#14161d]">
                <Shield className="w-4 h-4 text-[#c5a059]" />
              </div>
              <span className="text-lg tracking-[0.2em] font-serif font-bold text-white">
                VYRWEX
              </span>
            </div>
            <p className="text-xs text-[#7d8194] leading-relaxed">
              An autonomous international salon for collectors and connoisseurs of hypercars, coachbuilt marvels, and ultra-luxury grand tourers.
            </p>
            <div className="flex items-center space-x-1.5 text-[11px] text-[#c5a059]">
              <Lock className="w-3.5 h-3.5" />
              <span>Strictly Discreet Private Brokerage</span>
            </div>
          </div>

          {/* Col 2: Showroom Highlights */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Featured Lineage
            </h4>
            <ul className="space-y-2">
              <li><span className="hover:text-white transition-colors cursor-pointer">Bugatti Tourbillon V16</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Rolls-Royce Phantom</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Lamborghini Revuelto HPEV</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Ferrari 12Cilindri V12</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">McLaren W1 Ground-Effect</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Tesla Cybertruck Cyberbeast</span></li>
            </ul>
          </div>

          {/* Col 3: Client Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Private Client Services
            </h4>
            <ul className="space-y-2 text-[#7d8194]">
              <li>Bespoke Commission Consultation</li>
              <li>Global Airfreight & Armored Logistics</li>
              <li>Independent Provenance Verification</li>
              <li>Pre-Delivery Horological & Detail Valeting</li>
              <li>Collector Portfolio Valuation</li>
            </ul>
          </div>

          {/* Col 4: Salon Location */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Private Office Location
            </h4>
            <div className="space-y-3 text-[#7d8194]">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>Avenue des Beaux-Arts, 98000 Monaco & Mayfair, London</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>concierge@vyrwex-gallery.com</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>+377 99 00 24 00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-8 border-t border-[#181a22] flex flex-col md:flex-row items-center justify-between text-[11px] text-[#65697a] gap-4">
          <p>
            © {new Date().getFullYear()} VYRWEX Luxury Auto Gallery. All manufacturer trademarks and logos remain the property of their respective owners. Indicative pricing values are illustrative estimates.
          </p>
          <div className="flex space-x-6 text-[#8b8fa0]">
            <span className="hover:text-white cursor-pointer">Terms of Commission</span>
            <span className="hover:text-white cursor-pointer">Client Confidentiality</span>
            <span className="hover:text-white cursor-pointer">Security Protocol</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
