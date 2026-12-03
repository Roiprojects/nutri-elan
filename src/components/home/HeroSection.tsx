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
  Sun,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const HeroSection: React.FC = () => {
  const { addBundle } = useCart();
  const [stageMode, setStageMode] = useState<'banner' | 'studio' | 'film'>('banner');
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
      {/* AIDA STAGE 1 — ATTENTION: FULL-BLEED SUNLIT NATURE HERO BANNER */}
      <section id="brand-film" className="relative w-full pt-24 sm:pt-28 bg-white text-[#0E2A47]">
        {/* Full-Bleed Panoramic Desktop Banner Container */}
        <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#DCF0FE] via-[#EEF7FF] to-[#FFF9EE] lg:min-h-[650px] xl:min-h-[700px] flex flex-col justify-center">
          {/* Desktop Full-Bleed Visual Backdrop (Banner | Studio | Live Film) */}
          <div className="hidden lg:block absolute inset-0 w-full h-full">
            <AnimatePresence mode="wait">
              {stageMode === 'film' ? (
                <motion.div
                  key="hero-film"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative w-full h-full bg-[#0E2A47]"
                >
                  <video
                    src="/nutrielan/brand-film.mp4"
                    poster="/products/studio/hero-banner-nature.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover object-right"
                  />
                </motion.div>
              ) : stageMode === 'studio' ? (
                <motion.div
                  key="hero-studio"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/products/studio/nutri-elan-lineup.webp"
                    alt="Nutri Elan complete 4-pack studio lineup"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-right"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="hero-banner"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/products/studio/hero-banner-nature.webp"
                    alt="Nutri Elan wholesome millet and ragi snacks in warm morning sunlight"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-right"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Directional Soft Light-Blue Left Contrast Veil (Strictly Left 42% so Right Packs Shine Untouched!) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  stageMode === 'film'
                    ? 'linear-gradient(96deg, rgba(226,242,254,0.96) 0%, rgba(238,247,255,0.88) 36%, rgba(238,247,255,0.28) 54%, transparent 72%)'
                    : 'linear-gradient(96deg, rgba(224,242,254,0.92) 0%, rgba(240,248,255,0.78) 29%, rgba(255,255,255,0.22) 44%, transparent 56%)',
              }}
            />
          </div>

          {/* Left-Column Editorial Attention Copy (Strictly Left 40% on Desktop) */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg lg:max-w-[475px] space-y-5 sm:space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#B9DCFA] shadow-2xs text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0]">
                <span className="w-2 h-2 rounded-full bg-[#2E9E52]" aria-hidden="true" />
                <span>Small-Batch Bengaluru · 0% Maida</span>
              </div>

              <h1 className="editorial-display text-4xl sm:text-5xl lg:text-[3.75rem] text-[#0E2A47] leading-[1.03]">
                Kids crave crunch.
                <br />
                You demand{' '}
                <span className="italic font-normal text-[#1565C0]">real nutrition.</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[16.5px] text-[#244261] leading-[1.75] font-medium max-w-md">
                Whole ancient millets, sprouted ragi, roasted almonds &amp; sun-ripened dates —
                handcrafted by two mothers so every school tiffin box comes home empty.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleTryAllFour}
                  className={`btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_16px_36px_-10px_rgba(21,101,192,0.45)] transition-all active:scale-[0.98] ${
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
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-white/95 hover:bg-[#EBF5FE] border border-[#B8DCFA] text-[#0E2A47] text-xs sm:text-sm font-bold shadow-xs transition-all group"
                >
                  <span className="w-6 h-6 rounded-full bg-[#E3F2FD] text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Film</span>
                </button>
              </div>

              {/* Quiet Verified Parent Rating Strip */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white/90 text-xs text-[#244261]">
                <div className="inline-flex items-center gap-0.5 text-[#E59A2E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-extrabold text-[#0E2A47]">4.9 / 5.0</span>
                <span className="opacity-35">·</span>
                <span className="font-medium">Loved by 170+ Indian families</span>
              </div>
            </motion.div>
          </div>

          {/* Mobile Uncropped 2:1 Full Banner Image */}
          <div className="lg:hidden relative w-full aspect-[2/1] overflow-hidden border-t border-[#CBE4FC]">
            <Image
              src="/products/studio/hero-banner-nature.webp"
              alt="Nutri Elan wholesome millet and ragi snacks in warm morning sunlight"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Discreet Desktop Bottom-Left View Switcher (Nature Banner | Studio | Live Film) */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/90 backdrop-blur-md border border-[#CBE4FC] shadow-sm absolute bottom-5 left-8 z-20">
            <button
              type="button"
              onClick={() => setStageMode('banner')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                stageMode === 'banner'
                  ? 'bg-[#1565C0] text-white'
                  : 'text-[#355475] hover:text-[#1565C0]'
              }`}
            >
              <Sun className="w-3 h-3" />
              <span>Nature Banner</span>
            </button>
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
        </div>

        {/* Crisp Light-Blue-Trimmed 4-Pillar Trust Bar Right Beneath the Full-Bleed Banner */}
        <div className="w-full bg-[#F4FAFF] border-y border-[#DCEEFB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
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
                  poster="/products/studio/hero-banner-nature.webp"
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
