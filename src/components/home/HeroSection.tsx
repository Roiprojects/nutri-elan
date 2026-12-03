import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Pause, X, Sparkles, Star, ShieldCheck, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const HeroSection: React.FC = () => {
  const { addBundle } = useCart();
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const [ambientPlaying, setAmbientPlaying] = useState(true);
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

  const toggleAmbientVideo = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setAmbientPlaying(true);
    } else {
      v.pause();
      setAmbientPlaying(false);
    }
  };

  const handleTryAllFour = () => {
    addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Box' });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
  };

  return (
    <>
      {/* AIDA STAGE 1 — ATTENTION: AIRY LIGHT-BLUE SPLIT HERO (ZERO OVERLAPS, INSTANT HOOK) */}
      <section
        id="brand-film"
        className="relative w-full pt-32 sm:pt-36 pb-16 sm:pb-24 bg-gradient-to-br from-[#D8ECFD] via-[#EAF5FE] to-[#F5FAFF] text-[#0E2A47] overflow-hidden"
      >
        {/* Soft Sunlit Cloud Glows */}
        <div
          className="absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full pointer-events-none opacity-75 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #B6DCFC 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none opacity-65 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 6 Cols: Attention-Grabbing Parent Hook & Frictionless CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#9CCBF7] shadow-xs text-[11px] font-mono font-semibold text-[#1565C0]">
                <span className="inline-flex items-center gap-0.5 text-[#E59A2E]">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-[#0E2A47] font-bold">4.9</span>
                </span>
                <span className="opacity-35">|</span>
                <span>0% Maida · 100% Natural · FSSAI Certified</span>
              </div>

              <h1 className="editorial-display text-4xl sm:text-6xl lg:text-[4.15rem] text-[#0E2A47] leading-[1.03]">
                Kids crave crunch.
                <br />
                You demand{' '}
                <span className="italic font-normal text-[#1565C0]">real nutrition.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#2B4C6F] leading-[1.75] max-w-xl">
                Finally, school-tiffin snacks made from whole ancient millets, sprouted ragi,
                roasted almonds &amp; sun-ripened dates — handcrafted by two Bengaluru mothers with
                zero shortcuts.
              </p>

              {/* Primary Action + Secondary Browse */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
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

                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/90 hover:bg-white border border-[#9CCBF7] text-[#1565C0] text-xs sm:text-sm font-bold shadow-xs transition-all group"
                >
                  <span>Explore the 4 Snacks</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Clean Trust Proof Hairline Row */}
              <div className="pt-4 border-t border-[#1565C0]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#2B4C6F]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                  <span>Zero Maida &amp; Palm Oil</span>
                </span>
                <span>·</span>
                <span>Code <strong className="font-mono text-[#1565C0]">DASARA10</strong> (10% OFF ₹399+)</span>
                <span>·</span>
                <span>Free Shipping ₹499+</span>
              </div>
            </motion.div>

            {/* Right 6 Cols: Framed Brand Film Cinema Stage on Soft Sky Pedestal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="rounded-[2.25rem] p-2.5 bg-white/85 backdrop-blur-md border border-[#9CCBF7]/75 shadow-[0_32px_80px_-24px_rgba(21,101,192,0.26)]">
                <div className="relative aspect-[16/11] w-full rounded-[1.75rem] overflow-hidden bg-[#1565C0]">
                  <video
                    ref={bgVideoRef}
                    src="/nutrielan/brand-film.mp4"
                    poster="/products/studio/nutri-elan-lineup.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  <div
                    className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(14,42,71,0.78) 0%, transparent 100%)',
                    }}
                  />

                  {/* Clean Bottom Controls Inside Frame */}
                  <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setCinemaModalOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-[#DCEEFB] text-[#0E2A47] text-xs font-bold shadow-md transition-colors"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#1565C0] text-white flex items-center justify-center">
                        <Play className="w-3 h-3 fill-current ml-0.5" />
                      </span>
                      <span>Watch 60s Brand Film</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleAmbientVideo}
                      aria-label={ambientPlaying ? 'Pause preview video' : 'Play preview video'}
                      className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1565C0] flex items-center justify-center shadow-sm transition-colors"
                    >
                      {ambientPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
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
