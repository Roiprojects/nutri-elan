import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useStorefront } from '../../context/StorefrontContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  ArrowRight,
  Plus,
  Minus,
  Heart,
  ShoppingBag,
  Sparkles,
  ZoomIn,
  X,
  Check,
} from 'lucide-react';

interface ProductThemeMeta {
  stageLabel: string;
  bgGradient: string;
  orbColor: string;
}

type MediaSlide = {
  type: 'front' | 'video' | 'back';
  src: string;
  label: string;
};

const PRODUCT_META: Record<string, ProductThemeMeta> = {
  'choco-millet-nutri-bar': {
    stageLabel: 'School Tiffins · Velvety Cocoa & Millets',
    bgGradient: 'from-[#FFFFFF] via-[#FFFFFF] to-[#FFFBF4]',
    orbColor: 'rgba(235, 195, 130, 0.20)',
  },
  'millet-nutri-bar': {
    stageLabel: 'Active Kids · Honey, Dates & Ancient Grains',
    bgGradient: 'from-[#FFFFFF] via-[#FFFFFF] to-[#F4FAFF]',
    orbColor: 'rgba(130, 193, 250, 0.22)',
  },
  'nutri-ragi-mix': {
    stageLabel: '1+ Years · 5-Min Sprouted Ragi Porridge',
    bgGradient: 'from-[#FFFFFF] via-[#FFFFFF] to-[#F3FAF6]',
    orbColor: 'rgba(130, 210, 175, 0.20)',
  },
  'ragi-bhel': {
    stageLabel: 'Family Crunch · Tangy Khatta Meetha Bhel',
    bgGradient: 'from-[#FFFFFF] via-[#FFFFFF] to-[#FFF9EE]',
    orbColor: 'rgba(245, 196, 118, 0.20)',
  },
};

export const ProductShowcase: React.FC = () => {
  const { products: liveProducts } = useStorefront();
  const { addToCart, addBundle, updateQuantity, items } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [activeIdx, setActiveIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  const [zoomOpen, setZoomOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const product = liveProducts[activeIdx] || liveProducts[0];
  const meta = PRODUCT_META[product.id] || PRODUCT_META['choco-millet-nutri-bar'];
  const serving = product.nutritionPerServing || product.nutrition;
  const backImg = product.galleryImages[1] || product.primaryImage;
  const inBagQty = items.find((i) => i.product.id === product.id)?.quantity || 0;
  const saved = isSaved(product.id);

  const slides: MediaSlide[] = useMemo(() => {
    const list: MediaSlide[] = [
      { type: 'front', src: product.primaryImage, label: 'Studio Front' },
    ];
    if (product.videoUrl) {
      list.push({ type: 'video', src: product.videoUrl, label: 'Product Film' });
    }
    if (backImg && backImg !== product.primaryImage) {
      list.push({ type: 'back', src: backImg, label: 'Back Nutrition Label' });
    }
    return list;
  }, [product.primaryImage, product.videoUrl, backImg]);

  const currentSlide = slides[slideIdx % slides.length] || slides[0];

  const advanceSlide = useCallback(() => {
    setSlideIdx((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Reset slide to 0 whenever the selected product changes
  useEffect(() => {
    setSlideIdx(0);
  }, [product.id]);

  // Auto-slide between Front Studio Image -> Product Video -> Back Label
  useEffect(() => {
    if (zoomOpen || slides.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (currentSlide.type === 'video') {
      const video = videoRef.current;
      if (video) {
        video.muted = true;
        video.defaultMuted = true;
        video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            advanceSlide();
          });
        }
      }
      // Safety fallback in case a slow network stalls video completion
      const fallback = setTimeout(() => {
        advanceSlide();
      }, 15000);
      return () => clearTimeout(fallback);
    }

    if (isHovered) return;

    const delay = currentSlide.type === 'back' ? 4200 : 3800;
    const timer = setTimeout(() => {
      advanceSlide();
    }, delay);

    return () => clearTimeout(timer);
  }, [currentSlide.type, currentSlide.src, isHovered, zoomOpen, slides.length, advanceSlide]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const handleSelectProduct = (idx: number) => {
    setActiveIdx((idx + liveProducts.length) % liveProducts.length);
    setSlideIdx(0);
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6.5,
      ry: (px - 0.5) * 6.5,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
    setIsHovered(false);
  };

  const inStockPacks = liveProducts.filter((p) => p.inStock);
  const discoveryTotal = inStockPacks.slice(0, 4).reduce((sum, p) => sum + p.mrp, 0);

  return (
    <>
      {/* AIDA STAGE 3 — DESIRE: SENSORY 4-PACK AUTO-SLIDING SHOWCASE */}
      <section
        id="collection"
        className={`relative w-full bg-gradient-to-br ${meta.bgGradient} transition-colors duration-700 py-20 sm:py-28 overflow-hidden border-t border-[#C4E1FA]`}
      >
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none transition-all duration-700"
          style={{ background: `radial-gradient(circle, ${meta.orbColor} 0%, transparent 70%)` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          {/* Desire Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
                  The Collection · 0{liveProducts.length} Kid-Loved Recipes
                </p>
              </div>
              <h2 className="editorial-display text-4xl sm:text-5xl lg:text-[3.5rem] text-[#0E2A47] leading-[1.03]">
                Taste they ask for.{' '}
                <span className="italic font-normal text-[#1565C0]">Nutrition you celebrate.</span>
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0] hover:text-[#0E2A47] pb-1.5 border-b border-[#7BB8F5] hover:border-[#1565C0] self-start md:self-auto transition-colors group"
            >
              <span>Explore Full Shop</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Airy Light-Blue 4-Pack Selector Bar with Cerulean Active Pill */}
          <div
            role="tablist"
            aria-label="Choose a Nutri Elan recipe"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 p-1.5 rounded-[1.75rem] bg-white/85 backdrop-blur-xl border border-[#B9DCFA] shadow-[0_14px_38px_-18px_rgba(21,101,192,0.16)]"
          >
            {liveProducts.map((item, idx) => {
              const isSelected = idx === activeIdx;
              const itemQty = items.find((i) => i.product.id === item.id)?.quantity || 0;
              return (
                <div
                  key={item.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isSelected}
                  onClick={() => handleSelectProduct(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectProduct(idx);
                    }
                  }}
                  className="group relative rounded-2xl p-2.5 sm:p-3 flex items-center justify-between gap-2.5 cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="showcase-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#1565C0] shadow-[0_12px_28px_-10px_rgba(21,101,192,0.5)]"
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3 min-w-0">
                    <div
                      className={`relative w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 transition-all ${
                        isSelected ? 'ring-1 ring-white/50' : 'ring-1 ring-[#B9DCFA]'
                      }`}
                    >
                      <Image
                        src={item.primaryImage}
                        alt={item.name}
                        fill
                        unoptimized={item.primaryImage.startsWith('data:')}
                        sizes="48px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[10px] tracking-[0.12em] block transition-colors ${
                          isSelected ? 'text-[#CFE7FC]' : 'text-[#1565C0]/75'
                        }`}
                      >
                        0{idx + 1} · {item.netQty}
                      </span>
                      <span
                        className={`font-serif text-sm font-medium block truncate transition-colors ${
                          isSelected ? 'text-white' : 'text-[#0E2A47] group-hover:text-[#1565C0]'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item, 1);
                    }}
                    aria-label={`Quick add ${item.name}`}
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90 ${
                      itemQty > 0
                        ? 'bg-[#2E9E52] text-white'
                        : isSelected
                        ? 'bg-white/20 text-white hover:bg-white hover:text-[#1565C0]'
                        : 'bg-[#E3F2FD] text-[#1565C0] hover:bg-[#1565C0] hover:text-white'
                    }`}
                  >
                    {itemQty > 0 ? (
                      <span className="font-mono text-[11px] font-bold">{itemQty}</span>
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* MAIN AUTO-SLIDING STUDIO STAGE */}
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-1"
          >
            {/* Left 6 Cols: Clean Double-Bezel Auto-Sliding Studio Stage (Front -> Video -> Back) */}
            <div className="lg:col-span-6 flex flex-col items-center gap-4">
              <div
                className="relative w-full max-w-lg aspect-square flex items-center justify-center"
                style={{ perspective: 1200 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseMove={currentSlide.type !== 'video' ? handleStageMove : undefined}
                onMouseLeave={resetTilt}
              >
                <motion.div
                  animate={{
                    rotateX: currentSlide.type !== 'video' ? tilt.rx : 0,
                    rotateY: currentSlide.type !== 'video' ? tilt.ry : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  className="relative w-full h-full rounded-[2.5rem] p-2.5 bg-white/90 backdrop-blur-md border border-[#9CCBF7]/75 shadow-[0_36px_85px_-26px_rgba(21,101,192,0.25)]"
                >
                  <div className="group/stage relative w-full h-full rounded-[2rem] overflow-hidden bg-[#F7F1E5]">
                    {/* Always-Present Base Studio Pack Photo so the Stage Never Flashes Blank */}
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      unoptimized={product.primaryImage.startsWith('data:')}
                      priority
                      sizes="(max-width: 1024px) 90vw, 540px"
                      className="object-cover"
                    />

                    {/* Cross-Fading Active Slide Layer (Front / Product Film / Back Label) */}
                    {currentSlide.type === 'video' ? (
                      <motion.div
                        key={`${product.id}-video`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <video
                          ref={videoRef}
                          src={currentSlide.src}
                          poster={product.primaryImage}
                          autoPlay
                          muted
                          playsInline
                          disablePictureInPicture
                          disableRemotePlayback
                          controlsList="nodownload noplaybackrate nopictureinpicture"
                          preload="auto"
                          onEnded={advanceSlide}
                          onError={advanceSlide}
                          className={`w-full h-full object-cover pointer-events-none ${product.videoFocusClass || 'object-center'}`}
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`${product.id}-${currentSlide.type}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        onClick={() => setZoomOpen(true)}
                        className="absolute inset-0 w-full h-full cursor-zoom-in"
                      >
                        <Image
                          src={currentSlide.src}
                          alt={`${product.name} — ${currentSlide.label}`}
                          fill
                          unoptimized={currentSlide.src.startsWith('data:')}
                          priority={currentSlide.type === 'front'}
                          sizes="(max-width: 1024px) 90vw, 540px"
                          className="object-cover"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                          style={{
                            opacity: tilt.active ? 1 : 0,
                            background: `radial-gradient(340px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.24), transparent 65%)`,
                          }}
                        />
                      </motion.div>
                    )}

                      {currentSlide.type !== 'video' && (
                        <button
                          type="button"
                          onClick={() => setZoomOpen(true)}
                          aria-label={`Inspect ${product.name} fullscreen`}
                          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#1565C0] text-[#1565C0] hover:text-white backdrop-blur-md flex items-center justify-center shadow-sm opacity-0 group-hover/stage:opacity-100 focus:opacity-100 transition-all duration-200"
                        >
                          <ZoomIn className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Quiet Minimal Slide Progress Dots (No Text Pill Buttons) */}
                {slides.length > 1 && (
                  <div
                    className="flex items-center justify-center gap-2 pt-0.5"
                    aria-label="Product media slideshow progress"
                  >
                    {slides.map((s, idx) => {
                      const active = idx === slideIdx % slides.length;
                      return (
                        <button
                          key={s.type}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`Show ${s.label}`}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            active
                              ? 'w-7 bg-[#1565C0]'
                              : 'w-1.5 bg-[#B9DCFA] hover:bg-[#5CA8F6]'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right 6 Cols: Sensory Desire Copy, Taste Highlights & Purchase Row */}
              <div className="lg:col-span-6 space-y-6 max-w-xl">
                <div className="space-y-3">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#1565C0]">
                    {meta.stageLabel} · {product.netQty}
                  </p>

                  <h3 className="editorial-display text-4xl sm:text-5xl text-[#0E2A47] leading-[1.04]">
                    {product.name}
                  </h3>

                  <p className="text-base sm:text-lg text-[#2B4C6F] leading-[1.75]">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Sensory Desire Highlight Pills */}
                <div className="flex flex-wrap gap-2">
                  {product.highlights.slice(0, 3).map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#B9DCFA] text-xs font-semibold text-[#0E2A47]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#2E9E52]" />
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>

                {/* Clean Macro Ledger */}
                <div className="grid grid-cols-3 gap-6 py-5 border-y border-[#1565C0]/15">
                  <div>
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#0E2A47] block">
                      {serving.proteinG}g
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#2B4C6F] mt-1 block">
                      Protein / {serving.servingSize}
                    </span>
                  </div>
                  <div className="border-l border-[#1565C0]/15 pl-6">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1565C0] block">
                      {serving.dietaryFibreG}g
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#2B4C6F] mt-1 block">
                      Dietary Fibre
                    </span>
                  </div>
                  <div className="border-l border-[#1565C0]/15 pl-6">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#2E9E52] block">
                      0%
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#2B4C6F] mt-1 block">
                      Maida · Palm Oil
                    </span>
                  </div>
                </div>

                {/* Price + Primary Add / Stepper + Heart + Bundle */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="pr-5 border-r border-[#1565C0]/15">
                      <span className="font-mono text-4xl font-extrabold text-[#1565C0] leading-none block">
                        ₹{product.mrp}
                      </span>
                      <span className="text-[11px] text-[#2B4C6F] mt-1 block">Incl. all taxes</span>
                    </div>

                    {inBagQty > 0 ? (
                      <div className="inline-flex items-center rounded-full bg-[#1565C0] text-white p-1.5 shadow-lg">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, inBagQty - 1)}
                          aria-label={`Remove one ${product.name}`}
                          className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4 stroke-[2.5]" />
                        </button>
                        <span className="w-10 text-center font-mono text-sm font-extrabold">
                          {inBagQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, inBagQty + 1)}
                          aria-label={`Add one more ${product.name}`}
                          className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(product, 1)}
                        className="btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs sm:text-sm font-bold tracking-wide shadow-[0_16px_36px_-10px_rgba(21,101,192,0.45)] transition-all active:scale-[0.98]"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Bag</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                      className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                        saved
                          ? 'bg-[#FFF0F0] border-[#E5484D]/35 text-[#E5484D]'
                          : 'bg-white border-[#B9DCFA] text-[#2B4C6F] hover:text-[#E5484D]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1565C0] hover:text-[#0E2A47] transition-colors group"
                    >
                      <span>View full ingredients &amp; nutrition</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        addBundle(inStockPacks.slice(0, 4), 1, { label: '4-Pack Family Taster Box' })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DCEEFB] hover:bg-[#C6E2FA] border border-[#9CCBF7] text-xs font-bold text-[#1565C0] transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Add all 4 packs · ₹{discoveryTotal}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
        </div>
      </section>

      {/* Fullscreen Studio Image Lightbox */}
      <AnimatePresence>
        {zoomOpen && currentSlide.type !== 'video' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} full resolution view`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0E2A47]/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#F5FAFF] rounded-[2rem] border border-[#9CCBF7] p-4 sm:p-6 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1565C0] font-bold">
                    {currentSlide.type === 'back'
                      ? 'Studio Back Nutrition Label'
                      : 'Commercial Studio View'}
                  </span>
                  <h4 className="font-serif text-xl font-medium text-[#0E2A47]">{product.name}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close fullscreen view"
                  className="w-9 h-9 rounded-full bg-white border border-[#9CCBF7] text-[#1565C0] hover:bg-[#1565C0] hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-[#B9DCFA]">
                <Image
                  src={currentSlide.src}
                  alt={`${product.name} zoom`}
                  fill
                  unoptimized={currentSlide.src.startsWith('data:')}
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
