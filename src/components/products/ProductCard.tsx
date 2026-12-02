import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { QuickViewModal } from './QuickViewModal';
import { Plus, Minus, RotateCw, Play, Pause, Star, Eye, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, updateQuantity, items } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [viewMode, setViewMode] = useState<'front' | 'back' | 'video'>('front');
  const [isHovered, setIsHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const frontImage = product.primaryImage;
  const backImage = product.galleryImages[1] || frontImage;
  const hasBack = backImage !== frontImage;
  const hasVideo = Boolean(product.videoUrl);
  const serving = product.nutritionPerServing || product.nutrition;

  const inBagQty = items.find((i) => i.product.id === product.id)?.quantity || 0;
  const saved = isSaved(product.id);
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
        className="group relative flex flex-col bg-white rounded-[1.85rem] overflow-hidden border border-[#0C458F]/15 transition-all duration-500 hover:border-[#0C458F]/35 hover:shadow-[0_28px_70px_-20px_rgba(12,69,143,0.18)] hover:-translate-y-1.5"
      >
        {/* Clean, Uncluttered Sky-to-Cream Pedestal Stage */}
        <div className="relative bg-gradient-to-b from-[#F4F9FE] via-[#FAFBFD] to-[#FEF7E8] pt-4 pb-5 px-5 overflow-hidden">
          {/* Minimal Floating Corner Controls: Heart (left) + Sleek Frosted Utility Pill (right) */}
          <div className="relative z-20 flex items-center justify-between gap-2 mb-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all border shadow-xs ${
                saved
                  ? 'bg-[#FFF0F0] border-[#E5484D]/30 text-[#E5484D]'
                  : 'bg-white/95 border-[#0C458F]/15 text-[#4A5B72] hover:text-[#E5484D] hover:border-[#E5484D]/30'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            </motion.button>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-white/95 backdrop-blur-md border border-[#0C458F]/15 shadow-xs">
              {hasVideo && (
                <button
                  type="button"
                  onClick={toggleVideoMode}
                  aria-label={
                    viewMode === 'video'
                      ? `Stop film for ${product.name}`
                      : `Play film for ${product.name}`
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                    viewMode === 'video'
                      ? 'bg-[#2E9E52] text-white'
                      : 'text-[#0C458F] hover:bg-[#EEF6FC]'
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
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                    viewMode === 'back'
                      ? 'bg-[#0C458F] text-white'
                      : 'text-[#0F223D]/80 hover:bg-[#EEF6FC] hover:text-[#0C458F]'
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
                className="w-7 h-7 rounded-full text-[#0C458F] hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Product Visual & Live Studio Video Preview */}
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="relative block w-full aspect-[4/4.2] z-10 rounded-2xl overflow-hidden"
          >
            <div
              className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-3.5 bg-[#0C458F]/15 rounded-full blur-md transition-all duration-500 ${
                isVideoActive && videoReady
                  ? 'opacity-0'
                  : 'group-hover:w-4/5 group-hover:bg-[#0C458F]/20'
              }`}
            />

            <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode === 'back' ? 'back' : 'front'}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={viewMode === 'back' ? backImage : frontImage}
                    alt={`${product.name} ${viewMode === 'back' ? 'back nutrition label' : 'packaging'}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-contain p-1.5 drop-shadow-[0_16px_22px_rgba(12,69,143,0.16)]"
                    priority={index < 4}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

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

        {/* Clean Bottom Details & Morphing Add-to-Cart / Inline Quantity Stepper */}
        <div className="flex-1 flex flex-col justify-between p-5 bg-white">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-mono font-bold uppercase tracking-[0.14em] text-[#0C458F]">
                {product.netQty} · {product.category}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[#0F223D]">
                <Star className="w-3 h-3 fill-[#E59A2E] text-[#E59A2E]" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
            </div>

            <Link href={`/products/${product.slug}`}>
              <h3 className="font-sans text-lg font-extrabold text-[#0F223D] leading-snug hover:text-[#0C458F] transition-colors">
                {product.name}
              </h3>
            </Link>

            <p className="text-xs text-[#4A5B72] leading-relaxed line-clamp-2">
              {product.shortDescription}
            </p>

            {/* Clean Typographic Nutrition Ledger (much calmer than noisy color pill soup) */}
            <div className="pt-2 flex items-center gap-3 text-[11px] font-mono text-[#4A5B72]">
              <span>
                <strong className="text-[#176440]">{serving.proteinG}g</strong> protein
              </span>
              <span className="opacity-35">·</span>
              <span>
                <strong className="text-[#0C458F]">{serving.dietaryFibreG}g</strong> fibre
              </span>
              <span className="opacity-35">·</span>
              <span className="text-[#0F223D] font-semibold">0% Maida</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#0C458F]/10 flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-2xl font-extrabold text-[#0C458F] leading-none">
                ₹{product.mrp}
              </span>
              <span className="block text-[10px] text-[#6D7D92] mt-0.5">Incl. all taxes</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {inBagQty > 0 ? (
                <motion.div
                  key="stepper"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center rounded-full bg-[#0C458F] text-white p-1 shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, inBagQty - 1)}
                    aria-label={`Remove one ${product.name}`}
                    className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                  <span className="w-8 text-center font-mono text-xs font-extrabold">
                    {inBagQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, inBagQty + 1)}
                    aria-label={`Add one more ${product.name}`}
                    className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="add-btn"
                  type="button"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={handleAddToCart}
                  aria-label={`Add ${product.name} to bag`}
                  className="btn-shimmer inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold shadow-sm active:scale-95 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F]"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Add</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>

      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
};
