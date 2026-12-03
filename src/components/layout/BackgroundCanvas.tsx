import React from 'react';

/**
 * Airy Light-Blue ambient background canvas:
 * Luminous Sky-Ice base layered with soft Powder Sky & Glacier Blue halos
 * plus delicate cerulean botanical contour lines.
 */
export const BackgroundCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#F4FAFF]"
      aria-hidden="true"
    >
      {/* Layer 1: Soft Powder Sky & Glacier Light-Blue Watercolor Orbs */}
      <div
        className="absolute -top-32 -left-24 w-[680px] h-[680px] rounded-full opacity-80 blur-[120px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(190, 226, 254, 0.85) 0%, rgba(190, 226, 254, 0) 70%)',
        }}
      />
      <div
        className="absolute top-[22%] -right-28 w-[720px] h-[720px] rounded-full opacity-75 blur-[120px] animate-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(206, 234, 255, 0.9) 0%, rgba(206, 234, 255, 0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[22%] w-[640px] h-[640px] rounded-full opacity-65 blur-[120px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(173, 218, 252, 0.75) 0%, rgba(173, 218, 252, 0) 70%)',
        }}
      />

      {/* Layer 2: Delicate Sky-Blue Botanical Contour Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] text-[#1565C0]"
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
          d="M-120 540 C 260 420, 480 650, 820 510 C 1100 395, 1280 560, 1560 470"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="1180" cy="240" r="190" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 6" />
      </svg>
    </div>
  );
};
