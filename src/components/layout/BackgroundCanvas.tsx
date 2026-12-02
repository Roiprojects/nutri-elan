import React from 'react';

/**
 * Luminous Nutri Elan ambient background canvas matching nutrielan.com's fresh palette:
 * Pure crisp white base layered with sunlit butter-cream, pastel sky-ice, and fresh mint-sage halos
 * plus delicate sky-blue botanical contours.
 */
export const BackgroundCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-white"
      aria-hidden="true"
    >
      {/* Layer 1: Sunlit Butter Cream, Pastel Sky-Ice & Mint-Sage Watercolor Orbs */}
      <div
        className="absolute -top-32 -left-24 w-[660px] h-[660px] rounded-full opacity-70 blur-[110px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(254, 240, 206, 0.9) 0%, rgba(254, 240, 206, 0) 70%)',
        }}
      />
      <div
        className="absolute top-[18%] -right-28 w-[700px] h-[700px] rounded-full opacity-65 blur-[120px] animate-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 235, 252, 0.9) 0%, rgba(212, 235, 252, 0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[22%] w-[640px] h-[640px] rounded-full opacity-55 blur-[120px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(185, 227, 213, 0.8) 0%, rgba(185, 227, 213, 0) 70%)',
        }}
      />

      {/* Layer 2: Delicate Sky-Blue Botanical Contour Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05] text-[#0C458F]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 960"
        fill="none"
      >
        <path
          d="M-120 180 C 140 80, 360 280, 620 140 C 880 0, 1140 170, 1560 90"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M-120 225 C 155 125, 375 325, 635 185 C 895 45, 1155 215, 1560 135"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-100 540 C 260 420, 480 650, 820 510 C 1100 395, 1280 560, 1560 470"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M-120 820 C 220 710, 520 910, 860 790 C 1160 685, 1320 850, 1560 770"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="1180" cy="240" r="190" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 6" />
        <circle cx="210" cy="760" r="165" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 6" />
      </svg>

      {/* Layer 3: Subtle Architectural Hairlines */}
      <div className="hidden xl:block max-w-7xl mx-auto h-full relative">
        <div className="absolute inset-y-0 left-8 w-px bg-[#0C458F]/[0.04]" />
        <div className="absolute inset-y-0 right-8 w-px bg-[#0C458F]/[0.04]" />
      </div>
    </div>
  );
};
