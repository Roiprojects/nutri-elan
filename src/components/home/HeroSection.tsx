import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0];

  const scrollToFilm = () => {
    const el = document.getElementById('brand-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left: Haute-Editorial Typography & Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Refined Brass Hairline Eyebrow */}
            <div className="flex items-center gap-3.5">
              <span className="w-8 h-px bg-[#C69B56]" aria-hidden="true" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-[0.28em] text-forest-800">
                Bengaluru Atelier · Small-Batch Millets
              </span>
            </div>

            {/* Monumental Optical Serif Display */}
            <h1 className="font-serif text-[2.9rem] sm:text-6xl xl:text-[4.65rem] font-normal tracking-[-0.03em] text-forest-950 leading-[0.98]">
              Ancient grains,
              <br />
              <span className="italic text-[#B56537]">thoughtfully</span> crafted
              <br />
              for little rituals.
            </h1>

            {/* Calm Editorial Lead Copy */}
            <p className="text-base sm:text-[17px] text-[#4C4641] leading-[1.75] max-w-lg font-normal">
              Sprouted ragi, little millet, roasted almonds, and sun-ripened dates — shaped with
              traditional Indian wisdom and modern food safety into everyday snacks parents trust
              without hesitation.
            </p>

            {/* Luxury Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#collection"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest-950 text-oat-50 text-xs uppercase tracking-[0.18em] font-semibold shadow-[0_16px_38px_rgba(11,29,21,0.24)] hover:bg-[#B56537] transition-all duration-300 group active:scale-[0.98]"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={scrollToFilm}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white/80 backdrop-blur-md text-forest-950 border border-forest-900/15 text-xs uppercase tracking-[0.16em] font-semibold hover:border-[#C69B56] hover:bg-white transition-all duration-300 group"
              >
                <span className="w-6 h-6 rounded-full bg-forest-950 text-oat-50 flex items-center justify-center group-hover:bg-[#B56537] transition-colors">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>Brand Film · 01:00</span>
              </button>
            </div>

            {/* Quiet Editorial Ledger */}
            <div className="pt-7 border-t border-forest-900/15 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-medium text-forest-950 block">
                  0%
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#6A625B] mt-1 block">
                  Maida &amp; Palm Oil
                </span>
              </div>
              <div className="border-l border-forest-900/10 pl-5">
                <span className="font-serif text-2xl sm:text-3xl font-medium text-forest-950 block">
                  100%
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#6A625B] mt-1 block">
                  Declared Labels
                </span>
              </div>
              <div className="border-l border-forest-900/10 pl-5">
                <span className="font-serif text-2xl sm:text-3xl font-medium text-forest-950 block">
                  04
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#6A625B] mt-1 block">
                  Signature Packs
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Museum-Lit Velvet Pedestal Showcase (Official products/ PNGs) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2.25rem] bg-[#0C1F17] bg-forest-mesh p-6 sm:p-9 shadow-[0_38px_100px_rgba(11,29,21,0.34)] overflow-hidden ring-1 ring-[#C69B56]/30">
              {/* Fine Brass Inner Architectural Frame */}
              <div
                className="absolute inset-3.5 rounded-[1.65rem] border border-[#C69B56]/20 pointer-events-none"
                aria-hidden="true"
              />

              {/* Warm Gallery Overhead Spotlight */}
              <div
                className="absolute -top-12 left-1/2 -translate-x-1/2 w-[480px] h-[340px] pointer-events-none opacity-45 blur-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse at top, rgba(226, 191, 128, 0.55) 0%, rgba(12, 31, 23, 0) 72%)',
                }}
              />

              {/* Top Plaque */}
              <div className="relative z-10 flex items-center justify-between px-2 text-[10px] font-mono uppercase tracking-[0.26em] text-[#E6CE9F]/80 mb-5">
                <span>Collection · Edition 01–04</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C69B56]" />
                  <span>FSSAI Certified</span>
                </span>
              </div>

              {/* 4 Authentic Packs Standing on Pedestal */}
              <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-4 items-end min-h-[245px] sm:min-h-[325px] px-1 pt-4 pb-5">
                {/* Subtle Pedestal Horizon Line */}
                <div
                  className="absolute inset-x-4 bottom-4 h-px bg-gradient-to-r from-transparent via-[#C69B56]/40 to-transparent"
                  aria-hidden="true"
                />

                {PRODUCTS.map((prod, idx) => {
                  const isFocused = idx === activeIndex;
                  return (
                    <motion.button
                      key={prod.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Spotlight ${prod.name}`}
                      animate={{
                        y: isFocused ? -14 : 0,
                        scale: isFocused ? 1.12 : 0.93,
                        opacity: isFocused ? 1 : 0.68,
                      }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                      className={`relative flex flex-col items-center justify-end h-[215px] sm:h-[290px] focus:outline-none ${
                        isFocused ? 'z-20' : 'z-10 hover:opacity-95'
                      }`}
                    >
                      {/* Focused Gold Floor Reflection */}
                      <div
                        className={`absolute bottom-0 w-4/5 h-5 rounded-full blur-lg transition-opacity duration-500 ${
                          isFocused ? 'bg-[#D4A75A]/55 opacity-100' : 'bg-black/50 opacity-60'
                        }`}
                      />

                      <div className="relative w-full h-full">
                        <Image
                          src={prod.primaryImage}
                          alt={prod.name}
                          fill
                          priority
                          sizes="(max-width: 768px) 25vw, 180px"
                          className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]"
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Quiet Luxury Dark-Gold Plinth Info Bar */}
              <div className="relative z-20 mt-2 rounded-2xl bg-[#132A20]/90 backdrop-blur-xl px-5 py-4 border border-[#C69B56]/25">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#D8B472]">
                        <span>No. 0{activeIndex + 1}</span>
                        <span>·</span>
                        <span>{activeProduct.category}</span>
                        <span>·</span>
                        <span>{activeProduct.netQty}</span>
                      </div>
                      <h2 className="font-serif text-xl sm:text-2xl font-medium text-oat-50 mt-1 truncate">
                        {activeProduct.name}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0">
                      <span className="font-serif text-2xl font-medium text-[#E6CE9F]">
                        ₹{activeProduct.mrp}
                      </span>
                      <Link
                        href={`/products/${activeProduct.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-oat-100 text-forest-950 text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#D8B472] transition-colors"
                      >
                        <span>Discover</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
