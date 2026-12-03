import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { QuickViewModal } from './QuickViewModal';
import { Plus, Minus, RotateCw, Play, Pause, Eye, Heart, Star } from 'lucide-react';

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

  return (
    <>
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex flex-col"
      >
        {/* Frameless Editorial Gallery Visual Stage — Double-Bezel Hover Luster */}
        <div className="relative rounded-[2rem] aspect-square bg-gradient-to-b from-[#F4F9FE] via-[#FAFBFD] to-[#FEF6E6] overflow-hidden ring-1 ring-[#0C458F]/10 group-hover:ring-[#D9B46A]/60 transition-all duration-500 group-hover:shadow-[0_30px_70px_-22px_rgba(6,24,54,0.26)]">
          {/* Quiet Floating Top Controls */}
          <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-all ${
                saved
                  ? 'bg-[#FFF0F0]/95 text-[#E5484D]'
                  : 'bg-white/90 text-[#4A5B72] hover:text-[#E5484D]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            </motion.button>

            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm">
              {hasVideo && (
                <button
                  type="button"
                  onClick={() => setViewMode((v) => (v === 'video' ? 'front' : 'video'))}
                  aria-label={viewMode === 'video' ? 'Stop film' : 'Play film'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-colors ${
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
                  onClick={() => setViewMode((v) => (v === 'back' ? 'front' : 'back'))}
                  aria-label={viewMode === 'back' ? 'Show front' : 'Show back label'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-colors ${
                    viewMode === 'back'
                      ? 'bg-[#0C458F] text-white'
                      : 'text-[#4A5B72] hover:bg-[#EEF6FC] hover:text-[#0C458F]'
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
                className="w-7 h-7 rounded-full text-[#0C458F] hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Full-Bleed Studio Hero Image / Back Label / Live Studio Video */}
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="relative block w-full h-full overflow-hidden"
          >
            <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode === 'back' ? 'back' : 'front'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={viewMode === 'back' ? backImage : frontImage}
                    alt={`${product.name} ${viewMode === 'back' ? 'back label' : 'studio photograph'}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                    className={
                      viewMode === 'back'
                        ? 'object-contain p-6 pt-14 drop-shadow-[0_14px_20px_rgba(12,69,143,0.16)]'
                        : 'object-cover'
                    }
                    priority={index < 4}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {hasVideo && (
              <div
                className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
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
              </div>
            )}
          </Link>

          {/* Subtle Frosted Rating Pill (Bottom-Left) */}
          <div className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#0F223D] shadow-xs">
            <Star className="w-3 h-3 fill-[#E59A2E] text-[#E59A2E]" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Clean Unboxed Luxury Typographic Info & Action Row */}
        <div className="pt-4 px-1 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#4A5B72] block">
              {product.category} · {product.netQty}
            </span>
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-serif text-lg sm:text-[1.2rem] font-medium text-[#061836] hover:text-[#0C458F] transition-colors mt-0.5 truncate">
                {product.name}
              </h3>
            </Link>
            <span className="font-mono text-base font-bold text-[#0C458F] mt-1 block">
              ₹{product.mrp}
            </span>
          </div>

          <div className="pt-2 flex-shrink-0">
            {inBagQty > 0 ? (
              <div className="inline-flex items-center rounded-full bg-[#061836] text-white p-0.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, inBagQty - 1)}
                  aria-label={`Remove one ${product.name}`}
                  className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center font-mono text-xs font-bold">{inBagQty}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(product.id, inBagQty + 1)}
                  aria-label={`Add another ${product.name}`}
                  className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product, 1)}
                aria-label={`Add ${product.name} to bag`}
                className="btn-shimmer inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#061836] hover:bg-[#0C458F] text-white text-xs font-bold shadow-xs transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5 text-[#FEF4DF]" />
                <span>Add</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
};
