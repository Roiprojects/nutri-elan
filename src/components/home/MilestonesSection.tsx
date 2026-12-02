import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Pause,
  Plus,
  Minus,
  Film,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

interface MilestoneConfig {
  id: string;
  num: string;
  stage: string;
  shortLabel: string;
  age: string;
  title: string;
  subtitle: string;
  desc: string;
  productSlug: string;
  accentBadge: string;
}

const MILESTONE_ITEMS: MilestoneConfig[] = [
  {
    id: 'stage-sprout',
    num: '01',
    stage: 'Stage 01 · Little Sprout',
    shortLabel: 'Little Sprout',
    age: '1+ Years',
    title: 'Nutri Ragi Mix',
    subtitle: 'First Foods & Gentle Beginnings',
    desc: 'Sprouted finger millet blended with staple grains, slow-roasted dals, almonds, walnuts & flax seeds into a comforting 5-minute calcium-rich porridge with 0g added sugar.',
    productSlug: 'nutri-ragi-mix',
    accentBadge: 'bg-[#E6F6F0] text-[#176440] border-[#A3D1C2]/60',
  },
  {
    id: 'stage-explorer',
    num: '02',
    stage: 'Stage 02 · Tiny Explorer',
    shortLabel: 'Tiny Explorer',
    age: 'School Days',
    title: 'Millet Nutri Bar',
    subtitle: 'Discovering Wholesome Tastes',
    desc: 'Little millet, jowar crisp, sun-dried dates, wild honey, and iron-rich jaggery round — crafted into a clean lunchbox bar built for curious, active kids.',
    productSlug: 'millet-nutri-bar',
    accentBadge: 'bg-[#FEF4DF] text-[#9A6310] border-[#F7D081]/70',
  },
  {
    id: 'stage-champion',
    num: '03',
    stage: 'Stage 03 · Little Champion',
    shortLabel: 'Little Champion',
    age: 'Growing Strong',
    title: 'Choco Millet Nutri Bar',
    subtitle: 'Growing with Confidence',
    desc: 'Rich cocoa extract and pure cocoa powder balanced with ancient millets, crisp rolled oats, almonds, and pumpkin seeds — all the joy of chocolate, zero refined sugar.',
    productSlug: 'choco-millet-nutri-bar',
    accentBadge: 'bg-[#E3F1FC] text-[#0C458F] border-[#0C458F]/20',
  },
  {
    id: 'stage-steps',
    num: '04',
    stage: 'Stage 04 · Strong Steps',
    shortLabel: 'Strong Steps',
    age: 'Family Table',
    title: 'Ragi Bhel',
    subtitle: 'Happy Milestones in Every Bite',
    desc: 'Crispy popped ragi murmura tossed with roasted peanuts, fried gram, curry leaves, toasted coconut slices, and tangy chaat masala with zero maida.',
    productSlug: 'ragi-bhel',
    accentBadge: 'bg-[#F2F8FD] text-[#0C458F] border-[#0C458F]/15',
  },
];

export const MilestonesSection: React.FC = () => {
  const { addToCart, updateQuantity, items } = useCart();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeItem = MILESTONE_ITEMS[activeIdx] || MILESTONE_ITEMS[0];
  const product = PRODUCTS.find((p) => p.slug === activeItem.productSlug) || PRODUCTS[0];
  const serving = product.nutritionPerServing || product.nutrition;
  const inBagQty = items.find((i) => i.product.id === product.id)?.quantity || 0;

  useEffect(() => {
    const video = videoRef.current;
    const container = sectionRef.current;
    if (!video || !container || !product.videoUrl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [product.videoUrl, userPaused]);

  const selectStage = (idx: number) => {
    setUserPaused(false);
    setActiveIdx((idx + MILESTONE_ITEMS.length) % MILESTONE_ITEMS.length);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="milestones"
      className="py-16 sm:py-24 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Focused Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
            Every Edition in Motion
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F223D] leading-[1.08]">
            Growing{' '}
            <span className="text-[#0C458F] font-serif italic font-semibold">Milestones</span> in
            Every Bite
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A5B72] leading-relaxed">
            Switch between all 4 childhood milestones to watch each recipe&apos;s dedicated studio
            film and per-serving nourishment.
          </p>
        </motion.div>

        {/* Interactive Segmented 4-Stage Growth Timeline Bar */}
        <div
          role="tablist"
          aria-label="Childhood nutrition milestones"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 p-2 rounded-[1.75rem] bg-[#F2F8FD] border border-[#0C458F]/15 shadow-xs"
        >
          {MILESTONE_ITEMS.map((m, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectStage(idx)}
                className={`relative text-left px-4 py-3.5 rounded-2xl transition-colors focus:outline-none ${
                  isSelected ? 'text-white' : 'text-[#0F223D] hover:bg-white/70'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="milestoneActiveTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-[#0C458F] shadow-[0_12px_28px_-8px_rgba(12,69,143,0.55)]"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isSelected ? 'text-[#FEF4DF]' : 'text-[#0C458F]'
                    }`}
                  >
                    Stage {m.num}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      isSelected ? 'text-[#C5E1F8]' : 'text-[#4A5B72]'
                    }`}
                  >
                    {m.age}
                  </span>
                </div>
                <span className="relative z-10 font-sans text-sm sm:text-base font-extrabold block leading-tight">
                  {m.shortLabel}
                </span>
                <span
                  className={`relative z-10 text-[11px] block truncate mt-0.5 ${
                    isSelected ? 'text-[#DCEBFA]' : 'text-[#4A5B72]'
                  }`}
                >
                  {m.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Cinema Stage — Smoothly Crossfades Across All 4 Product Videos */}
        <div className="rounded-[2.5rem] bg-white border border-[#0C458F]/15 shadow-[0_30px_80px_-30px_rgba(12,69,143,0.18)] p-5 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left 7 Cols: Widescreen Autoplaying Studio Product Video */}
              <div className="lg:col-span-7">
                <div className="relative rounded-[1.85rem] overflow-hidden bg-[#0A2652] ring-1 ring-[#0C458F]/20 shadow-[0_24px_60px_-20px_rgba(10,38,82,0.4)]">
                  <div className="relative aspect-video w-full overflow-hidden">
                    {product.videoUrl ? (
                      <video
                        ref={videoRef}
                        key={product.videoUrl}
                        src={product.videoUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        onClick={togglePlay}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        className="w-full h-full object-cover cursor-pointer"
                      />
                    ) : (
                      <Image
                        src={product.primaryImage}
                        alt={product.name}
                        fill
                        className="object-contain p-8"
                      />
                    )}

                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none" />

                    {/* Top Left Stage Pill */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A2652]/80 backdrop-blur-md border border-white/20 text-[10px] font-mono uppercase tracking-[0.18em] text-white">
                      <Film className="w-3 h-3 text-[#A3D1C2]" />
                      <span>{activeItem.shortLabel} · Studio Reel</span>
                    </div>

                    {/* Top Right Prev / Next Stage Switcher */}
                    <div className="absolute top-4 right-4 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectStage(activeIdx - 1)}
                        aria-label="Previous milestone"
                        className="w-9 h-9 rounded-full bg-white/90 hover:bg-[#0C458F] text-[#0C458F] hover:text-white flex items-center justify-center shadow-md transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectStage(activeIdx + 1)}
                        aria-label="Next milestone"
                        className="w-9 h-9 rounded-full bg-white/90 hover:bg-[#0C458F] text-[#0C458F] hover:text-white flex items-center justify-center shadow-md transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Bottom Left Official Cutout Card */}
                    <Link
                      href={`/products/${product.slug}`}
                      className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#0C458F]/15 shadow-lg hover:scale-[1.03] transition-transform"
                    >
                      <div className="relative w-8 h-10 flex-shrink-0">
                        <Image
                          src={product.primaryImage}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="object-contain"
                        />
                      </div>
                      <div className="text-left">
                        <span className="font-sans text-xs font-extrabold text-[#0F223D] block leading-tight">
                          {product.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-[#0C458F] block">
                          {product.netQty} · ₹{product.mrp}
                        </span>
                      </div>
                    </Link>

                    {/* Play/Pause Toggle */}
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? `Pause ${product.name} film` : `Play ${product.name} film`}
                      className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0C458F] text-[#0C458F] hover:text-white backdrop-blur-md flex items-center justify-center shadow-lg transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Calm Editorial Narrative, Macros & Inline Stepper */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0C458F]/10">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                    {activeItem.stage}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-[10px] font-bold border ${activeItem.accentBadge}`}
                  >
                    {activeItem.age}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-[1.08]">
                    {activeItem.title}
                  </h3>
                  <p className="font-serif italic text-lg sm:text-xl text-[#0C458F] mt-1">
                    {activeItem.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-[#4A5B72] leading-[1.75]">
                  {activeItem.desc}
                </p>

                {/* Verified Per-Serving Macro Tiles */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-[#F4F9FE] border border-[#0C458F]/15 px-3.5 py-2.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#4A5B72] block">
                      Energy ({serving.servingSize})
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#0F223D] mt-0.5 block">
                      {serving.energyKcal} kcal
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/60 px-3.5 py-2.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#176440] block">
                      Protein
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#176440] mt-0.5 block">
                      {serving.proteinG}g
                    </span>
                  </div>
                  <div className="rounded-2xl bg-[#FEF4DF] border border-[#F7D081]/60 px-3.5 py-2.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#9A6310] block">
                      Fibre
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#9A6310] mt-0.5 block">
                      {serving.dietaryFibreG}g
                    </span>
                  </div>
                </div>

                {/* Price + Morphing Inline Stepper + Inspect Link */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <div className="pr-3.5 border-r border-[#0C458F]/15">
                    <span className="font-mono text-3xl font-extrabold text-[#0C458F] leading-none block">
                      ₹{product.mrp}
                    </span>
                    <span className="text-[10px] font-mono text-[#6D7D92]">{product.netQty}</span>
                  </div>

                  {inBagQty > 0 ? (
                    <div className="inline-flex items-center rounded-full bg-[#0C458F] text-white p-1 shadow-md">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, inBagQty - 1)}
                        aria-label={`Remove one ${product.name}`}
                        className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                      <span className="w-9 text-center font-mono text-xs font-extrabold">
                        {inBagQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, inBagQty + 1)}
                        aria-label={`Add another ${product.name}`}
                        className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Add to Bag</span>
                    </button>
                  )}

                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269] transition-colors group"
                  >
                    <span>Inspect Pack</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
