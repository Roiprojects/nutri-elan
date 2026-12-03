import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Pause, X, ArrowDown } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const [ambientPlaying, setAmbientPlaying] = useState(true);
  const [cinemaModalOpen, setCinemaModalOpen] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const copyY = useTransform(scrollYProgress, [0, 0.75], [0, -28]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % PRODUCTS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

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

  const featuredProduct = PRODUCTS[featuredIdx] || PRODUCTS[0];

  return (
    <>
      {/* FULL-BLEED 100vh EDGE-TO-EDGE CINEMA HERO WITH SCROLL PARALLAX */}
      <section
        ref={sectionRef}
        id="brand-film"
        className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#071D42] text-white"
      >
        {/* Full-Bleed HD Brand Film Backdrop with Silky Scroll Parallax */}
        <motion.div
          style={{ y: videoY, scale: videoScale }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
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
        </motion.div>

        {/* Art-Directed Royal Cobalt & Deep Navy Editorial Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(7,29,66,0.92) 0%, rgba(10,48,104,0.64) 44%, rgba(7,29,66,0.18) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(7,29,66,0.92) 0%, rgba(7,29,66,0.35) 55%, transparent 100%)',
          }}
        />

        {/* Top Spacer for Fixed Header */}
        <div className="h-24" aria-hidden="true" />

        {/* Center Editorial Copy + Whisper-Light Studio Preview Pill (Desktop Right) */}
        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-7"
          >
            <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#FEF4DF]">
              Nutri Elan · Handcrafted in Bengaluru
            </p>

            <h1 className="font-sans text-5xl sm:text-6xl lg:text-[5.25rem] font-extrabold tracking-[-0.035em] text-white leading-[1.01]">
              Healthy beginnings,
              <br />
              <span className="font-serif italic font-semibold text-[#FEF4DF]">
                happy growing
              </span>{' '}
              little ones.
            </h1>

            <p className="text-base sm:text-xl text-[#DCEBFA] leading-relaxed max-w-xl font-normal">
              Whole ancient millets, sprouted ragi, roasted nuts &amp; sun-ripened dates — zero
              maida, zero shortcuts.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#collection"
                className="btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#0C458F] hover:bg-[#FEF4DF] text-sm font-extrabold shadow-[0_18px_40px_rgba(0,0,0,0.3)] transition-all group active:scale-[0.98]"
              >
                <span>Shop the 4 Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() => setCinemaModalOpen(true)}
                className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-sm font-bold transition-all group"
              >
                <span className="w-7 h-7 rounded-full bg-white text-[#0C458F] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>Watch Brand Film</span>
              </button>
            </div>
          </motion.div>

          {/* Subtle Floating Studio Product Glimpse Card (Desktop Bottom-Right) */}
          <motion.a
            href="#collection"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="hidden lg:flex items-center gap-4 p-3 pr-5 rounded-3xl bg-[#071D42]/65 hover:bg-[#071D42]/80 backdrop-blur-xl border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.38)] transition-all group max-w-xs"
          >
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 ring-1 ring-white/25">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredProduct.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={featuredProduct.primaryImage}
                    alt={featuredProduct.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A3D1C2] block">
                0{featuredIdx + 1} / 04 · Featured
              </span>
              <span className="font-sans text-sm font-extrabold text-white block truncate mt-0.5">
                {featuredProduct.name}
              </span>
              <span className="text-xs font-mono text-[#FEF4DF] font-bold inline-flex items-center gap-1 mt-0.5">
                ₹{featuredProduct.mrp} · {featuredProduct.netQty}
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </motion.a>
        </motion.div>

        {/* Minimal Grounded Bottom Bar */}
        <div className="relative z-10 border-t border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#DCEBFA]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium">
              <span>
                <strong className="text-white font-bold">0%</strong> Maida &amp; Palm Oil
              </span>
              <span className="hidden sm:inline text-white/30">·</span>
              <span>
                <strong className="text-white font-bold">100%</strong> Natural Grains &amp; Nuts
              </span>
              <span className="hidden sm:inline text-white/30">·</span>
              <span>
                <strong className="text-white font-bold">FSSAI</strong> Certified · Free Shipping
                ₹499+
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleAmbientVideo}
                aria-label={ambientPlaying ? 'Pause background video' : 'Play background video'}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-white/80 hover:text-white transition-colors"
              >
                {ambientPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <a
                href="#collection"
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#FEF4DF] hover:text-white transition-colors"
              >
                <span>Scroll</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#041126]/90 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-black ring-1 ring-white/20 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setCinemaModalOpen(false)}
                aria-label="Close brand film"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-[#0C458F] flex items-center justify-center backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full">
                <video
                  src="/nutrielan/brand-film.mp4"
                  poster="/nutrielan/poster.webp"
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
