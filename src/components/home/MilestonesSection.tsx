import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Pause, Plus, Check, Film } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';

interface MilestoneConfig {
  id: string;
  stage: string;
  shortLabel: string;
  age: string;
  title: string;
  subtitle: string;
  desc: string;
  productSlug: string;
  pillTint: string;
  darkBg?: boolean;
}

const MILESTONE_ITEMS: MilestoneConfig[] = [
  {
    id: 'stage-sprout',
    stage: 'Stage 01 · Little Sprout',
    shortLabel: 'Little Sprout',
    age: '1+ Years',
    title: 'Nutri Ragi Mix',
    subtitle: 'First Foods & Gentle Beginnings',
    desc: 'Sprouted finger millet blended with staple grains, slow-roasted dals, almonds, walnuts & flax seeds into a comforting 5-minute calcium-rich porridge with 0g added sugar.',
    productSlug: 'nutri-ragi-mix',
    pillTint: 'bg-[#E3F4EE] text-[#1A5D46] border-[#A3D1C2]/60',
  },
  {
    id: 'stage-explorer',
    stage: 'Stage 02 · Tiny Explorer',
    shortLabel: 'Tiny Explorer',
    age: 'School Days',
    title: 'Millet Nutri Bar',
    subtitle: 'Discovering Wholesome Tastes',
    desc: 'Little millet, jowar crisp, sun-dried dates, wild honey, and iron-rich jaggery round — crafted into a clean lunchbox bar built for curious, active kids.',
    productSlug: 'millet-nutri-bar',
    pillTint: 'bg-[#FEF4DF] text-[#946214] border-[#F7D081]/70',
    darkBg: true,
  },
  {
    id: 'stage-champion',
    stage: 'Stage 03 · Little Champion',
    shortLabel: 'Little Champion',
    age: 'Growing Strong',
    title: 'Choco Millet Nutri Bar',
    subtitle: 'Growing with Confidence',
    desc: 'Rich cocoa extract and pure cocoa powder balanced with ancient millets, crisp rolled oats, almonds, and pumpkin seeds — all the joy of chocolate, zero refined sugar.',
    productSlug: 'choco-millet-nutri-bar',
    pillTint: 'bg-[#E8F3FC] text-[#0C458F] border-[#0C458F]/20',
    darkBg: true,
  },
  {
    id: 'stage-steps',
    stage: 'Stage 04 · Strong Steps',
    shortLabel: 'Strong Steps',
    age: 'Family Table',
    title: 'Ragi Bhel',
    subtitle: 'Happy Milestones in Every Bite',
    desc: 'Crispy popped ragi murmura tossed with roasted peanuts, fried gram, curry leaves, toasted coconut slices, and tangy chaat masala with zero maida.',
    productSlug: 'ragi-bhel',
    pillTint: 'bg-[#F3F8FD] text-[#0C458F] border-[#0C458F]/15',
  },
];

interface ProductVideoReelProps {
  product: Product;
  stageLabel: string;
  darkBg?: boolean;
}

const ProductVideoReel: React.FC<ProductVideoReelProps> = ({ product, stageLabel, darkBg }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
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
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [product.videoUrl, userPaused]);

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
    <div
      ref={containerRef}
      className={`relative rounded-[2rem] overflow-hidden shadow-[0_24px_65px_rgba(12,69,143,0.16)] ring-1 ring-[#0C458F]/20 ${
        darkBg ? 'bg-[#1D1118]' : 'bg-[#F2ECE1]'
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        {product.videoUrl ? (
          <video
            ref={videoRef}
            src={product.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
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

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

        {/* Studio Reel Badge */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A2652]/80 backdrop-blur-md border border-white/20 text-[10px] font-mono uppercase tracking-[0.18em] text-white">
          <Film className="w-3 h-3 text-[#A3D1C2]" />
          <span>{stageLabel}</span>
        </div>

        {/* Floating Official Product Cutout Pill */}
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
            <span className="font-sans text-xs font-bold text-[#0F223D] block leading-tight">
              {product.name}
            </span>
            <span className="text-[10px] font-mono font-semibold text-[#0C458F] block">
              {product.netQty} · ₹{product.mrp}
            </span>
          </div>
        </Link>

        {/* Play/Pause Button */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${product.name} video` : `Play ${product.name} video`}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0C458F] text-[#0C458F] hover:text-white backdrop-blur-md flex items-center justify-center shadow-lg transition-colors"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>
      </div>
    </div>
  );
};

export const MilestonesSection: React.FC = () => {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (product: Product) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1800);
  };

  return (
    <section className="py-20 sm:py-28 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Quick 4-Milestone Jump Strip echoing nutrielan.com */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
            Every Edition in Motion
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F223D] leading-[1.08]">
            Growing <span className="text-[#0C458F]">Milestones</span> in Every Bite
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A5B72] leading-relaxed">
            Watch the ingredients and craft inside each recipe — matched to every stage from a
            toddler&apos;s first porridge spoonful to after-school crunch.
          </p>
        </motion.div>

        {/* 4 Milestone Jump Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-16">
          {MILESTONE_ITEMS.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-transform hover:-translate-y-0.5 ${m.pillTint}`}
            >
              <span>{m.shortLabel}</span>
              <span className="opacity-65 font-mono text-[10px]">· {m.age}</span>
            </a>
          ))}
        </div>

        {/* 4 Alternating Widescreen Product Video Rows */}
        <div className="space-y-16 sm:space-y-24">
          {MILESTONE_ITEMS.map((item, idx) => {
            const product = PRODUCTS.find((p) => p.slug === item.productSlug) || PRODUCTS[0];
            const serving = product.nutritionPerServing || product.nutrition;
            const isVideoRight = idx % 2 === 1;
            const isAdded = addedId === product.id;

            return (
              <motion.div
                key={item.productSlug}
                id={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center scroll-mt-28"
              >
                {/* Video Column */}
                <div className={`lg:col-span-7 ${isVideoRight ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ProductVideoReel
                    product={product}
                    stageLabel={`${item.shortLabel} · Studio Reel`}
                    darkBg={item.darkBg}
                  />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isVideoRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0C458F]/15">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                      {item.stage}
                    </span>
                    <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold border ${item.pillTint}`}>
                      {item.age}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-[1.08]">
                      {item.title}
                    </h3>
                    <p className="font-serif italic text-lg sm:text-xl text-[#0C458F] mt-1">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#4A5B72] leading-[1.75]">
                    {item.desc}
                  </p>

                  {/* Per-Serving Verified Macros */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl bg-[#F4F9FE] border border-[#0C458F]/15 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#4A5B72] block">
                        Energy ({serving.servingSize})
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F223D] mt-0.5 block">
                        {serving.energyKcal} kcal
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#F4F9FE] border border-[#0C458F]/15 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#4A5B72] block">
                        Protein
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F223D] mt-0.5 block">
                        {serving.proteinG}g
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#F4F9FE] border border-[#0C458F]/15 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#4A5B72] block">
                        Fibre
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F223D] mt-0.5 block">
                        {serving.dietaryFibreG}g
                      </span>
                    </div>
                  </div>

                  {/* Price + Royal Cobalt CTA */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <div className="pr-3.5 border-r border-[#0C458F]/15">
                      <span className="font-sans text-3xl font-extrabold text-[#0C458F] leading-none block">
                        ₹{product.mrp}
                      </span>
                      <span className="text-[10px] font-mono text-[#6D7D92]">
                        {product.netQty}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 ${
                        isAdded
                          ? 'bg-[#2E9E52] text-white'
                          : 'bg-[#0C458F] text-white hover:bg-[#083269]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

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
            );
          })}
        </div>
      </div>
    </section>
  );
};
