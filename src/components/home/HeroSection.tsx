import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck, Sparkles, Leaf } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Default highlight: Nutri Ragi Mix or Choco
  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0];

  const scrollToFilm = () => {
    const el = document.getElementById('brand-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent overflow-hidden">
      {/* Warm sunlight radial glow */}
      <div
        className="absolute top-0 right-0 w-[680px] h-[680px] rounded-full pointer-events-none opacity-45 blur-3xl -translate-y-1/3 translate-x-1/4"
        style={{ background: 'radial-gradient(circle, #F3E0B5 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-30 blur-3xl translate-y-1/3 -translate-x-1/4"
        style={{ background: 'radial-gradient(circle, #D6E7DC 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 border border-forest-900/15 text-forest-800 text-xs font-semibold tracking-wide">
              <Leaf className="w-3.5 h-3.5 text-elan-green" />
              <span>Parent-First Millet Nutrition · Handcrafted in Bengaluru</span>
            </div>

            {/* Monumental Editorial Display Heading */}
            <h1 className="font-serif text-[2.75rem] sm:text-6xl xl:text-[4.25rem] font-semibold tracking-[-0.025em] text-forest-900 leading-[1.04]">
              Honest grains.
              <br />
              <span className="italic font-normal text-terracotta-500">
                Happy growing
              </span>{' '}
              tummies.
            </h1>

            {/* Brand Subcopy */}
            <p className="text-base sm:text-lg text-[#4B4540] leading-relaxed max-w-xl">
              Pure sprouted ragi, ancient millets, roasted nuts, and sun-ripened dates — crafted
              with traditional Indian wisdom and modern food safety for everyday lunchboxes and
              little milestones.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#collection"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-forest-900 text-oat-100 text-sm font-semibold shadow-[0_12px_30px_rgba(20,51,38,0.22)] hover:bg-terracotta-500 transition-all duration-300 group active:scale-[0.98]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={scrollToFilm}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white text-forest-900 border border-forest-900/15 text-sm font-semibold hover:border-forest-900 hover:bg-oat-200/70 transition-all duration-300 group"
              >
                <span className="w-6 h-6 rounded-full bg-terracotta-500/15 text-terracotta-600 flex items-center justify-center group-hover:bg-terracotta-500 group-hover:text-white transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Watch Brand Film</span>
              </button>
            </div>

            {/* Quiet Verified Metrics */}
            <div className="pt-6 border-t border-forest-900/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-forest-900 block">
                  100%
                </span>
                <span className="text-[11px] sm:text-xs text-[#635B55]">
                  Whole Ancient Grains
                </span>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-forest-900 block">
                  0%
                </span>
                <span className="text-[11px] sm:text-xs text-[#635B55]">
                  Maida or Palm Oil
                </span>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-forest-900 flex items-center gap-1">
                  4.9
                  <Sparkles className="w-4 h-4 text-harvest-400" />
                </span>
                <span className="text-[11px] sm:text-xs text-[#635B55]">
                  Parent-Trusted Recipes
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Sculpted Pantry Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2.25rem] bg-forest-900 bg-forest-mesh p-6 sm:p-8 lg:p-9 shadow-[0_32px_80px_rgba(17,43,32,0.28)] overflow-hidden border border-forest-800">
              {/* Warm architectural radial glow behind packs */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(232,197,123,0.22) 0%, rgba(20,51,38,0) 65%)',
                }}
              />

              {/* Top Stage Bar */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-oat-200/75 mb-6">
                <span className="uppercase tracking-[0.2em]">Signature Lineup · 04</span>
                <span className="inline-flex items-center gap-1.5 text-harvest-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>FSSAI Certified</span>
                </span>
              </div>

              {/* 4 Interactive Product Cutouts on Stage */}
              <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-3 items-end min-h-[220px] sm:min-h-[290px] pb-4 pt-2">
                {PRODUCTS.map((prod, idx) => {
                  const isFocused = idx === activeIndex;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Spotlight ${prod.name}`}
                      className={`relative flex flex-col items-center justify-end h-[195px] sm:h-[260px] transition-all duration-500 ease-out focus:outline-none ${
                        isFocused
                          ? 'scale-110 -translate-y-3 z-20 opacity-100'
                          : 'scale-95 opacity-80 hover:opacity-100 hover:-translate-y-1 z-10'
                      }`}
                    >
                      {/* Subtle halo under focused pack */}
                      <div
                        className={`absolute bottom-1 w-4/5 h-4 rounded-full blur-md transition-opacity duration-300 ${
                          isFocused ? 'bg-harvest-400/45 opacity-100' : 'bg-black/40 opacity-60'
                        }`}
                      />
                      <div className="relative w-full h-full">
                        <Image
                          src={prod.primaryImage}
                          alt={prod.name}
                          fill
                          priority
                          sizes="(max-width: 768px) 25vw, 180px"
                          className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Floating Spotlight Card */}
              <div className="relative z-20 mt-4 rounded-2xl bg-oat-50/95 backdrop-blur-md p-4 sm:p-5 border border-white/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-terracotta-600 font-semibold">
                    <span>{activeProduct.category}</span>
                    <span>·</span>
                    <span>{activeProduct.netQty}</span>
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-forest-900 mt-0.5 truncate">
                    {activeProduct.name}
                  </h2>
                  <p className="text-xs text-[#635B55] line-clamp-1 mt-0.5">
                    {activeProduct.highlights[0]} · {activeProduct.highlights[1]}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 flex-shrink-0">
                  <span className="font-serif text-xl font-bold text-forest-900">
                    ₹{activeProduct.mrp}
                  </span>
                  <Link
                    href={`/products/${activeProduct.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900 text-oat-100 text-xs font-semibold hover:bg-terracotta-500 transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
