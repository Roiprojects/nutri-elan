import React from 'react';

type DividerVariant = 'ivory-to-plum' | 'plum-to-ivory' | 'ivory-to-ivory';

interface SectionDividerProps {
  variant: DividerVariant;
  className?: string;
}

/**
 * Organic SVG wave divider that bridges colour transitions between sections.
 * Renders as a full-width negative-margin element so it overlaps neither section.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({ variant, className = '' }) => {
  const configs: Record<DividerVariant, { bg: string; fill: string }> = {
    'ivory-to-plum': { bg: '#F7EEDF', fill: '#35101D' },
    'plum-to-ivory': { bg: '#35101D', fill: '#F7EEDF' },
    'ivory-to-ivory': { bg: '#F7EEDF', fill: '#F7EEDF' },
  };

  const { bg, fill } = configs[variant];

  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${className}`}
      style={{ background: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-16 sm:h-20"
      >
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};
