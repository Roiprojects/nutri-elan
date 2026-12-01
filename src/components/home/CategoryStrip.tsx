import React from 'react';
import { motion } from 'framer-motion';

interface CategoryStripProps {
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const categories = [
    { label: 'NUTRI BARS', value: 'Nutri Bars', href: '#collection' },
    { label: 'RAGI MIX', value: 'Porridge & Health Mix', href: '#collection' },
    { label: 'CRUNCHY SNACKS', value: 'Crunchy Snacks', href: '#collection' },
  ];

  const handleClick = (value: string, href: string) => {
    onSelectCategory?.(value);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#F7EEDF] relative">
      {/* Top rule */}
      <div className="w-full h-px bg-[rgba(53,16,29,0.18)]" />

      <motion.nav
        aria-label="Product Categories"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center gap-6 sm:gap-14 md:gap-20 py-5"
      >
        {categories.map((cat, idx) => {
          const isSelected = activeCategory === cat.value;
          return (
            <React.Fragment key={cat.value}>
              <button
                type="button"
                onClick={() => handleClick(cat.value, cat.href)}
                className={`relative text-[10px] sm:text-xs uppercase tracking-[0.28em] font-semibold transition-colors duration-200 py-1 group ${
                  isSelected
                    ? 'text-brand-burgundy'
                    : 'text-brand-body/70 hover:text-brand-plum'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`absolute -bottom-0.5 left-0 w-full h-px bg-brand-burgundy transition-transform duration-300 origin-center ${
                    isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
              {idx < categories.length - 1 && (
                <span
                  aria-hidden="true"
                  className="text-[rgba(53,16,29,0.3)] text-xs select-none font-light"
                >
                  /
                </span>
              )}
            </React.Fragment>
          );
        })}
      </motion.nav>

      {/* Bottom rule */}
      <div className="w-full h-px bg-[rgba(53,16,29,0.18)]" />
    </div>
  );
};
