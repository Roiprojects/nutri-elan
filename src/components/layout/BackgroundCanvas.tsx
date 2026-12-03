import React from 'react';

/**
 * Pure Crisp White ambient canvas with ultra-subtle sky-blue & sunlit warm-cream corner halos.
 * Keeps Pure White sections bright and clean while preserving soft brand atmosphere.
 */
export const BackgroundCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-white"
      aria-hidden="true"
    >
      <div
        className="absolute -top-32 -right-24 w-[580px] h-[580px] rounded-full opacity-45 blur-[130px] animate-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 228, 254, 0.75) 0%, rgba(196, 228, 254, 0) 70%)',
        }}
      />
      <div
        className="absolute bottom-[-14%] -left-24 w-[540px] h-[540px] rounded-full opacity-40 blur-[130px] animate-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(254, 242, 212, 0.75) 0%, rgba(254, 242, 212, 0) 70%)',
        }}
      />
    </div>
  );
};
