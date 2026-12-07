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
  const showControls = isHovered || viewMode !== 'front';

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
        {/* Pure Unobstructed Gallery Visual Stage — Soft Sky-Blue Hover Ring */}
        <div className="relative rounded-[1.75rem] aspect-square bg-gradient-to-b from-[#EBF5FE] via-[#F7FBFF] to-[#E3F2FD] overflow-hidden ring-1 ring-[#B9DCFA] group-hover:ring-[#3B95EC] transition-all duration-500 group-hover:shadow-[0_26px_60px_-20px_rgba(21,101,192,0.24)]">
          {/* Discreet Heart Icon (Visible on Hover or When Saved) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-all duration-200 ${
              saved
                ? 'bg-white/95 text-[#E5484D] opacity-100'
                : 'bg-white/90 text-[#4A5B72] hover:text-[#E5484D] opacity-0 group-hover:opacity-100 focus:opacity-100'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
          </motion.button>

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
                    alt={`${product.name} ${viewMode === 'back' ? 'studio back label' : 'studio photograph'}`}
                    fill
                    unoptimized={(viewMode === 'back' ? backImage : frontImage).startsWith('data:')}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                    className={`object-cover ${!product.inStock ? 'grayscale opacity-75' : ''}`}
                    priority={index < 4}
                  />
                  {!product.inStock && (
                    <span className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-full bg-[#B42318] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                      Out of Stock
                    </span>
                  )}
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
                  disablePictureInPicture
                  disableRemotePlayback
                  controlsList="nodownload noplaybackrate nopictureinpicture"
                  preload="metadata"
                  onCanPlay={() => setVideoReady(true)}
                  className={`w-full h-full object-cover pointer-events-none ${product.videoFocusClass || 'object-center'}`}
                />
              </div>
            )}
          </Link>

          {/* Hover-Only Frosted Bottom Action Bar (Film · Label · Quick View) */}
          <div
            className={`absolute bottom-3 inset-x-3 z-20 flex justify-center transition-all duration-300 ${
              showControls
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-[#0C458F]/10">
              {hasVideo && (
                <button
                  type="button"
                  onClick={() => setViewMode((v) => (v === 'video' ? 'front' : 'video'))}
                  aria-label={viewMode === 'video' ? 'Stop film' : 'Play film'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase transition-colors ${
                    viewMode === 'video'
                      ? 'bg-[#2E9E52] text-white'
                      : 'text-[#061836] hover:bg-[#EEF6FC]'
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
                      ? 'bg-[#061836] text-white'
                      : 'text-[#4A5B72] hover:bg-[#EEF6FC] hover:text-[#061836]'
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
                className="w-6 h-6 rounded-full text-[#061836] hover:bg-[#061836] hover:text-white flex items-center justify-center transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Luxury Typographic Info & Action Row */}
        <div className="pt-4 px-0.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#4A5B72]">
              <span className="truncate">{product.netQty}</span>
              <span className="opacity-35">·</span>
              <span className="inline-flex items-center gap-0.5 text-[#061836]">
                <Star className="w-2.5 h-2.5 fill-[#D9A036] text-[#D9A036]" />
                {product.rating.toFixed(1)}
              </span>
            </div>
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-serif text-lg font-medium text-[#061836] hover:text-[#0C458F] transition-colors mt-0.5 truncate">
                {product.name}
              </h3>
            </Link>
            <span className="font-mono text-base font-bold text-[#0C458F] mt-0.5 block">
              ₹{product.mrp}
            </span>
          </div>

          <div className="pt-2 flex-shrink-0">
            {!product.inStock ? (
              <span className="inline-flex items-center px-3 py-2 rounded-full bg-[#F2F8FE] border border-[#DCEEFB] text-[#607B96] text-[11px] font-bold">
                Sold Out
              </span>
            ) : inBagQty > 0 ? (
              <div className="inline-flex items-center rounded-full bg-[#1565C0] text-white p-0.5 shadow-sm">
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
                className="btn-shimmer inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-xs transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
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
