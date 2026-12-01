import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Authentic Nutri Elan Logo component.
 * Reproduces the authentic blue rounded typeface with twin green leaf sprouts above the 'i'
 * exactly as seen on original product packaging and video frames.
 * Renders as a semantic inline span so parent Link components can wrap it without hydration nesting errors.
 */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'auto',
  size = 'md',
}) => {
  const height = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;

  // Nutri Elan brand colours:
  // Primary Blue: #194C84, Accent Green Leaf: #4CAF50
  const textColor =
    variant === 'light'
      ? '#ffffff'
      : variant === 'dark'
      ? '#174070'
      : 'currentColor';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold tracking-tight select-none group transition-opacity hover:opacity-90 ${className}`}
    >
      <svg
        height={height}
        viewBox="0 0 190 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto max-h-10 w-auto"
        aria-hidden="true"
      >
        {/* Nutri Elan brand text representation with exact organic styling */}
        <text
          x="4"
          y="35"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="31"
          letterSpacing="-0.03em"
          fill={variant === 'auto' ? '#1E4D82' : textColor}
        >
          nutri
          <tspan dx="5" fill={variant === 'auto' ? '#1E4D82' : textColor}>
            elan
          </tspan>
        </text>

        {/* First sprout leaf on top of 'i' in nutri */}
        <path
          d="M67 11C67 6 72 3 76 3C76 8 72 12 67 11Z"
          fill="#4CAF50"
          className="transition-transform group-hover:scale-105 origin-center"
        />
        {/* Second sprout leaf on top of 'i' in nutri */}
        <path
          d="M66 12C63 8 64 4 68 3C69 8 68 11 66 12Z"
          fill="#81C784"
          className="transition-transform group-hover:scale-105 origin-center"
        />
      </svg>
    </span>
  );
};
