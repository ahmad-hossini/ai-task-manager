import React, { useState } from 'react';
import { Shield, Menu, X, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onEnquiryClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onEnquiryClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0b0c10]/90 backdrop-blur-md border-b border-[#21242d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('hero')}
          className="flex items-center space-x-3 text-left focus:outline-none group"
          aria-label="VYRWEX Luxury Auto Showroom Home"
        >
          <div className="w-10 h-10 rounded border border-[#c5a059]/40 flex items-center justify-center bg-gradient-to-br from-[#1a1c23] to-[#0d0e12] group-hover:border-[#c5a059] transition-colors">
            <Shield className="w-5 h-5 text-[#c5a059]" />
          </div>
          <div>
            <span className="text-xl tracking-[0.25em] font-serif font-bold text-white block leading-none">
              VYRWEX
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#a0a4b8] block mt-1">
              Luxury Gallery
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wider uppercase text-[#c0c4d6]">
          <button
            onClick={() => handleNav('hero')}
            className="hover:text-[#c5a059] transition-colors py-2"
          >
            Home
          </button>
          <button
            onClick={() => handleNav('inventory')}
            className="hover:text-[#c5a059] transition-colors py-2"
          >
            Inventory
          </button>
          <button
            onClick={() => handleNav('about')}
            className="hover:text-[#c5a059] transition-colors py-2"
          >
            Heritage
          </button>
          <button
            onClick={() => handleNav('enquiry')}
            className="hover:text-[#c5a059] transition-colors py-2"
          >
            Contact
          </button>
        </nav>

        {/* Call to action */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onEnquiryClick}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-sm border border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#0b0c10] text-xs font-semibold uppercase tracking-widest transition-all duration-200"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Private Acquisition</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          className="md:hidden p-2 text-[#a0a4b8] hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e1017] border-b border-[#21242d] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2">
          <button
            onClick={() => handleNav('hero')}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-white hover:text-[#c5a059]"
          >
            Home
          </button>
          <button
            onClick={() => handleNav('inventory')}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-white hover:text-[#c5a059]"
          >
            Inventory (6 Vehicles)
          </button>
          <button
            onClick={() => handleNav('about')}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-white hover:text-[#c5a059]"
          >
            Heritage
          </button>
          <button
            onClick={() => handleNav('enquiry')}
            className="block w-full text-left py-2 text-sm uppercase tracking-wider text-white hover:text-[#c5a059]"
          >
            Contact Concierge
          </button>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquiryClick();
              }}
              className="w-full py-3 text-center rounded-sm border border-[#c5a059] text-[#c5a059] font-medium text-xs uppercase tracking-widest"
            >
              Private Acquisition
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
