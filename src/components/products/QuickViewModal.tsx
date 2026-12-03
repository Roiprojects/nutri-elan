import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  ShieldCheck,
  Star,
  ArrowRight,
  Play,
  RotateCw,
  Sparkles,
} from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [mediaTab, setMediaTab] = useState<'front' | 'back' | 'video'>('front');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setMediaTab('front');
    setQty(1);
    setAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const backImg = product.galleryImages[1] || product.primaryImage;
  const hasBack = backImg !== product.primaryImage;
  const hasVideo = Boolean(product.videoUrl);
  const serving = product.nutritionPerServing || product.nutrition;

  const handleAdd = () => {
    const ok = addToCart(product, qty);
    if (!ok) {
      onClose();
      return;
    }
    setAdded(true);
    setTimeout(() => {
      onClose();
    }, 520);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${product.name}`}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A2652]/60 backdrop-blur-sm overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 14 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white rounded-[2rem] border border-[#0C458F]/15 shadow-2xl overflow-hidden my-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/95 border border-[#0C458F]/15 text-[#0F223D] hover:bg-[#0C458F] hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left: Studio Pack & Video Viewer */}
            <div className="md:col-span-5 bg-gradient-to-b from-[#F2F8FD] via-white to-[#FEF6E4] p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-[#0C458F]/10">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMediaTab('front')}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-colors ${
                    mediaTab === 'front'
                      ? 'bg-[#0C458F] text-white'
                      : 'bg-white text-[#0C458F] border border-[#0C458F]/15'
                  }`}
                >
                  Front
                </button>
                {hasBack && (
                  <button
                    type="button"
                    onClick={() => setMediaTab('back')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-colors ${
                      mediaTab === 'back'
                        ? 'bg-[#0C458F] text-white'
                        : 'bg-white text-[#0C458F] border border-[#0C458F]/15'
                    }`}
                  >
                    <RotateCw className="w-2.5 h-2.5" />
                    <span>Label</span>
                  </button>
                )}
                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => setMediaTab('video')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-colors ${
                      mediaTab === 'video'
                        ? 'bg-[#2E9E52] text-white'
                        : 'bg-white text-[#0C458F] border border-[#0C458F]/15'
                    }`}
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>Film</span>
                  </button>
                )}
              </div>

              <div className="relative aspect-square w-full rounded-2xl overflow-hidden flex items-center justify-center">
                {mediaTab === 'video' && hasVideo ? (
                  <video
                    src={product.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    controlsList="nodownload noplaybackrate nopictureinpicture"
                    className={`w-full h-full object-cover rounded-2xl pointer-events-none ${product.videoFocusClass || 'object-center'}`}
                  />
                ) : (
                  <Image
                    src={mediaTab === 'back' ? backImg : product.primaryImage}
                    alt={`${product.name} ${mediaTab} view`}
                    fill
                    sizes="(max-width: 768px) 90vw, 340px"
                    className={
                      mediaTab === 'back'
                        ? 'object-contain p-3 drop-shadow-[0_14px_22px_rgba(12,69,143,0.18)]'
                        : 'object-cover rounded-2xl'
                    }
                  />
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#0C458F] bg-white/90 rounded-xl px-3 py-2 border border-[#0C458F]/10">
                <span className="inline-flex items-center gap-1 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                  <span>FSSAI Certified</span>
                </span>
                <span>{product.netQty}</span>
              </div>
            </div>

            {/* Right: Instant Purchase & Nutrition Snapshot */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E3F1FC] text-[#0C458F] text-[10px] font-mono font-bold uppercase tracking-wider">
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F223D]">
                    <Star className="w-3.5 h-3.5 fill-[#E59A2E] text-[#E59A2E]" />
                    {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>

                <div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                    {product.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#0C458F] mt-0.5">{product.tagline}</p>
                </div>

                <p className="text-xs sm:text-sm text-[#4A5B72] leading-relaxed">
                  {product.shortDescription}
                </p>

                {/* Per Serving Macro Grid */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 p-2.5 text-center">
                    <span className="text-[10px] font-mono text-[#4A5B72] block">Energy</span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#0C458F]">
                      {serving.energyKcal} kcal
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#E6F6F0] border border-[#A3D1C2]/50 p-2.5 text-center">
                    <span className="text-[10px] font-mono text-[#176440] block">Protein</span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#176440]">
                      {serving.proteinG}g
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#FEF4DF] border border-[#F7D081]/60 p-2.5 text-center">
                    <span className="text-[10px] font-mono text-[#9A6310] block">Fibre</span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#9A6310]">
                      {serving.dietaryFibreG}g
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 p-2.5 text-center">
                    <span className="text-[10px] font-mono text-[#4A5B72] block">Serving</span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#0F223D]">
                      {serving.servingSize}
                    </span>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="flex flex-wrap gap-1.5">
                  {product.highlights.slice(0, 4).map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F9FD] border border-[#0C458F]/10 text-[11px] font-semibold text-[#0F223D]"
                    >
                      <Sparkles className="w-3 h-3 text-[#E59A2E]" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-4 border-t border-[#0C458F]/10 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center rounded-full border border-[#0C458F]/20 bg-[#F7FAFD] px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center font-mono text-sm font-extrabold text-[#0F223D]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`btn-shimmer flex-1 py-3.5 px-6 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
                      added
                        ? 'bg-[#2E9E52] text-white'
                        : 'bg-[#0C458F] hover:bg-[#083269] text-white'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Bag · ₹{product.mrp * qty}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#4A5B72]">MRP incl. of all taxes</span>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 font-bold text-[#0C458F] hover:underline"
                  >
                    <span>Full Nutrition &amp; Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
