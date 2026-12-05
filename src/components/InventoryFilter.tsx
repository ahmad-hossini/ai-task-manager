import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { VehicleCategory } from '../types';

interface InventoryFilterProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'power-desc';
  onSortChange: (sort: 'featured' | 'price-asc' | 'price-desc' | 'power-desc') => void;
  onReset: () => void;
  totalResults: number;
}

const CATEGORIES: { label: string; value: string }[] = [
  { label: 'All Models', value: 'ALL' },
  { label: 'Hypercar', value: 'Hypercar' },
  { label: 'Ultra-Luxury Sedan', value: 'Ultra-Luxury Sedan' },
  { label: 'Supercar', value: 'Supercar' },
  { label: 'Grand Tourer', value: 'Grand Tourer' },
  { label: 'Electric Pickup', value: 'Electric Pickup' },
];

export const InventoryFilter: React.FC<InventoryFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onReset,
  totalResults,
}) => {
  return (
    <div className="bg-[#11131a] border border-[#21242f] p-5 sm:p-6 rounded-sm mb-8 space-y-5">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75798e]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search make or model (e.g. Bugatti, Rolls-Royce, V12, Tourbillon)..."
            aria-label="Search vehicles by make or model"
            className="w-full pl-10 pr-4 py-2.5 bg-[#171a23] border border-[#272b38] focus:border-[#c5a059] rounded-sm text-sm text-white placeholder-[#686c7f] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs uppercase tracking-wider text-[#8b8fa3] hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort selector */}
        <div className="flex items-center space-x-3">
          <SlidersHorizontal className="w-4 h-4 text-[#c5a059] hidden sm:inline" />
          <label htmlFor="sort-by-select" className="text-xs uppercase tracking-wider text-[#8e92a6] whitespace-nowrap">
            Sort By
          </label>
          <select
            id="sort-by-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="bg-[#171a23] border border-[#272b38] focus:border-[#c5a059] text-white text-xs py-2.5 px-3 rounded-sm uppercase tracking-wide focus:outline-none"
          >
            <option value="featured">Curated Selection</option>
            <option value="price-desc">Estimated Price (High to Low)</option>
            <option value="price-asc">Estimated Price (Low to High)</option>
            <option value="power-desc">Horsepower (Highest First)</option>
          </select>
        </div>
      </div>

      {/* Category Pills & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1d202b]">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by vehicle classification">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => onCategoryChange(cat.value)}
                className={`px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-[#c5a059] text-[#0b0c10] font-semibold'
                    : 'bg-[#181a24] text-[#a4a8bc] hover:text-white hover:bg-[#202330] border border-[#242835]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-4 text-xs text-[#8c90a3]">
          <span>Showing <strong className="text-white font-medium">{totalResults}</strong> vehicle{totalResults === 1 ? '' : 's'}</span>
          {(searchQuery || selectedCategory !== 'ALL' || sortBy !== 'featured') && (
            <button
              onClick={onReset}
              className="inline-flex items-center space-x-1 text-[#c5a059] hover:underline focus:outline-none"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
