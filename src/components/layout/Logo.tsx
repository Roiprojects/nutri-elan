import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Refined Nutri Elan Brand Wordmark.
 * Uses pure HTML/CSS typography with exact relative positioning on the 'i'
 * so the twin emerald botanical leaves sit pixel-perfect centered above the 'i' at every size & DPI.
 */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'auto',
  size = 'md',
}) => {
  const colorClass =
    variant === 'light'
      ? 'text-white'
      : variant === 'dark'
      ? 'text-[#0A2652]'
      : 'text-[#0C458F]';

  const sizeClass =
    size === 'sm'
      ? 'text-[1.4rem]'
      : size === 'lg'
      ? 'text-[2.25rem]'
      : 'text-[1.75rem]';

  const leafClass =
    size === 'sm'
      ? 'w-3.5 h-2.5 -top-[3px]'
      : size === 'lg'
      ? 'w-5 h-3.5 -top-[4px]'
      : 'w-4 h-3 -top-[3px]';

  return (
    <span
      className={`inline-flex items-baseline font-sans font-extrabold tracking-[-0.045em] leading-none select-none group transition-opacity duration-300 hover:opacity-90 ${sizeClass} ${colorClass} ${className}`}
    >
      <span>nutr</span>
      <span className="relative inline-block">
        <span aria-hidden="true" className="inline-block">
          ı
        </span>
        <span className="sr-only">i</span>
        <svg
          viewBox="0 0 20 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={`absolute left-1/2 -translate-x-[42%] pointer-events-none transition-transform duration-300 group-hover:scale-110 ${leafClass}`}
        >
          {/* Right primary emerald sprout */}
          <path d="M9.5 11.5C9.8 5.2 14.8 1.5 19.2 1.5C18.8 7.5 14.5 12.2 9.5 11.5Z" fill="#2E9E52" />
          {/* Left tender mint-green sprout */}
          <path d="M9.2 11.8C5.4 8.2 5.6 3.5 9.2 2C11.2 6.2 10.8 9.8 9.2 11.8Z" fill="#8CD4A4" />
        </svg>
      </span>
      <span className="ml-[0.14em] font-bold">elan</span>
    </span>
  );
};
