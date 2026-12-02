import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Sparkles,
  Plus,
  Check,
  Film,
  Layers,
  Leaf,
  Award,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

const MARQUEE_ITEMS = [
  { icon: ShieldCheck, text: '0% Maida & Palm Oil' },
  { icon: Leaf, text: 'Ancient Millets & Sprouted Ragi' },
  { icon: Sparkles, text: 'Sweetened with Dates, Honey & Jaggery' },
  { icon: Award, text: 'FSSAI Certified Bengaluru Kitchen' },
  { icon: Truck, text: 'Free Shipping Across India Above ₹499' },
  { icon: ShieldCheck, text: 'Founded by Two Mothers · 100% Honest Labels' },
];

export const HeroSection: React.FC = () => {
  const { addToCart } = useCart();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [stageHovered, setStageHovered] = useState<boolean>(false);
  const [showClip, setShowClip] = useState<boolean>(false);
  const [heroAdded, setHeroAdded] = useState<boolean>(false);

  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0];
  const activeServing = activeProduct.nutritionPerServing || activeProduct.nutrition;

  // Gentle auto-spotlight cycling when user isn't hovering or watching video clip
  useEffect(() => {
    if (stageHovered || showClip) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [stageHovered, showClip]);

  const scrollToFilm = () => {
    const el = document.getElementById('brand-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroAdd = () => {
    addToCart(activeProduct, 1);
    setHeroAdded(true);
    setTimeout(() => setHeroAdded(false), 1500);
  };

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-16 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        {/* Sunlit Morning Editorial Hero Canvas matching nutrielan.com's bright warm palette, elevated 20x */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#FFF9EC] via-[#FFFFFF] to-[#E9F4FD] border border-[#0C458F]/15 shadow-[0_36px_96px_rgba(12,69,143,0.12)] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Warm Sunlit Morning Glow Orbs */}
          <div
            className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none opacity-80 blur-3xl animate-drift-slow"
            style={{ background: 'radial-gradient(circle, #FDE8B8 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 right-1/4 w-[440px] h-[440px] rounded-full pointer-events-none opacity-70 blur-3xl animate-drift-reverse"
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#0C458F]/15 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                  Yum for life, little one!
                </span>
              </div>

              {/* Iconic Two-Tone Display Headline */}
              <h1 className="font-sans text-[2.45rem] sm:text-5xl xl:text-[3.85rem] font-extrabold tracking-[-0.03em] text-[#0F223D] leading-[1.05]">
                Healthy beginnings,
                <br />
                <span className="text-[#0C458F] font-serif italic font-semibold">
                  happy growing
                </span>{' '}
                <span className="text-[#0C458F]">little ones.</span>
              </h1>

              {/* Warm Honest Subcopy */}
              <p className="text-base sm:text-[17px] text-[#4A5B72] leading-[1.7] max-w-lg">
                Pure ancient grains, roasted nuts, and sun-ripened dates blended with two
                mothers&apos; care — ensuring every spoonful and snackbox bite is safe, nourishing,
                and naturally delicious.
              </p>

              {/* Primary Royal Cobalt CTA + Build Box + Brand Film CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#collection"
                  className="btn-shimmer inline-flex items-center gap-2.5 px-7 sm:px-8 py-4 rounded-full bg-[#0C458F] text-white text-sm font-bold shadow-[0_16px_36px_rgba(12,69,143,0.32)] hover:bg-[#083269] transition-all duration-300 group active:scale-[0.98]"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href="#tiffin-builder"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#FEF4DF] text-[#0F223D] border border-[#E59A2E]/40 text-sm font-bold hover:bg-[#FDE7BA] transition-all duration-300 shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-[#E59A2E]" />
                  <span>Build Tiffin Box</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToFilm}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-full bg-white text-[#0C458F] border border-[#0C458F]/20 text-sm font-bold hover:border-[#0C458F] hover:bg-[#EEF6FC] transition-all duration-300 shadow-xs group"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E1F4ED] text-[#2E9E52] flex items-center justify-center group-hover:bg-[#2E9E52] group-hover:text-white transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <span>Brand Film</span>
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

            {/* Right Column: Interactive Sunlit Studio 4-Pack & Live Film Pedestal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setStageHovered(true)}
              onMouseLeave={() => setStageHovered(false)}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#F4F9FE] to-[#FEF4DF] p-5 sm:p-7 shadow-[0_28px_70px_rgba(12,69,143,0.14)] border border-[#0C458F]/15 overflow-hidden">
                {/* Soft Top Spotlight */}
                <div
                  className="absolute -top-10 left-1/2 -translate-x-1/2 w-[380px] h-[260px] rounded-full pointer-events-none opacity-80 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at top, rgba(254, 232, 184, 0.85) 0%, rgba(255, 255, 255, 0) 70%)',
                  }}
                />

                {/* Top Stage Indicator & Live Packs / Film Mode Switcher */}
                <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-semibold text-[#0C458F]/80 mb-4 px-1">
                  <div className="inline-flex items-center gap-1.5 bg-white/90 p-1 rounded-full border border-[#0C458F]/15 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setShowClip(false)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                        !showClip
                          ? 'bg-[#0C458F] text-white shadow-xs'
                          : 'text-[#0C458F] hover:bg-[#EEF6FC]'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>4 Packs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowClip(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                        showClip
                          ? 'bg-[#2E9E52] text-white shadow-xs'
                          : 'text-[#0C458F] hover:bg-[#EEF6FC]'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>Live Film</span>
                    </button>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[#2E9E52] bg-[#E6F6F0] px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Kids Approved</span>
                  </span>
                </div>

                {/* Stage Visual Area: Either Interactive 4-Pack Pedestal OR Live HD Studio Video of Active Pack */}
                <div className="relative z-10 min-h-[240px] sm:min-h-[300px] flex flex-col justify-end">
                  <AnimatePresence mode="wait">
                    {showClip && activeProduct.videoUrl ? (
                      <motion.div
                        key={`clip-${activeProduct.id}`}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full h-[240px] sm:h-[295px] rounded-[1.5rem] overflow-hidden bg-[#0A2652] ring-1 ring-[#0C458F]/20 shadow-lg mb-2"
                      >
                        <video
                          src={activeProduct.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className={`w-full h-full object-cover ${activeProduct.videoFocusClass || 'object-center'}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2652]/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {PRODUCTS.map((p, i) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => setActiveIndex(i)}
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                  i === activeIndex
                                    ? 'bg-white text-[#0C458F] shadow-sm'
                                    : 'bg-black/45 text-white/90 hover:bg-black/65 backdrop-blur-sm'
                                }`}
                              >
                                0{i + 1}
                              </button>
                            ))}
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#FEF4DF] bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full">
                            Studio Reel
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="packs-stage"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="relative grid grid-cols-4 gap-2 sm:gap-3 items-end min-h-[240px] sm:min-h-[300px] px-1 pt-4 pb-5"
                      >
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
                                y: isFocused ? -14 : 0,
                                scale: isFocused ? 1.12 : 0.93,
                                opacity: isFocused ? 1 : 0.78,
                              }}
                              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                              className={`relative flex flex-col items-center justify-end h-[205px] sm:h-[270px] focus:outline-none ${
                                isFocused ? 'z-20' : 'z-10 hover:opacity-100'
                              }`}
                            >
                              {isFocused && (
                                <motion.div
                                  layoutId="heroPackHalo"
                                  className="absolute inset-x-0 bottom-4 top-6 rounded-3xl bg-gradient-to-b from-[#E3F1FC]/70 to-[#FEF4DF]/70 blur-xl pointer-events-none"
                                />
                              )}

                              <div
                                className={`absolute bottom-0 w-4/5 h-4 rounded-full blur-md transition-opacity duration-300 ${
                                  isFocused
                                    ? 'bg-[#0C458F]/30 opacity-100'
                                    : 'bg-[#0C458F]/15 opacity-55'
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Crisp White Spotlight Bar with Live Per-Serving Macros & Instant Add-to-Bag */}
                <div className="relative z-20 mt-2 rounded-2xl bg-white/95 backdrop-blur-md px-4 sm:px-5 py-4 border border-[#0C458F]/15 shadow-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProduct.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#0C458F]">
                            <span>No. 0{activeIndex + 1}</span>
                            <span>·</span>
                            <span>{activeProduct.category}</span>
                            <span>·</span>
                            <span>{activeProduct.netQty}</span>
                          </div>
                          <h2 className="font-sans text-lg sm:text-xl font-extrabold text-[#0F223D] mt-0.5 truncate">
                            {activeProduct.name}
                          </h2>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="font-sans text-xl font-extrabold text-[#0C458F] mr-1">
                            ₹{activeProduct.mrp}
                          </span>
                          <button
                            type="button"
                            onClick={handleHeroAdd}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all active:scale-95 ${
                              heroAdded
                                ? 'bg-[#2E9E52] text-white'
                                : 'bg-[#0C458F] text-white hover:bg-[#083269]'
                            }`}
                          >
                            {heroAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add</span>
                              </>
                            )}
                          </button>
                          <Link
                            href={`/products/${activeProduct.slug}`}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#EEF6FC] text-[#0C458F] text-xs font-bold hover:bg-[#0C458F] hover:text-white transition-colors"
                          >
                            <span>View</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>

                      {/* Live Per-Serving Macro Telemetry Chips */}
                      <div className="pt-2.5 border-t border-[#0C458F]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#F2F8FD] text-[#0C458F] font-bold">
                            {activeServing.energyKcal} kcal
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#E6F6F0] text-[#176440] font-bold">
                            {activeServing.proteinG}g Protein
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#FEF4DF] text-[#9A6310] font-bold">
                            {activeServing.dietaryFibreG}g Fibre
                          </span>
                        </div>
                        <span className="text-[10px] text-[#4A5B72]">
                          Per {activeServing.servingSize}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Seamless Clean-Label Infinite Marquee Ticker */}
        <div className="relative rounded-full bg-[#0C458F] text-white py-3 overflow-hidden shadow-[0_14px_34px_rgba(12,69,143,0.22)]">
          <div className="animate-marquee flex items-center gap-8 px-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.text}-${idx}`}
                  className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-[#FEF4DF] flex-shrink-0" />
                  <span>{item.text}</span>
                  <span className="text-white/35 ml-5">✦</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
