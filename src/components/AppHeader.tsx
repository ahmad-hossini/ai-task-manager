import React from 'react';

interface AppHeaderProps {
  activeSection: 'catalog' | 'enquiry';
  onNavigate: (section: 'catalog' | 'enquiry') => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ activeSection, onNavigate }) => {
  return (
    <header className="border-b border-[#2C3542] bg-[#0B0D10]/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-[#C5A880] to-[#8E724C] flex items-center justify-center text-black font-bold tracking-widest text-lg shadow">
            V
          </div>
          <div>
            <span className="text-xl font-semibold tracking-[0.2em] text-slate-100 uppercase">
              VYRWEX
            </span>
            <p className="text-xs text-[#8E9AAB] tracking-wider uppercase font-mono">Luxury Auto Gallery</p>
          </div>
        </div>

        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className={`px-3 py-2 text-sm uppercase tracking-wider font-medium transition-colors rounded-sm ${
              activeSection === 'catalog'
                ? 'text-[#C5A880] border-b-2 border-[#C5A880]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Showroom
          </button>
          <button
            type="button"
            onClick={() => onNavigate('enquiry')}
            className={`px-4 py-2 text-sm uppercase tracking-wider font-medium transition-all rounded-sm border ${
              activeSection === 'enquiry'
                ? 'bg-[#C5A880] text-[#0B0D10] border-[#C5A880] font-semibold'
                : 'border-[#C5A880]/60 text-[#C5A880] hover:bg-[#C5A880]/10'
            }`}
          >
            Private Enquiry
          </button>
        </nav>
      </div>
    </header>
  );
};
