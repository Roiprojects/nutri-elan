import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Pause, Plus, Check, Film } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';

interface MilestoneConfig {
  stage: string;
  age: string;
  title: string;
  subtitle: string;
  desc: string;
  productSlug: string;
  darkBg?: boolean;
}

const MILESTONE_ITEMS: MilestoneConfig[] = [
  {
    stage: 'Stage I · Little Sprout',
    age: '1+ Years',
    title: 'Nutri Ragi Mix',
    subtitle: 'First foods & gentle mornings',
    desc: 'Sprouted finger millet blended with staple grains, slow-roasted dals, almonds, walnuts & flax seeds into a comforting 5-minute calcium-rich porridge with 0g added sugar.',
    productSlug: 'nutri-ragi-mix',
  },
  {
    stage: 'Stage II · Tiny Explorer',
    age: 'School Days',
    title: 'Millet Nutri Bar',
    subtitle: 'Steady energy to learn & play',
    desc: 'Little millet, jowar crisp, sun-dried dates, wild honey, and iron-rich jaggery round — crafted into a clean lunchbox bar built for curious, active kids.',
    productSlug: 'millet-nutri-bar',
    darkBg: true,
  },
  {
    stage: 'Stage III · Little Champion',
    age: 'Sweet Cravings',
    title: 'Choco Millet Nutri Bar',
    subtitle: 'Velvety cocoa without the junk',
    desc: 'Rich cocoa extract and pure cocoa powder balanced with ancient millets, crisp rolled oats, almonds, and pumpkin seeds — all the joy of chocolate, zero refined sugar.',
    productSlug: 'choco-millet-nutri-bar',
    darkBg: true,
  },
  {
    stage: 'Stage IV · Strong Steps',
    age: 'Family Table',
    title: 'Ragi Bhel',
    subtitle: 'Khatta Meetha evening crunch',
    desc: 'Crispy popped ragi murmura tossed with roasted peanuts, fried gram, curry leaves, toasted coconut slices, and tangy chaat masala with zero maida.',
    productSlug: 'ragi-bhel',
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
      className={`relative rounded-[2rem] overflow-hidden shadow-[0_28px_75px_rgba(11,29,21,0.18)] ring-1 ring-[#C69B56]/30 ${
        darkBg ? 'bg-[#1D1118]' : 'bg-[#E9DFCE]'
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

        {/* Delicate vignette */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />

        {/* Top-left subtle studio badge */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E6CE9F]">
          <Film className="w-3 h-3" />
          <span>{stageLabel}</span>
        </div>

        {/* Bottom-left Floating Official Pack Pill */}
        <Link
          href={`/products/${product.slug}`}
          className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border border-[#C69B56]/30 shadow-lg hover:scale-[1.03] transition-transform"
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
            <span className="font-serif text-xs font-semibold text-forest-950 block leading-tight">
              {product.name}
            </span>
            <span className="text-[10px] font-mono text-[#B56537] block">
              {product.netQty} · ₹{product.mrp}
            </span>
          </div>
        </Link>

        {/* Bottom-right Play/Pause control */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${product.name} video` : `Play ${product.name} video`}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#FFFDF9]/90 hover:bg-[#D8B472] text-forest-950 backdrop-blur-md flex items-center justify-center shadow-lg transition-colors"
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
    <section className="py-24 sm:py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#B56537]">
              Every Edition in Motion
            </span>
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-[-0.02em] text-forest-950 leading-[1.06]">
            Four signature recipes,{' '}
            <span className="italic text-[#B56537]">brought to life.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#635B55] leading-relaxed">
            Explore the grains, nuts, and culinary craft inside each Nutri Elan pack — from a
            1-year-old&apos;s first porridge spoonful to evening family crunch.
          </p>
        </motion.div>

        {/* Alternating 4-Product Studio Video Rows */}
        <div className="space-y-16 sm:space-y-24">
          {MILESTONE_ITEMS.map((item, idx) => {
            const product = PRODUCTS.find((p) => p.slug === item.productSlug) || PRODUCTS[0];
            const serving = product.nutritionPerServing || product.nutrition;
            const isVideoRight = idx % 2 === 1;
            const isAdded = addedId === product.id;

            return (
              <motion.div
                key={item.productSlug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Video Column */}
                <div className={`lg:col-span-7 ${isVideoRight ? 'lg:order-2' : 'lg:order-1'}`}>
                  <ProductVideoReel
                    product={product}
                    stageLabel={`${item.age} · Studio Reel`}
                    darkBg={item.darkBg}
                  />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isVideoRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-forest-900/15">
                    <span className="text-[11px] font-mono font-medium uppercase tracking-[0.22em] text-[#B56537]">
                      {item.stage}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-forest-950 text-oat-50 text-[10px] font-mono uppercase tracking-wider">
                      {item.age}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-forest-950 leading-[1.08]">
                      {item.title}
                    </h3>
                    <p className="font-serif italic text-lg sm:text-xl text-[#B56537] mt-1">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#554E48] leading-[1.75]">
                    {item.desc}
                  </p>

                  {/* Crisp Per-Serving Nutrition Ledger */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-forest-900/10 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#7C736B] block">
                        Energy ({serving.servingSize})
                      </span>
                      <span className="font-mono text-sm font-bold text-forest-950 mt-0.5 block">
                        {serving.energyKcal} kcal
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-forest-900/10 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#7C736B] block">
                        Protein
                      </span>
                      <span className="font-mono text-sm font-bold text-forest-950 mt-0.5 block">
                        {serving.proteinG}g
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-forest-900/10 px-3.5 py-2.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#7C736B] block">
                        Fibre
                      </span>
                      <span className="font-mono text-sm font-bold text-forest-950 mt-0.5 block">
                        {serving.dietaryFibreG}g
                      </span>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <div className="pr-3 border-r border-forest-900/15">
                      <span className="font-serif text-3xl font-medium text-forest-950 leading-none block">
                        ₹{product.mrp}
                      </span>
                      <span className="text-[10px] font-mono text-[#7C736B]">
                        {product.netQty}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all shadow-sm active:scale-95 ${
                        isAdded
                          ? 'bg-elan-green text-white'
                          : 'bg-forest-950 text-oat-50 hover:bg-[#B56537]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-forest-950 hover:text-[#B56537] transition-colors group"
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
