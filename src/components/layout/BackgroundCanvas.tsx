import React from 'react';

/**
 * Ambient artisanal background canvas rendered globally behind translucent site sections.
 * Combines:
 * 1. Soft sunlit botanical mesh orbs (honey gold, sage mist, warm apricot)
 * 2. Precision topographic contour arcs inspired by Karnataka's dryland millet terraces
 * 3. Subtle editorial vertical guide hairlines
 */
export const BackgroundCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#F9F5EE]"
      aria-hidden="true"
    >
      {/* Layer 1: Soft Drifting Sunlit Mesh Auras */}
      <div
        className="absolute -top-32 -left-24 w-[620px] h-[620px] rounded-full opacity-55 blur-[110px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 211, 148, 0.72) 0%, rgba(242, 211, 148, 0) 70%)',
        }}
      />
      <div
        className="absolute top-[22%] -right-32 w-[680px] h-[680px] rounded-full opacity-50 blur-[120px] animate-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(188, 219, 196, 0.72) 0%, rgba(188, 219, 196, 0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[25%] w-[640px] h-[640px] rounded-full opacity-45 blur-[120px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 196, 174, 0.65) 0%, rgba(242, 196, 174, 0) 70%)',
        }}
      />

      {/* Layer 2: Precision Botanical Topographic Contour Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.065] text-[#143326]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 960"
        fill="none"
      >
        {/* Upper-left harvest terrace contours */}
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
          d="M-120 270 C 170 170, 390 370, 650 230 C 910 90, 1170 260, 1560 180"
          stroke="currentColor"
          strokeWidth="0.9"
        />

        {/* Mid organic sweeping hill curves */}
        <path
          d="M-100 540 C 260 420, 480 650, 820 510 C 1100 395, 1280 560, 1560 470"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path
          d="M-100 590 C 260 470, 480 700, 820 560 C 1100 445, 1280 610, 1560 520"
          stroke="currentColor"
          strokeWidth="0.9"
        />

        {/* Lower flowing grain contour rings */}
        <path
          d="M-120 820 C 220 710, 520 910, 860 790 C 1160 685, 1320 850, 1560 770"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-120 865 C 220 755, 520 955, 860 835 C 1160 730, 1320 895, 1560 815"
          stroke="currentColor"
          strokeWidth="0.85"
        />

        {/* Subtle geometric botanical circles */}
        <circle cx="1180" cy="240" r="190" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 6" />
        <circle cx="1180" cy="240" r="245" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="210" cy="760" r="165" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 6" />
      </svg>

      {/* Layer 3: Subtle Architectural Editorial Grid Hairlines (desktop) */}
      <div className="hidden xl:block max-w-7xl mx-auto h-full relative">
        <div className="absolute inset-y-0 left-8 w-px bg-forest-900/[0.04]" />
        <div className="absolute inset-y-0 left-1/3 w-px bg-forest-900/[0.03]" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-forest-900/[0.03]" />
        <div className="absolute inset-y-0 right-8 w-px bg-forest-900/[0.04]" />
      </div>
    </div>
  );
};
