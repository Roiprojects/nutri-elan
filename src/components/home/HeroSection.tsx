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
  Plus,
  RotateCcw,
} from 'lucide-react';
import { useStorefront } from '../../context/StorefrontContext';
import { useCart } from '../../context/CartContext';

interface FilmProductChapter {
  slug: string;
  startSec: number;
  endSec: number;
  shortLabel: string;
  spotlightNote: string;
  keyBadge: string;
}

const FILM_PRODUCT_CHAPTERS: FilmProductChapter[] = [
  {
    slug: 'choco-millet-nutri-bar',
    startSec: 12,
    endSec: 22,
    shortLabel: 'Choco Millet Bar',
    spotlightNote:
      'Velvety cocoa meets crunchy ancient millets, roasted almonds & sun-ripened dates — sweet cravings solved with zero maida.',
    keyBadge: 'Dates · Almonds · Cocoa',
  },
  {
    slug: 'millet-nutri-bar',
    startSec: 22,
    endSec: 31,
    shortLabel: 'Millet Nutri Bar',
    spotlightNote:
      'Little millet, jowar, rolled oats, pumpkin seeds & iron-rich jaggery crafted into a steady-energy school tiffin bar.',
    keyBadge: '11.38g Protein / 100g',
  },
  {
    slug: 'nutri-ragi-mix',
    startSec: 31,
    endSec: 39,
    shortLabel: 'Nutri Ragi Mix',
    spotlightNote:
      'Traditional sprouted ragi, slow-roasted dals, walnuts, almonds & flax seeds — a nourishing 5-minute health drink & porridge mix.',
    keyBadge: '1+ Yr · 0g Added Sugar',
  },
  {
    slug: 'ragi-bhel',
    startSec: 39,
    endSec: 47,
    shortLabel: 'Ragi Bhel',
    spotlightNote:
      'Crispy popped ragi murmura tossed with roasted peanuts, cashews, real coconut slices & chatpata khatta-meetha spice.',
    keyBadge: '0% Maida · Khatta Meetha',
  },
];

export const HeroSection: React.FC = () => {
  const { products: liveProducts } = useStorefront();
  const { addBundle, addToCart } = useCart();
  const [filmEnded, setFilmEnded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const [filmTime, setFilmTime] = useState(0);
  const [manualSlug, setManualSlug] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const starterFour = liveProducts.filter((p) => p.inStock).slice(0, 4);
  const tasterPrice = starterFour.reduce((sum, p) => sum + p.mrp, 0);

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

  // Determine which product is currently highlighted in the brand film
  const liveChapter = !filmEnded
    ? FILM_PRODUCT_CHAPTERS.find((c) => filmTime >= c.startSec && filmTime < c.endSec) || null
    : null;

  const activeChapter =
    liveChapter ||
    (manualSlug
      ? FILM_PRODUCT_CHAPTERS.find((c) => c.slug === manualSlug) || FILM_PRODUCT_CHAPTERS[0]
      : FILM_PRODUCT_CHAPTERS[0]);

  const activeProduct =
    liveProducts.find((p) => p.slug === activeChapter.slug) || liveProducts[0];

  const handleJumpToChapter = (chapter: FilmProductChapter) => {
    setManualSlug(chapter.slug);
    setFilmEnded(false);
    setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        try {
          video.currentTime = chapter.startSec + 0.3;
          setFilmTime(chapter.startSec + 0.3);
          video.play().catch(() => {});
        } catch {
          // ignore seek error before metadata loads
        }
      }
    }, 40);
  };

  const handleReplayFilm = () => {
    setManualSlug(null);
    setFilmTime(0);
    setFilmEnded(false);
    setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    }, 40);
  };

  const handleTryAllFour = () => {
    const ok = addBundle(starterFour, 1, { label: '4-Pack Family Taster Box' });
    if (!ok) return;
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
  };

  const handleQuickAddSpotlight = (product: (typeof liveProducts)[number]) => {
    if (!addToCart(product, 1)) return;
    setQuickAddedId(product.id);
    setTimeout(() => setQuickAddedId((curr) => (curr === product.id ? null : curr)), 1600);
  };

  const renderSpotlightCard = (compactMobile = false) => (
    <div
      className={`rounded-3xl bg-white/95 backdrop-blur-xl border border-[#B9DCFA] shadow-[0_18px_45px_-18px_rgba(14,42,71,0.22)] ${
        compactMobile ? 'p-4' : 'p-4 sm:p-5'
      }`}
    >
      {/* Top Bar: Live Status + Chapter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EBF4FC]">
        <div className="inline-flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              !filmEnded ? 'bg-[#2E9E52] animate-pulse' : 'bg-[#1565C0]'
            }`}
          />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#1565C0]">
            {liveChapter
              ? 'Now Showing in Film'
              : filmEnded
              ? 'Featured in Our Collection'
              : 'Inside the Brand Film'}
          </span>
        </div>

        {filmEnded && (
          <button
            type="button"
            onClick={handleReplayFilm}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1565C0] hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Replay Film</span>
          </button>
        )}
      </div>

      {/* Clickable 4-Product Chapter Selector */}
      <div className="flex flex-wrap gap-1.5 pt-3">
        {FILM_PRODUCT_CHAPTERS.map((chap) => {
          const isCurrent = activeChapter?.slug === chap.slug;
          return (
            <button
              key={chap.slug}
              type="button"
              onClick={() => handleJumpToChapter(chap)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                isCurrent
                  ? 'bg-[#1565C0] text-white shadow-xs'
                  : 'bg-[#F2F8FE] text-[#2B4C6F] hover:bg-[#DCEEFB] hover:text-[#1565C0]'
              }`}
            >
              {chap.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Synced Product Description & Actions */}
      <motion.div
        key={activeProduct.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="mt-3.5 space-y-3"
      >
        <div className="flex items-start gap-3">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#F4FAFF] border border-[#DCEEFB] flex-shrink-0">
            <Image
              src={activeProduct.primaryImage}
              alt={activeProduct.name}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-sans text-sm sm:text-base font-extrabold text-[#0E2A47] leading-tight truncate">
                {activeProduct.name}
              </h2>
              <span className="font-mono text-sm font-extrabold text-[#1565C0] flex-shrink-0">
                ₹{activeProduct.mrp}
              </span>
            </div>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E6F6F0] text-[#176440] text-[10px] font-bold">
              {activeProduct.netQty} · {activeChapter.keyBadge}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-[#2B4C6F] leading-relaxed">
          {activeChapter.spotlightNote}
        </p>

        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => handleQuickAddSpotlight(activeProduct)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-full text-xs font-bold transition-all active:scale-[0.98] ${
              quickAddedId === activeProduct.id
                ? 'bg-[#2E9E52] text-white'
                : 'bg-[#1565C0] hover:bg-[#0C458F] text-white'
            }`}
          >
            {quickAddedId === activeProduct.id ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add · ₹{activeProduct.mrp}</span>
              </>
            )}
          </button>
          <Link
            href={`/products/${activeProduct.slug}`}
            className="inline-flex items-center justify-center gap-1 py-2.5 px-3.5 rounded-full bg-[#F2F8FE] hover:bg-[#DCEEFB] text-[#1565C0] text-xs font-bold transition-colors"
          >
            <span>Ingredients</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </motion.div>
    </div>
  );

  return (
    /* AIDA STAGE 1 — ATTENTION: HERO FILM WITH SYNCED PRODUCT DETAILS -> SUNLIT NATURE BANNER */
    <section id="brand-film" className="relative w-full pt-9 bg-white text-[#0E2A47]">
      {/* Full-Bleed Panoramic Desktop Banner Container (Flows Seamlessly Behind Floating Capsule Navbar) */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#DCF0FE] via-[#EEF7FF] to-[#FFF9EE] lg:min-h-[710px] xl:min-h-[760px] flex flex-col justify-center">
        {/* Desktop Full-Bleed Visual Backdrop: Preloaded Banner Beneath + Autoplaying Brand Film Above */}
        <div className="hidden lg:block absolute inset-0 w-full h-full">
          {/* Persistent Sunlit Panoramic Nature Banner (revealed seamlessly once film ends) */}
          <Image
            src="/products/studio/hero-banner-nature.webp"
            alt="Nutri Elan Foods millet snacks and sprouted ragi mix in warm morning sunlight"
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
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime;
                  setFilmTime(t);
                }}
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
                'linear-gradient(96deg, rgba(226,242,254,0.96) 0%, rgba(238,247,255,0.90) 37%, rgba(238,247,255,0.28) 55%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
              filmEnded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'linear-gradient(96deg, rgba(224,242,254,0.92) 0%, rgba(240,248,255,0.80) 30%, rgba(255,255,255,0.22) 45%, transparent 58%)',
            }}
          />
        </div>

        {/* Left-Column Editorial Attention Copy + Synced Product Spotlight Card (Left 42% on Desktop) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-6 sm:pb-10 lg:pt-28 lg:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg lg:max-w-[490px] space-y-4 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#B9DCFA] shadow-2xs text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#1565C0]">
              <span className="w-2 h-2 rounded-full bg-[#2E9E52]" aria-hidden="true" />
              <span>Small-Batch Bengaluru · 0% Maida</span>
            </div>

            <h1 className="editorial-display text-3xl sm:text-5xl lg:text-[3.35rem] text-[#0E2A47] leading-[1.06]">
              Kids crave crunch.
              <br />
              You demand{' '}
              <span className="italic font-normal text-[#1565C0]">real nutrition.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#244261] leading-[1.7] font-medium max-w-md">
              Wholesome millet snacks &amp; sprouted ragi health mixes crafted by two Bengaluru
              mothers with roasted almonds, whole grains &amp; natural sweeteners.
            </p>

            {/* Primary + Secondary Conversion CTAs (Full-width friendly on mobile) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={handleTryAllFour}
                className={`btn-shimmer inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_16px_36px_-10px_rgba(21,101,192,0.45)] transition-all active:scale-[0.98] ${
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/95 hover:bg-[#EBF5FE] border border-[#B8DCFA] text-[#0E2A47] hover:text-[#1565C0] text-xs sm:text-sm font-bold shadow-xs transition-all group"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4 text-[#1565C0] transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Desktop Synced Live Product Spotlight Right Beside the Playing Brand Film */}
            <div className="hidden lg:block pt-1">{renderSpotlightCard(false)}</div>

            {/* Quiet Verified Parent Rating Strip */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-white/90 text-xs text-[#244261]">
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

        {/* Mobile Visual Stage: Brand Film + Paired Synced Live Product Details */}
        <div className="lg:hidden px-4 pb-6 space-y-3">
          <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-3xl overflow-hidden border border-[#B9DCFA] shadow-[0_18px_40px_-20px_rgba(14,42,71,0.28)] bg-[#D8ECFD]">
            <Image
              src="/products/studio/hero-banner-nature.webp"
              alt="Nutri Elan Foods millet snacks and sprouted ragi mix in warm morning sunlight"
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
                  onTimeUpdate={(e) => {
                    setFilmTime(e.currentTarget.currentTime);
                  }}
                  onEnded={() => setFilmEnded(true)}
                  onError={() => setFilmEnded(true)}
                  className="w-full h-full object-cover object-center pointer-events-none"
                />
              </div>
            )}
          </div>

          {/* Synced Mobile Product Description Card Right Beside / Below the Brand Film */}
          {renderSpotlightCard(true)}
        </div>
      </div>

      {/* Crisp Light-Blue-Trimmed 4-Pillar Trust Bar Right Beneath the Full-Bleed Banner */}
      <div className="w-full bg-[#F4FAFF] border-y border-[#DCEEFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-xs">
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
              <span className="font-extrabold text-[#0E2A47] block">Shiprocket Pan-India</span>
              <span className="text-[11px] text-[#4A647E]">Dispatched in 3–4 days</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
