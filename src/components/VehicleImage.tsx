import React, { useState } from 'react';

interface VehicleImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`Fallback visualization for ${alt}`}
        className={`bg-[#14181F] flex flex-col items-center justify-center border border-[#2C3542] text-[#8E9AAB] p-6 text-center ${className}`}
      >
        <svg
          className="w-12 h-12 mb-3 text-[#C5A880]/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M3 16l5-5c.9-.9 2.1-.9 3 0l5 5M14 14l2-2c.9-.9 2.1-.9 3 0l2 2M4 6h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
          />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">Curated Imagery Unavailable</span>
        <span className="text-[11px] text-[#8E9AAB] mt-1">Private showcase file on demand</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#14181F] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#14181F] via-[#1D232C] to-[#14181F] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-transform duration-500 hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
