import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Refined Nutri Elan Brand Wordmark.
 * Renders the crisp rounded lowercase wordmark in Plus Jakarta Sans with sculpted
 * twin emerald botanical leaves above the 'i' — sharp at every DPI on light & dark surfaces.
 */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'auto',
  size = 'md',
}) => {
  const height = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;

  const textColor =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'dark'
      ? '#0A2652'
      : '#0C458F';

  return (
    <span
      className={`inline-flex items-center select-none group transition-opacity duration-300 hover:opacity-90 ${className}`}
    >
      <svg
        height={height}
        viewBox="0 0 198 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto max-h-11 w-auto"
        aria-hidden="true"
      >
        <text
          x="2"
          y="36"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="31"
          letterSpacing="-0.04em"
          fill={textColor}
        >
          nutri
          <tspan dx="6" fill={textColor} fontWeight="700">
            elan
          </tspan>
        </text>

        {/* Sculpted Twin Sprout Leaves above 'i' */}
        <path
          d="M66.5 12.5C66.8 6.8 72.2 3.2 76.8 3.2C76.5 8.8 71.8 13.2 66.5 12.5Z"
          fill="#2E9E52"
          className="transition-transform duration-300 group-hover:scale-105 origin-center"
        />
        <path
          d="M65.8 13C62.4 9.2 63.2 4.6 67.2 3.4C68.6 8 67.8 11.4 65.8 13Z"
          fill="#A3D1C2"
          className="transition-transform duration-300 group-hover:scale-105 origin-center"
        />
      </svg>
    </span>
  );
};
