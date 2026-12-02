import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ShopByCategorySectionProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ShopByCategorySection: React.FC<ShopByCategorySectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const categories = [
    {
      value: 'Nutri Bars',
      title: 'Nutri Bars',
      subtitle: 'Dates, ancient millets & velvety cocoa for school lunchboxes',
      count: '2 Recipes · From ₹55',
      bgClass: 'bg-gradient-to-br from-[#FEF6E4] to-[#FDF0D1]',
      ringClass: 'border-[#E59A2E]/25',
      images: [
        '/products/official/choco-millet-front.png',
        '/products/official/millet-bar-front.png',
      ],
    },
    {
      value: 'Porridge & Health Mix',
      title: 'Porridge & Ragi Mix',
      subtitle: 'Sprouted ragi, dals & nuts — gentle 5-min meal for 1+ year olds',
      count: '₹55 · 0g Added Sugar',
      bgClass: 'bg-gradient-to-br from-[#E6F6F0] to-[#D1ECE2]',
      ringClass: 'border-[#2E9E52]/25',
      images: ['/products/official/nutri-ragi-mix-front.png'],
    },
    {
      value: 'Crunchy Snacks',
      title: 'Healthy Crunchy Snacks',
      subtitle: 'Khatta Meetha crispy ragi murmura with peanuts & coconut slices',
      count: '₹55 · Zero Maida',
      bgClass: 'bg-gradient-to-br from-[#EAF4FD] to-[#D9ECFB]',
      ringClass: 'border-[#0C458F]/20',
      images: ['/products/official/ragi-bhel-front.png'],
    },
  ];

  const handleChoose = (val: string) => {
    onSelectCategory(val);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Signature nutrielan.com Two-Tone Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
            Explore Our Pantry
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F223D]">
            Shop By <span className="text-[#0C458F]">Category</span>
          </h2>
        </motion.div>

        {/* 3 Elevated Pastel Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const isSelected = activeCategory === cat.value;
            return (
              <motion.button
                key={cat.value}
                type="button"
                onClick={() => handleChoose(cat.value)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`group text-left rounded-[2rem] p-6 sm:p-7 border transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(12,69,143,0.12)] ${cat.bgClass} ${
                  isSelected ? 'ring-2 ring-[#0C458F] border-[#0C458F]' : cat.ringClass
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/90 text-[#0C458F]">
                    {cat.count}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/90 text-[#0C458F] flex items-center justify-center group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Official Transparent Pack Display */}
                <div className="relative h-40 w-full flex items-center justify-center gap-3 mb-5">
                  {cat.images.map((imgSrc, i) => (
                    <div
                      key={imgSrc}
                      className={`relative h-36 ${
                        cat.images.length > 1 ? 'w-24' : 'w-32'
                      } transition-transform duration-500 group-hover:-translate-y-1.5 ${
                        cat.images.length > 1 && i === 0
                          ? '-rotate-6 group-hover:-rotate-3'
                          : cat.images.length > 1 && i === 1
                          ? 'rotate-6 group-hover:rotate-3'
                          : 'group-hover:scale-105'
                      }`}
                    >
                      <Image
                        src={imgSrc}
                        alt={cat.title}
                        fill
                        sizes="140px"
                        className="object-contain drop-shadow-[0_14px_20px_rgba(12,69,143,0.18)]"
                      />
                    </div>
                  ))}
                </div>

                <h3 className="font-sans text-xl font-extrabold text-[#0F223D] group-hover:text-[#0C458F] transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#4A5B72] leading-relaxed">
                  {cat.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
