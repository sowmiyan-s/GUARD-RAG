import React from 'react';

export const BeamsBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Light Mode Soft Architectural Backdrop */}
      <div
        className="absolute inset-0 block dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 15%, rgba(0, 185, 30, 0.08), transparent 70%), linear-gradient(180deg, #ffffff 0%, #fafafa 100%)',
        }}
      />

      {/* Dark Mode Luxury Gradient Photo Backdrop */}
      <div
        className="absolute inset-0 hidden bg-cover bg-top bg-no-repeat opacity-40 mix-blend-screen transition-opacity duration-1000 dark:block"
        style={{ backgroundImage: 'url("./assets/hero-gradient.jpg")' }}
      />

      {/* Dark Mode Atmospheric Radial Darkening */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, transparent 20%, rgba(6, 7, 9, 0.6) 65%, #060709 100%)',
        }}
      />

      {/* Subtle organic light rays */}
      <svg
        className="absolute inset-0 h-full w-full opacity-35 dark:opacity-40"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="beamA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00b91e" stopOpacity="0" />
            <stop offset="50%" stopColor="#00b91e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#00b91e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beamB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line x1="-10%" y1="25%" x2="110%" y2="15%" stroke="url(#beamA)" strokeWidth="1.2" opacity="0.6" />
        <line x1="110%" y1="10%" x2="-10%" y2="80%" stroke="url(#beamB)" strokeWidth="0.8" opacity="0.4" />
      </svg>
    </div>
  );
};

export default BeamsBackground;
