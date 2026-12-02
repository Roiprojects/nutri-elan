import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0];

  const scrollToFilm = () => {
    const el = document.getElementById('brand-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Sunlit Morning Editorial Hero Canvas matching nutrielan.com's bright warm palette, elevated 20x */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#FFF9EC] via-[#FFFFFF] to-[#E9F4FD] border border-[#0C458F]/15 shadow-[0_32px_90px_rgba(12,69,143,0.10)] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Warm Sunlit Morning Glow Orbs */}
          <div
            className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full pointer-events-none opacity-80 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FDE8B8 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full pointer-events-none opacity-70 blur-3xl"
            style={{ background: 'radial-gradient(circle, #CDE6FA 0%, transparent 70%)' }}
          />
          <div
            className="absolute top-12 right-0 w-[340px] h-[340px] rounded-full pointer-events-none opacity-55 blur-3xl"
            style={{ background: 'radial-gradient(circle, #BFE5D8 0%, transparent 70%)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center relative z-10">
            {/* Left Column: Bright Parent-First Copy & Royal Cobalt CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              {/* Eyebrow Tag echoing nutrielan.com */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#0C458F]/15 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                  Yum for life, little one!
                </span>
              </div>

              {/* Iconic Two-Tone Display Headline */}
              <h1 className="font-sans text-[2.4rem] sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-[-0.03em] text-[#0F223D] leading-[1.06]">
                Healthy beginnings,
                <br />
                <span className="text-[#0C458F] font-serif italic font-semibold">
                  happy growing
                </span>{' '}
                <span className="text-[#0C458F]">little ones.</span>
              </h1>

              {/* Warm Honest Subcopy */}
              <p className="text-base sm:text-[17px] text-[#4A5B72] leading-[1.7] max-w-lg">
                Pure grains, roasted nuts, and sun-ripened dates blended with care — ensuring every
                little spoonful and snackbox bite is safe, nourishing, and naturally delicious.
              </p>

              {/* Primary Royal Cobalt CTA + Brand Film CTA */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0C458F] text-white text-sm font-bold shadow-[0_14px_34px_rgba(12,69,143,0.30)] hover:bg-[#083269] transition-all duration-300 group active:scale-[0.98]"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <button
                  type="button"
                  onClick={scrollToFilm}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white text-[#0C458F] border border-[#0C458F]/20 text-sm font-bold hover:border-[#0C458F] hover:bg-[#EEF6FC] transition-all duration-300 shadow-xs group"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E1F4ED] text-[#2E9E52] flex items-center justify-center group-hover:bg-[#2E9E52] group-hover:text-white transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Brand Film</span>
                </button>
              </div>

              {/* Clean Verified Trust Metrics */}
              <div className="pt-6 border-t border-[#0C458F]/15 grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <span className="font-sans text-2xl font-extrabold text-[#0C458F] block">
                    0%
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Maida &amp; Palm Oil
                  </span>
                </div>
                <div className="border-l border-[#0C458F]/15 pl-4">
                  <span className="font-sans text-2xl font-extrabold text-[#2E9E52] block">
                    100%
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Natural Grains
                  </span>
                </div>
                <div className="border-l border-[#0C458F]/15 pl-4">
                  <span className="font-sans text-2xl font-extrabold text-[#0F223D] block">
                    FSSAI
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Certified Pure
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Luminous Sunlit Studio 4-Pack Pedestal (Official products/ PNGs) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[2rem] bg-gradient-to-b from-[#FFFFFF] via-[#F4F9FE] to-[#FEF4DF] p-5 sm:p-7 shadow-[0_24px_65px_rgba(12,69,143,0.12)] border border-[#0C458F]/15 overflow-hidden">
                {/* Soft Top Spotlight */}
                <div
                  className="absolute -top-10 left-1/2 -translate-x-1/2 w-[380px] h-[260px] rounded-full pointer-events-none opacity-80 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at top, rgba(254, 232, 184, 0.85) 0%, rgba(255, 255, 255, 0) 70%)',
                  }}
                />

                {/* Top Stage Indicator */}
                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono font-semibold text-[#0C458F]/80 mb-4 px-1">
                  <span className="uppercase tracking-[0.18em]">Complete Lineup · 04</span>
                  <span className="inline-flex items-center gap-1.5 text-[#2E9E52]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Kids Approved</span>
                  </span>
                </div>

                {/* 4 Official Product Cutouts Standing on Sunlit Plinth */}
                <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-3 items-end min-h-[230px] sm:min-h-[295px] px-1 pt-3 pb-5">
                  {/* Soft horizon line */}
                  <div
                    className="absolute inset-x-4 bottom-4 h-px bg-gradient-to-r from-transparent via-[#0C458F]/20 to-transparent"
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
                          y: isFocused ? -12 : 0,
                          scale: isFocused ? 1.1 : 0.94,
                          opacity: isFocused ? 1 : 0.78,
                        }}
                        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                        className={`relative flex flex-col items-center justify-end h-[200px] sm:h-[265px] focus:outline-none ${
                          isFocused ? 'z-20' : 'z-10 hover:opacity-100'
                        }`}
                      >
                        <div
                          className={`absolute bottom-0 w-4/5 h-4 rounded-full blur-md transition-opacity duration-300 ${
                            isFocused ? 'bg-[#0C458F]/25 opacity-100' : 'bg-[#0C458F]/15 opacity-60'
                          }`}
                        />

                        <div className="relative w-full h-full">
                          <Image
                            src={prod.primaryImage}
                            alt={prod.name}
                            fill
                            priority
                            sizes="(max-width: 768px) 25vw, 180px"
                            className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(12,69,143,0.18)]"
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Crisp White Spotlight Bar */}
                <div className="relative z-20 mt-2 rounded-2xl bg-white/95 backdrop-blur-md px-4 sm:px-5 py-4 border border-[#0C458F]/15 shadow-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProduct.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.22 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#0C458F]">
                          <span>No. 0{activeIndex + 1}</span>
                          <span>·</span>
                          <span>{activeProduct.category}</span>
                          <span>·</span>
                          <span>{activeProduct.netQty}</span>
                        </div>
                        <h2 className="font-sans text-lg sm:text-xl font-bold text-[#0F223D] mt-0.5 truncate">
                          {activeProduct.name}
                        </h2>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3.5 flex-shrink-0">
                        <span className="font-sans text-xl font-extrabold text-[#0C458F]">
                          ₹{activeProduct.mrp}
                        </span>
                        <Link
                          href={`/products/${activeProduct.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0C458F] text-white text-xs font-bold hover:bg-[#083269] transition-colors"
                        >
                          <span>View Pack</span>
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
      </div>
    </section>
  );
};
