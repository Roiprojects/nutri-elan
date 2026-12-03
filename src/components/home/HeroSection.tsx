import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Pause, X, ArrowDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const [ambientPlaying, setAmbientPlaying] = useState(true);
  const [cinemaModalOpen, setCinemaModalOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.08]);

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

  return (
    <>
      {/* FULL-BLEED CINEMA HERO — ZERO OVERLAPPING WIDGETS, CLEAN LEFT/RIGHT COMPOSITION */}
      <section
        ref={sectionRef}
        id="brand-film"
        className="relative w-full min-h-[680px] h-[100svh] max-h-[920px] flex flex-col justify-between overflow-hidden bg-[#061836] text-white"
      >
        {/* Full-Bleed HD Brand Film Backdrop with Gentle Scroll Parallax */}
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
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Clean Directional Editorial Gradient: Deep Navy on Left for Crisp Typography, Open & Clear on Right for Packs */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,20,46,0.94) 0%, rgba(7,29,66,0.82) 38%, rgba(7,29,66,0.22) 66%, rgba(5,20,46,0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-36 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(5,20,46,0.72) 0%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(5,20,46,0.92) 0%, rgba(5,20,46,0.32) 55%, transparent 100%)',
          }}
        />

        {/* Top Spacer for Announcement + Fixed Header */}
        <div className="h-28 sm:h-32 flex-shrink-0" aria-hidden="true" />

        {/* Left-Aligned Unobstructed Editorial Copy (Strictly Left 42% so Right Products Breathe Freely) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg lg:max-w-[530px] space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#FEF4DF]">
                Nutri Elan · Handcrafted in Bengaluru
              </p>
            </div>

            <h1 className="editorial-display text-4xl sm:text-6xl lg:text-[4.25rem] text-white leading-[1.03]">
              Healthy beginnings,
              <br />
              <span className="italic font-normal text-[#FEF4DF]">happy growing</span>
              <br />
              little ones.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#DCEBFA]/90 leading-[1.75] max-w-md font-normal">
              Whole ancient millets, sprouted ragi, roasted nuts &amp; sun-ripened dates — zero
              maida, zero shortcuts.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#collection"
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#061836] hover:bg-[#FEF4DF] text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_18px_40px_rgba(0,0,0,0.34)] transition-all group active:scale-[0.98]"
              >
                <span>Shop the 4 Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() => setCinemaModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[#FEF4DF]/25 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all group"
              >
                <span className="w-7 h-7 rounded-full bg-[#FEF4DF] text-[#061836] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Watch Brand Film</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Quiet Grounded Bottom Strip (Extra Right Padding so Floating WhatsApp Never Collides) */}
        <div className="relative z-10 border-t border-white/10 flex-shrink-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pr-20 lg:pr-24 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono tracking-wide text-[#DCEBFA]/90">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span>
                <strong className="text-[#FEF4DF] font-semibold">0%</strong> MAIDA &amp; PALM OIL
              </span>
              <span className="hidden sm:inline text-[#D9B46A]/45">|</span>
              <span>
                <strong className="text-[#FEF4DF] font-semibold">100%</strong> ANCIENT GRAINS &amp;
                NUTS
              </span>
              <span className="hidden md:inline text-[#D9B46A]/45">|</span>
              <span className="hidden md:inline">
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
                className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#FEF4DF] hover:text-white transition-colors"
              >
                <span>Scroll</span>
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
