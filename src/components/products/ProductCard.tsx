import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { QuickViewModal } from './QuickViewModal';
import { Plus, Check, RotateCw, Play, Pause, Star, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, items } = useCart();
  const [viewMode, setViewMode] = useState<'front' | 'back' | 'video'>('front');
  const [isHovered, setIsHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const frontImage = product.primaryImage;
  const backImage = product.galleryImages[1] || frontImage;
  const hasBack = backImage !== frontImage;
  const hasVideo = Boolean(product.videoUrl);
  const serving = product.nutritionPerServing || product.nutrition;

  const inBagQty = items.find((i) => i.product.id === product.id)?.quantity || 0;
  const isVideoActive = hasVideo && (viewMode === 'video' || (viewMode === 'front' && isHovered));

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    if (isVideoActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
      if (viewMode !== 'video') {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek before metadata loaded
        }
      }
    }
  }, [isVideoActive, hasVideo, viewMode]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  const toggleVideoMode = () => {
    if (!hasVideo) return;
    setViewMode((prev) => (prev === 'video' ? 'front' : 'video'));
  };

  const toggleLabelMode = () => {
    if (!hasBack) return;
    setViewMode((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  return (
    <>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex flex-col bg-white rounded-[1.75rem] overflow-hidden border border-[#0C458F]/15 transition-all duration-500 hover:border-[#0C458F]/40 hover:shadow-[0_28px_70px_rgba(12,69,143,0.16)] hover:-translate-y-1.5"
      >
        {/* Bright Sky-to-Butter Pedestal Stage */}
        <div className="relative bg-gradient-to-b from-[#F3F8FE] via-[#FAFBFD] to-[#FEF7E8] pt-4 pb-5 px-5 overflow-hidden">
          {/* Top Minimal Ledger Bar & Film / Label / Quick-View Toggles */}
          <div className="relative z-20 flex items-center justify-between gap-1.5 mb-3">
            <div className="flex items-center gap-1.5">
              <span
                className={`text-[10px] font-mono font-semibold uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full transition-colors ${
                  isVideoActive && videoReady
                    ? 'bg-black/55 text-white backdrop-blur-sm'
                    : 'bg-white/95 text-[#0C458F] border border-[#0C458F]/15'
                }`}
              >
                {product.netQty}
              </span>
              {inBagQty > 0 && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#2E9E52] text-white shadow-xs">
                  {inBagQty} in bag
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {hasVideo && (
                <button
                  type="button"
                  onClick={toggleVideoMode}
                  aria-label={
                    viewMode === 'video'
                      ? `Stop film for ${product.name}`
                      : `Play film for ${product.name}`
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all border ${
                    viewMode === 'video'
                      ? 'bg-[#2E9E52] text-white border-[#2E9E52] shadow-sm'
                      : 'bg-white/95 text-[#0C458F] border-[#0C458F]/15 hover:bg-[#0C458F] hover:text-white'
                  }`}
                >
                  {viewMode === 'video' ? (
                    <Pause className="w-2.5 h-2.5 fill-current" />
                  ) : (
                    <Play className="w-2.5 h-2.5 fill-current" />
                  )}
                  <span>Film</span>
                </button>
              )}

              {hasBack && (
                <button
                  type="button"
                  onClick={toggleLabelMode}
                  aria-label={
                    viewMode === 'back'
                      ? `Show front of ${product.name}`
                      : `Show back label of ${product.name}`
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all border ${
                    viewMode === 'back'
                      ? 'bg-[#0C458F] text-white border-[#0C458F] shadow-sm'
                      : 'bg-white/95 text-[#0F223D]/80 border-[#0C458F]/15 hover:bg-[#0C458F] hover:text-white'
                  }`}
                >
                  <RotateCw className="w-2.5 h-2.5" />
                  <span>{viewMode === 'back' ? 'Front' : 'Label'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setQuickViewOpen(true)}
                aria-label={`Quick view ${product.name}`}
                title="Quick View"
                className="w-7 h-7 rounded-full bg-white/95 text-[#0C458F] border border-[#0C458F]/15 hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-all"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Product Visual & Live Studio Video Preview Link */}
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="relative block w-full aspect-[4/4.3] z-10 rounded-2xl overflow-hidden"
          >
            {/* Soft Ground Contact Shadow */}
            <div
              className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-3.5 bg-[#0C458F]/15 rounded-full blur-md transition-all duration-500 ${
                isVideoActive && videoReady
                  ? 'opacity-0'
                  : 'group-hover:w-4/5 group-hover:bg-[#0C458F]/20'
              }`}
            />

            {/* Official Cutout Image Layer */}
            <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode === 'back' ? 'back' : 'front'}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={viewMode === 'back' ? backImage : frontImage}
                    alt={`${product.name} ${viewMode === 'back' ? 'back nutrition label' : 'packaging'}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-contain p-1 drop-shadow-[0_16px_22px_rgba(12,69,143,0.16)]"
                    priority={index < 4}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dedicated Studio Product Video Layer */}
            {hasVideo && (
              <div
                className={`absolute inset-0 rounded-2xl overflow-hidden transition-opacity duration-500 ${
                  isVideoActive && videoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <video
                  ref={videoRef}
                  src={product.videoUrl}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onCanPlay={() => setVideoReady(true)}
                  className={`w-full h-full object-cover ${product.videoFocusClass || 'object-center'}`}
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
              </div>
            )}
          </Link>
        </div>

        {/* Bottom Details, Macro Chips & Royal Cobalt Blue Add Button */}
        <div className="flex-1 flex flex-col justify-between p-5 bg-white">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0C458F]">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F223D]">
                <Star className="w-3 h-3 fill-[#E59A2E] text-[#E59A2E]" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
            </div>

            <Link href={`/products/${product.slug}`}>
              <h3 className="font-sans text-lg font-extrabold text-[#0F223D] leading-snug hover:text-[#0C458F] transition-colors">
                {product.name}
              </h3>
            </Link>

            <p className="mt-1.5 text-xs text-[#4A5B72] leading-relaxed line-clamp-2">
              {product.shortDescription}
            </p>

            {/* Crisp Per-Serving Macro Micro-Badges */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-mono font-bold">
              <span className="px-2 py-0.5 rounded-full bg-[#E6F6F0] text-[#176440]">
                {serving.proteinG}g Protein
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F2F8FD] text-[#0C458F]">
                {serving.dietaryFibreG}g Fibre
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#FEF4DF] text-[#9A6310]">
                0% Maida
              </span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#0C458F]/10 flex items-center justify-between gap-3">
            <div>
              <span className="font-sans text-2xl font-extrabold text-[#0C458F] leading-none">
                ₹{product.mrp}
              </span>
              <span className="block text-[10px] font-mono text-[#6D7D92] mt-1">
                Incl. of taxes
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to bag`}
              className={`btn-shimmer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-200 shadow-sm active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F] ${
                addedAnimation
                  ? 'bg-[#2E9E52] text-white'
                  : 'bg-[#0C458F] text-white hover:bg-[#083269]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
};
