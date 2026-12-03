import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Star,
  ShieldCheck,
  Check,
  Leaf,
  Truck,
  Tag,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const HeroSection: React.FC = () => {
  const { addBundle } = useCart();
  const [filmEnded, setFilmEnded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [bundleAdded, setBundleAdded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const tasterPrice = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);

  // Render only one active video element (desktop OR mobile) to avoid duplicate downloads
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Autoplay hero film once on arrival; gracefully cross-fade to banner image if reduced motion or autoplay blocked
  useEffect(() => {
    if (filmEnded) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFilmEnded(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setFilmEnded(true);
      });
    }
  }, [isDesktop, filmEnded]);

  const handleTryAllFour = () => {
    const ok = addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Box' });
    if (!ok) return;
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
  };

  return (
    /* AIDA STAGE 1 — ATTENTION: HERO FILM FIRST -> SMOOTH DISSOLVE TO SUNLIT NATURE BANNER */
    <section id="brand-film" className="relative w-full pt-9 bg-white text-[#0E2A47]">
      {/* Full-Bleed Panoramic Desktop Banner Container (Flows Seamlessly Behind Floating Capsule Navbar) */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#DCF0FE] via-[#EEF7FF] to-[#FFF9EE] lg:min-h-[680px] xl:min-h-[730px] flex flex-col justify-center">
        {/* Desktop Full-Bleed Visual Backdrop: Preloaded Banner Beneath + Autoplaying Brand Film Above */}
        <div className="hidden lg:block absolute inset-0 w-full h-full">
          {/* Persistent Sunlit Panoramic Nature Banner (revealed seamlessly once film ends) */}
          <Image
            src="/products/studio/hero-banner-nature.webp"
            alt="Nutri Elan wholesome millet and ragi snacks in warm morning sunlight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />

          {/* Opening Brand Film — Plays Once First, Then Dissolves Smoothly Into the Banner */}
          {isDesktop && (
            <div
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-out ${
                filmEnded ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <video
                ref={videoRef}
                src="/nutrielan/brand-film.mp4"
                poster="/products/studio/hero-banner-nature.webp"
                autoPlay
                muted
                playsInline
                disablePictureInPicture
                disableRemotePlayback
                controlsList="nodownload noplaybackrate nopictureinpicture"
                preload="auto"
                onEnded={() => setFilmEnded(true)}
                onError={() => setFilmEnded(true)}
                className="w-full h-full object-cover object-right pointer-events-none"
              />
            </div>
          )}

          {/* Directional Soft Light-Blue Left Contrast Veil (Adapts Smoothly Between Video and Banner) */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
              filmEnded ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background:
                'linear-gradient(96deg, rgba(226,242,254,0.96) 0%, rgba(238,247,255,0.88) 36%, rgba(238,247,255,0.28) 54%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
              filmEnded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'linear-gradient(96deg, rgba(224,242,254,0.92) 0%, rgba(240,248,255,0.78) 29%, rgba(255,255,255,0.22) 44%, transparent 56%)',
            }}
          />
        </div>

        {/* Left-Column Editorial Attention Copy (Strictly Left 40% on Desktop) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-14 lg:pt-28 lg:pb-16">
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

            {/* Primary + Secondary Conversion CTAs */}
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

              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-[#EBF5FE] border border-[#B8DCFA] text-[#0E2A47] hover:text-[#1565C0] text-xs sm:text-sm font-bold shadow-xs transition-all group"
              >
                <span>Shop All Snacks</span>
                <ArrowRight className="w-4 h-4 text-[#1565C0] transition-transform group-hover:translate-x-0.5" />
              </Link>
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

        {/* Mobile Visual Stage: Brand Film Plays First -> Smoothly Dissolves Into Full 2:1 Banner */}
        <div className="lg:hidden relative w-full aspect-[16/9] sm:aspect-[2/1] overflow-hidden border-t border-[#CBE4FC]">
          <Image
            src="/products/studio/hero-banner-nature.webp"
            alt="Nutri Elan wholesome millet and ragi snacks in warm morning sunlight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {!isDesktop && (
            <div
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-out ${
                filmEnded ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <video
                ref={videoRef}
                src="/nutrielan/brand-film.mp4"
                poster="/products/studio/hero-banner-nature.webp"
                autoPlay
                muted
                playsInline
                disablePictureInPicture
                disableRemotePlayback
                controlsList="nodownload noplaybackrate nopictureinpicture"
                preload="auto"
                onEnded={() => setFilmEnded(true)}
                onError={() => setFilmEnded(true)}
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
          )}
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
  );
};
