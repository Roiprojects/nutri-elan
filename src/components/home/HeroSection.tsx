import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);
  const copyY = useTransform(scrollYProgress, [0, 0.78], [0, -28]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % PRODUCTS.length);
    }, 4500);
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
      {/* FULL-BLEED 100vh LUXURY CINEMA HERO WITH PARALLAX & EDITORIAL FRAUNCES DISPLAY */}
      <section
        ref={sectionRef}
        id="brand-film"
        className="relative w-full min-h-[94vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#061836] text-white"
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

        {/* Rich Art-Directed Obsidian-Cobalt Editorial Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(104deg, rgba(5,20,46,0.92) 0%, rgba(10,42,92,0.62) 46%, rgba(5,20,46,0.20) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(5,20,46,0.72) 0%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(5,20,46,0.95) 0%, rgba(5,20,46,0.40) 55%, transparent 100%)',
          }}
        />

        {/* Top Spacer for Announcement + Fixed Header */}
        <div className="h-28 sm:h-32" aria-hidden="true" />

        {/* Center Editorial Copy + Frosted Obsidian-Glass Vitrine Card (Desktop Right) */}
        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-7"
          >
            {/* Delicate Champagne-Gold Hairline Ornament Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-medium uppercase tracking-[0.28em] text-[#FEF4DF]">
                Bengaluru · Small-Batch Millet Atelier
              </p>
            </div>

            <h1 className="editorial-display text-5xl sm:text-7xl lg:text-[5.5rem] text-white leading-[0.98]">
              Healthy beginnings,
              <br />
              <span className="italic font-normal text-[#FEF4DF]">happy growing</span> little ones.
            </h1>

            <p className="text-base sm:text-lg text-[#DCEBFA]/90 leading-[1.75] max-w-xl font-normal">
              Whole ancient millets, sprouted ragi, roasted nuts &amp; sun-ripened dates — handcrafted
              by two mothers with zero maida and zero shortcuts.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#collection"
                className="btn-shimmer inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#061836] hover:bg-[#FEF4DF] text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_22px_50px_rgba(0,0,0,0.38)] transition-all group active:scale-[0.98]"
              >
                <span>Explore the 4 Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() => setCinemaModalOpen(true)}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-[#FEF4DF]/25 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all group"
              >
                <span className="w-7 h-7 rounded-full bg-[#FEF4DF] text-[#061836] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>Watch Brand Film</span>
              </button>
            </div>
          </motion.div>

          {/* Luxury Obsidian-Glass Featured Vitrine Card (Desktop Bottom-Right) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="hidden lg:block w-80 rounded-[1.75rem] glass-luxury-dark p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.45)] space-y-3"
          >
            <Link
              href={`/products/${featuredProduct.slug}`}
              className="flex items-center gap-3.5 group"
            >
              <div className="relative w-[72px] h-[72px] rounded-2xl overflow-hidden flex-shrink-0 ring-1 ring-[#FEF4DF]/25">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredProduct.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={featuredProduct.primaryImage}
                      alt={featuredProduct.name}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D9B46A] block">
                  No. 0{featuredIdx + 1} / 04
                </span>
                <span className="font-serif text-base font-medium text-white group-hover:text-[#FEF4DF] block truncate mt-0.5 transition-colors">
                  {featuredProduct.name}
                </span>
                <span className="text-xs font-mono text-[#DCEBFA] inline-flex items-center gap-1.5 mt-1">
                  <strong className="text-[#FEF4DF]">₹{featuredProduct.mrp}</strong>
                  <span className="opacity-40">·</span>
                  <span>{featuredProduct.netQty}</span>
                  <ArrowRight className="w-3 h-3 text-[#D9B46A] transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Quiet Index Selector Dots */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10 px-1">
              <div className="flex items-center gap-1.5">
                {PRODUCTS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setFeaturedIdx(idx)}
                    aria-label={`Preview ${p.name}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === featuredIdx
                        ? 'w-6 bg-[#D9B46A]'
                        : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/60">
                Atelier Preview
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Quiet Luxury Grounded Bottom Manifesto Bar */}
        <div className="relative z-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono tracking-wide text-[#DCEBFA]/90">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>
                <strong className="text-[#FEF4DF] font-semibold">0%</strong> MAIDA &amp; PALM OIL
              </span>
              <span className="hidden sm:inline text-[#D9B46A]/50">|</span>
              <span>
                <strong className="text-[#FEF4DF] font-semibold">100%</strong> ANCIENT GRAINS &amp;
                NUTS
              </span>
              <span className="hidden sm:inline text-[#D9B46A]/50">|</span>
              <span>
                <strong className="text-[#FEF4DF] font-semibold">FSSAI</strong> CERTIFIED ·
                BENGALURU
              </span>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={toggleAmbientVideo}
                aria-label={ambientPlaying ? 'Pause background video' : 'Play background video'}
                className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/75 hover:text-[#FEF4DF] transition-colors"
              >
                {ambientPlaying ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <a
                href="#collection"
                className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-[#FEF4DF] hover:text-white transition-colors"
              >
                <span>Discover</span>
                <ArrowDown className="w-3 h-3" />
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#041126]/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-black ring-1 ring-[#FEF4DF]/20 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setCinemaModalOpen(false)}
                aria-label="Close brand film"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-[#061836] flex items-center justify-center backdrop-blur-md transition-colors"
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
