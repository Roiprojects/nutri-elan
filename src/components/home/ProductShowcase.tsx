import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  ArrowRight,
  Plus,
  Minus,
  Heart,
  Play,
  RotateCw,
  Layers,
  ShoppingBag,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
} from 'lucide-react';

interface ProductThemeMeta {
  stageLabel: string;
  bgGradient: string;
  orbColor: string;
}

const PRODUCT_META: Record<string, ProductThemeMeta> = {
  'choco-millet-nutri-bar': {
    stageLabel: 'School Tiffins · Little Champion',
    bgGradient: 'from-[#FDF6EA] via-[#FFFFFF] to-[#F7ECE0]',
    orbColor: 'rgba(229, 154, 46, 0.22)',
  },
  'millet-nutri-bar': {
    stageLabel: 'Active Kids · Tiny Explorer',
    bgGradient: 'from-[#EBF5FE] via-[#FFFFFF] to-[#FEF6E4]',
    orbColor: 'rgba(12, 69, 143, 0.14)',
  },
  'nutri-ragi-mix': {
    stageLabel: '1+ Years · Little Sprout',
    bgGradient: 'from-[#E6F6F0] via-[#FFFFFF] to-[#EDF6FE]',
    orbColor: 'rgba(46, 158, 82, 0.16)',
  },
  'ragi-bhel': {
    stageLabel: 'Family Crunch · Strong Steps',
    bgGradient: 'from-[#FEF6E6] via-[#FFFFFF] to-[#EAF4FD]',
    orbColor: 'rgba(229, 154, 46, 0.2)',
  },
};

export const ProductShowcase: React.FC = () => {
  const { addToCart, updateQuantity, items, setIsCartOpen } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [activeIdx, setActiveIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'front' | 'video' | 'back'>('front');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  const [zoomOpen, setZoomOpen] = useState(false);

  const product = PRODUCTS[activeIdx] || PRODUCTS[0];
  const meta = PRODUCT_META[product.id] || PRODUCT_META['choco-millet-nutri-bar'];
  const serving = product.nutritionPerServing || product.nutrition;
  const backImg = product.galleryImages[1] || product.primaryImage;
  const inBagQty = items.find((i) => i.product.id === product.id)?.quantity || 0;
  const saved = isSaved(product.id);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const handleSelectProduct = (idx: number) => {
    setActiveIdx((idx + PRODUCTS.length) % PRODUCTS.length);
    setMediaMode('front');
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleAddDiscoverySet = () => {
    PRODUCTS.forEach((p) => addToCart(p, 1, { silent: true }));
    setIsCartOpen(true);
  };

  const discoveryTotal = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);

  return (
    <>
      <section
        id="collection"
        className={`relative w-full bg-gradient-to-br ${meta.bgGradient} transition-colors duration-700 py-20 sm:py-28 overflow-hidden`}
      >
        {/* Soft Sculptural Ambient Halo Morphing with Active Product */}
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none transition-all duration-700"
          style={{ background: `radial-gradient(circle, ${meta.orbColor} 0%, transparent 70%)` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-14">
          {/* Clean Minimal Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#0C458F] mb-2">
                The Collection · 04 Recipes
              </p>
              <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-[#0F223D] leading-[1.04]">
                Four honest snacks.{' '}
                <span className="font-serif italic font-semibold text-[#0C458F]">
                  Zero compromise.
                </span>
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0C458F] hover:text-[#083269] pb-1.5 border-b border-[#0C458F]/30 hover:border-[#0C458F] self-start md:self-auto transition-colors group"
            >
              <span>Open Full Shop</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Sleek Compact 4-Pack Selector Dock */}
          <div
            role="tablist"
            aria-label="Choose a Nutri Elan recipe"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {PRODUCTS.map((item, idx) => {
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
                  className={`group relative rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-2.5 transition-all duration-300 cursor-pointer focus:outline-none ${
                    isSelected
                      ? 'bg-white shadow-[0_18px_40px_-18px_rgba(12,69,143,0.28)] ring-2 ring-[#0C458F]'
                      : 'bg-white/75 hover:bg-white ring-1 ring-[#0C458F]/10 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F5F9FD] flex-shrink-0 shadow-xs">
                      <Image
                        src={item.primaryImage}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-[#0C458F]/75 block">
                        0{idx + 1} · {item.netQty}
                      </span>
                      <span
                        className={`font-sans text-xs sm:text-sm font-extrabold block truncate ${
                          isSelected ? 'text-[#0C458F]' : 'text-[#0F223D]'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#4A5B72]">
                        ₹{item.mrp}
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
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-90 ${
                      itemQty > 0
                        ? 'bg-[#2E9E52] text-white'
                        : 'bg-[#EEF6FC] text-[#0C458F] hover:bg-[#0C458F] hover:text-white'
                    }`}
                  >
                    {itemQty > 0 ? (
                      <span className="font-mono text-[11px] font-bold">{itemQty}</span>
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* MAIN SCULPTURAL STAGE — 3D TILT SPECULAR STUDIO PHOTO + PREV/NEXT + ZOOM */}
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-2"
            >
              {/* Left 6 Cols: Tactile 3D-Tilting Studio Photograph / Film / Back Label */}
              <div className="lg:col-span-6 flex flex-col items-center gap-5">
                <div
                  className="relative w-full max-w-lg aspect-square flex items-center justify-center"
                  style={{ perspective: 1100 }}
                  onMouseMove={mediaMode !== 'video' ? handleStageMove : undefined}
                  onMouseLeave={resetTilt}
                >
                  <motion.div
                    animate={{
                      rotateX: mediaMode !== 'video' ? tilt.rx : 0,
                      rotateY: mediaMode !== 'video' ? tilt.ry : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="relative w-full h-full rounded-[2.25rem] overflow-hidden shadow-[0_36px_85px_-24px_rgba(12,69,143,0.30)] ring-1 ring-[#0C458F]/10 bg-[#FEF8EC]"
                  >
                    <AnimatePresence mode="wait">
                      {mediaMode === 'video' && product.videoUrl ? (
                        <motion.div
                          key="video"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="relative w-full h-full bg-[#0A2652]"
                        >
                          <video
                            src={product.videoUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className={`w-full h-full object-cover ${product.videoFocusClass || 'object-center'}`}
                          />
                        </motion.div>
                      ) : mediaMode === 'back' ? (
                        <motion.div
                          key="back"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          onClick={() => setZoomOpen(true)}
                          className="relative w-full h-full bg-gradient-to-b from-[#F4F9FE] via-white to-[#FEF6E6] cursor-zoom-in"
                        >
                          <Image
                            src={backImg}
                            alt={`${product.name} back nutrition label`}
                            fill
                            sizes="(max-width: 1024px) 90vw, 540px"
                            className="object-contain p-6 drop-shadow-[0_18px_28px_rgba(12,69,143,0.18)]"
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="front"
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          onClick={() => setZoomOpen(true)}
                          className="relative w-full h-full cursor-zoom-in"
                        >
                          <Image
                            src={product.primaryImage}
                            alt={`${product.name} studio photograph`}
                            fill
                            priority
                            sizes="(max-width: 1024px) 90vw, 540px"
                            className="object-cover"
                          />
                          {/* Subtle Dynamic Specular Light Sheen Following Cursor */}
                          <div
                            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                            style={{
                              opacity: tilt.active ? 1 : 0,
                              background: `radial-gradient(320px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.22), transparent 65%)`,
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Floating Corner Zoom & Prev/Next Controls */}
                    {mediaMode !== 'video' && (
                      <button
                        type="button"
                        onClick={() => setZoomOpen(true)}
                        aria-label={`Inspect ${product.name} fullscreen`}
                        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#0C458F] text-[#0C458F] hover:text-white backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                    )}

                    <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
                      <button
                        type="button"
                        onClick={() => handleSelectProduct(activeIdx - 1)}
                        aria-label="Previous product"
                        className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-[#0C458F] text-[#0C458F] hover:text-white backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectProduct(activeIdx + 1)}
                        aria-label="Next product"
                        className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-[#0C458F] text-[#0C458F] hover:text-white backdrop-blur-md flex items-center justify-center shadow-sm transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </div>

                {/* Clean Segmented View Switcher: Studio Photo / Watch Film / Back Label */}
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/95 backdrop-blur-md border border-[#0C458F]/15 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setMediaMode('front')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      mediaMode === 'front'
                        ? 'bg-[#0C458F] text-white shadow-xs'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Studio View</span>
                  </button>
                  {product.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setMediaMode('video')}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        mediaMode === 'video'
                          ? 'bg-[#2E9E52] text-white shadow-xs'
                          : 'text-[#4A5B72] hover:text-[#0C458F]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Film</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaMode('back')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      mediaMode === 'back'
                        ? 'bg-[#0C458F] text-white shadow-xs'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Back Label</span>
                  </button>
                </div>
              </div>

              {/* Right 6 Cols: Breathable Editorial Copy & Clean Purchase Row */}
              <div className="lg:col-span-6 space-y-7 max-w-xl">
                <div className="space-y-3">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F]">
                    {meta.stageLabel} · {product.netQty}
                  </p>

                  <h3 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0F223D] leading-[1.06]">
                    {product.name}
                  </h3>

                  <p className="text-base sm:text-lg text-[#4A5B72] leading-[1.7]">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Clean Hairline Typographic Nutrition Strip */}
                <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#0C458F]/15">
                  <div>
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0F223D] block">
                      {serving.proteinG}g
                    </span>
                    <span className="text-xs text-[#4A5B72] mt-1 block">
                      Protein / {serving.servingSize}
                    </span>
                  </div>
                  <div className="border-l border-[#0C458F]/15 pl-6">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0C458F] block">
                      {serving.dietaryFibreG}g
                    </span>
                    <span className="text-xs text-[#4A5B72] mt-1 block">Dietary Fibre</span>
                  </div>
                  <div className="border-l border-[#0C458F]/15 pl-6">
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#2E9E52] block">
                      0%
                    </span>
                    <span className="text-xs text-[#4A5B72] mt-1 block">Maida &amp; Palm Oil</span>
                  </div>
                </div>

                {/* Price + Primary Add / Inline Stepper + Heart + Details */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="pr-4 border-r border-[#0C458F]/15">
                      <span className="font-mono text-4xl font-extrabold text-[#0C458F] leading-none block">
                        ₹{product.mrp}
                      </span>
                      <span className="text-[11px] text-[#4A5B72]">Incl. all taxes</span>
                    </div>

                    {inBagQty > 0 ? (
                      <div className="inline-flex items-center rounded-full bg-[#0C458F] text-white p-1.5 shadow-lg">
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
                        className="btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-sm font-bold shadow-[0_16px_36px_-10px_rgba(12,69,143,0.45)] transition-all active:scale-[0.98]"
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
                          : 'bg-white border-[#0C458F]/20 text-[#4A5B72] hover:text-[#E5484D]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269] transition-colors group"
                    >
                      <span>Full nutrition table &amp; ingredients</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={handleAddDiscoverySet}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A5B72] hover:text-[#0C458F] transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                      <span>Try all 4 packs (₹{discoveryTotal})</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Fullscreen Studio Image Lightbox */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} full resolution view`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#061836]/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] p-4 sm:p-6 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0C458F] font-bold">
                    {mediaMode === 'back' ? 'Official Printed Back Label' : 'Commercial Studio View'}
                  </span>
                  <h4 className="font-sans text-lg font-extrabold text-[#0F223D]">{product.name}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Close fullscreen view"
                  className="w-9 h-9 rounded-full bg-[#EEF6FC] text-[#0C458F] hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F5F9FD]">
                <Image
                  src={mediaMode === 'back' ? backImg : product.primaryImage}
                  alt={`${product.name} zoom`}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className={mediaMode === 'back' ? 'object-contain p-4' : 'object-cover'}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
