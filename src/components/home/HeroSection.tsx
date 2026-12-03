import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  X,
  Sparkles,
  Star,
  ShieldCheck,
  Check,
  Film,
  Layers,
  Leaf,
  Truck,
  Tag,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const HeroSection: React.FC = () => {
  const { addBundle } = useCart();
  const [stageMode, setStageMode] = useState<'studio' | 'film'>('studio');
  const [cinemaModalOpen, setCinemaModalOpen] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);

  const tasterPrice = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);

  useEffect(() => {
    if (!cinemaModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCinemaModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cinemaModalOpen]);

  const handleTryAllFour = () => {
    addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Box' });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
  };

  return (
    <>
      {/* AIDA STAGE 1 — ATTENTION: FLAGSHIP LUXURY LIGHT-BLUE EDITORIAL HERO */}
      <section
        id="brand-film"
        className="relative w-full pt-32 sm:pt-36 pb-10 sm:pb-14 bg-gradient-to-br from-[#D8EDFE] via-[#EDF6FF] to-[#FFFFFF] text-[#0E2A47] overflow-hidden"
      >
        {/* Architectural Morning-Sky & Soft Sunlit Warmth Ambient Halos */}
        <div
          className="absolute -top-28 -left-24 w-[560px] h-[560px] rounded-full pointer-events-none opacity-80 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #B6DCFC 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-12 right-0 w-[620px] h-[620px] rounded-full pointer-events-none opacity-70 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #FEF3DB 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 Cols: Calm, Commanding Editorial Copy & Frictionless CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5">
                <span className="w-7 h-[1.5px] bg-[#1565C0]" aria-hidden="true" />
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
                  Small-Batch Bengaluru Atelier
                </p>
              </div>

              <h1 className="editorial-display text-4xl sm:text-5xl lg:text-[3.85rem] text-[#0E2A47] leading-[1.03]">
                Kids crave crunch.
                <br />
                You demand{' '}
                <span className="italic font-normal text-[#1565C0]">real nutrition.</span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#355475] leading-[1.78] max-w-md">
                Whole ancient millets, sprouted ragi, roasted almonds &amp; sun-ripened dates —
                handcrafted by two mothers so every school tiffin box comes home empty.
              </p>

              {/* Refined Dual CTA Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleTryAllFour}
                  className={`btn-shimmer inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_18px_38px_-10px_rgba(21,101,192,0.42)] transition-all active:scale-[0.98] ${
                    bundleAdded
                      ? 'bg-[#2E9E52] text-white'
                      : 'bg-[#1565C0] hover:bg-[#0C458F] text-white'
                  }`}
                >
                  {bundleAdded ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>4-Pack Taster Added!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#DCEEFB]" />
                      <span>Try All 4 Packs · ₹{tasterPrice}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setCinemaModalOpen(true)}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-white hover:bg-[#EBF5FE] border border-[#B8DCFA] text-[#0E2A47] text-xs sm:text-sm font-bold shadow-xs transition-all group"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E3F2FD] text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Film</span>
                </button>
              </div>

              {/* Clean Verified Parent Rating & FSSAI Signal */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#355475]">
                <div className="inline-flex items-center gap-0.5 text-[#E59A2E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-[#0E2A47]">4.9 / 5.0</span>
                <span className="opacity-35">·</span>
                <span>Loved by 170+ Indian families</span>
              </div>
            </motion.div>

            {/* Right 7 Cols: Flagship Double-Bezel Bright Sunlit 4-Pack Studio Showcase + Live Film Toggle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-[2.5rem] p-2.5 sm:p-3 bg-white/90 backdrop-blur-xl border border-white shadow-[0_38px_90px_-24px_rgba(21,101,192,0.24)] ring-1 ring-[#B9DCFA]/70">
                <div className="relative aspect-[16/10] w-full rounded-[2rem] overflow-hidden bg-[#F7F1E5] group">
                  <AnimatePresence mode="wait">
                    {stageMode === 'film' ? (
                      <motion.div
                        key="hero-film"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full h-full bg-[#0E2A47]"
                      >
                        <video
                          src="/nutrielan/brand-film.mp4"
                          poster="/products/studio/nutri-elan-lineup.webp"
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hero-studio"
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src="/products/studio/nutri-elan-lineup.webp"
                          alt="Nutri Elan complete 4-pack collection: Nutri Ragi Mix, Choco Millet Nutri Bar, Millet Nutri Bar, and Ragi Bhel"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Top-Right Compact Mode Switcher (Studio | Live Film) */}
                  <div className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-0.5 p-1 rounded-full bg-white/90 backdrop-blur-md border border-[#CBE4FC] shadow-sm">
                    <button
                      type="button"
                      onClick={() => setStageMode('studio')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                        stageMode === 'studio'
                          ? 'bg-[#1565C0] text-white'
                          : 'text-[#355475] hover:text-[#1565C0]'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageMode('film')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                        stageMode === 'film'
                          ? 'bg-[#1565C0] text-white'
                          : 'text-[#355475] hover:text-[#1565C0]'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>Live Film</span>
                    </button>
                  </div>

                  {/* Subtle Bottom-Left Origin Pill & Bottom-Right Fullscreen Cinema Trigger */}
                  <div className="absolute bottom-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/80 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0E2A47] shadow-xs">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                      <span>All 4 Signature Packs · Zero Maida</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setCinemaModalOpen(true)}
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0E2A47]/80 hover:bg-[#1565C0] backdrop-blur-md text-white text-[11px] font-bold shadow-sm transition-colors ml-auto"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>60s Film</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Grounded Architectural 4-Pillar Proof Strip Along Hero Base */}
          <div className="pt-8 border-t border-[#1565C0]/15 grid grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#CBE4FC] text-[#2E9E52] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <Leaf className="w-4 h-4" />
              </span>
              <div>
                <span className="font-extrabold text-[#0E2A47] block">0% Maida &amp; Palm Oil</span>
                <span className="text-[11px] text-[#4A647E]">100% natural ancient grains</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#CBE4FC] text-[#1565C0] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <span className="font-extrabold text-[#0E2A47] block">FSSAI Certified</span>
                <span className="text-[11px] text-[#4A647E]">Verified Bengaluru kitchen</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#CBE4FC] text-[#1565C0] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <Tag className="w-4 h-4" />
              </span>
              <div>
                <span className="font-extrabold text-[#0E2A47] block">Code DASARA10</span>
                <span className="text-[11px] text-[#4A647E]">10% OFF orders above ₹399</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white border border-[#CBE4FC] text-[#1565C0] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <Truck className="w-4 h-4" />
              </span>
              <div>
                <span className="font-extrabold text-[#0E2A47] block">Free Pan-India Ship</span>
                <span className="text-[11px] text-[#4A647E]">On ₹499+ · 24–48h dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Clean Cinema Modal for Brand Film */}
      <AnimatePresence>
        {cinemaModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCinemaModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Nutri Elan Brand Film"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0E2A47]/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-black ring-1 ring-[#9CCBF7]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setCinemaModalOpen(false)}
                aria-label="Close brand film"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1565C0] text-[#0E2A47] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full">
                <video
                  src="/nutrielan/brand-film.mp4"
                  poster="/products/studio/nutri-elan-lineup.webp"
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
