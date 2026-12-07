import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official Nutri Elan Foods Logo (original brand artwork, background cleanly removed).
 * Preserves the exact original cobalt outline, white letterforms, and twin-leaf mark untouched.
 */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'auto',
  size = 'md',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-7 sm:h-8'
      : size === 'lg'
      ? 'h-12 sm:h-14'
      : 'h-9 sm:h-10';

  const variantEffect =
    variant === 'light'
      ? 'drop-shadow-[0_2px_10px_rgba(255,255,255,0.22)]'
      : '';

  return (
    <span
      className={`inline-flex items-center select-none transition-opacity duration-200 hover:opacity-90 ${className}`}
    >
      <Image
        src="/logo/nutri-elan-logo.png"
        alt="Nutri Elan Foods"
        width={1003}
        height={256}
        priority
        className={`${heightClass} w-auto object-contain ${variantEffect}`}
      />
    </span>
  );
};
