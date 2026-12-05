import React from 'react';
import { ChevronRight, ArrowDown } from 'lucide-react';

interface HeroProps {
  onExploreInventory: () => void;
  onOpenEnquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreInventory, onOpenEnquiry }) => {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Luxury Background Glow & Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-[0.28] filter contrast-125 transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=2000&q=85')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.08)_0,transparent_70%)]" />

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 pb-24 z-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#c5a059]/40 bg-[#161820]/70 text-[#c5a059] text-xs font-semibold tracking-widest uppercase mb-6">
          <span>Sanctuary of High Horology & Automotive Art</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-white mb-6 leading-tight">
          Curated Automotive <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#dedede] to-[#c5a059]">
            Excellence & Prestige
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#a2a6b8] leading-relaxed mb-10">
          Showcasing an ultra-exclusive collection of hypercars, grand tourers, and bespoke coachbuilt icons.
          Discover automotive mastery with transparent consultation and dedicated private client concierge.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onExploreInventory}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#c5a059] hover:bg-[#b38e47] text-[#0b0c10] font-semibold text-sm uppercase tracking-widest rounded-sm transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-[#c5a059]/20"
          >
            <span>Explore Featured Inventory</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenEnquiry}
            className="w-full sm:w-auto px-8 py-3.5 border border-[#3b3f4f] hover:border-[#c5a059] text-[#e0e2ec] hover:text-white font-medium text-sm uppercase tracking-widest rounded-sm transition-colors duration-200 bg-[#12141a]/60 backdrop-blur-sm"
          >
            Consult Concierge
          </button>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 pt-10 border-t border-[#1d202b] text-left">
          <div>
            <p className="text-2xl font-serif font-bold text-white">6</p>
            <p className="text-xs text-[#8c90a3] uppercase tracking-wider mt-1">Featured Masterpieces</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-bold text-white">1,800 HP</p>
            <p className="text-xs text-[#8c90a3] uppercase tracking-wider mt-1">Peak Mechanical Output</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-bold text-white">Bespoke</p>
            <p className="text-xs text-[#8c90a3] uppercase tracking-wider mt-1">Private Acquisition</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-bold text-white">Global</p>
            <p className="text-xs text-[#8c90a3] uppercase tracking-wider mt-1">Discreet Logistics</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-[#74788c] animate-bounce pointer-events-none">
        <span className="text-[10px] uppercase tracking-widest mb-1">Scroll to Discover</span>
        <ArrowDown className="w-4 h-4" />
      </div>
    </section>
  );
};
