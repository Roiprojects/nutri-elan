import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { Play, Film, ZoomIn, X } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  product?: Product;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
  product,
}) => {
  const [selectedMode, setSelectedMode] = useState<'image' | 'video'>('image');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lens, setLens] = useState({ active: false, x: 50, y: 50 });

  useEffect(() => {
    setSelectedMode('image');
    setSelectedIndex(0);
    setLightboxOpen(false);
    setLens({ active: false, x: 50, y: 50 });
  }, [product?.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!images || images.length === 0) {
    return null;
  }

  const hasVideo = Boolean(product?.videoUrl);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLens({ active: true, x, y });
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Main Studio Display */}
        {selectedMode === 'video' && hasVideo ? (
          <div className="relative w-full aspect-square bg-[#0A2652] rounded-[2rem] overflow-hidden ring-1 ring-[#0C458F]/25 shadow-xl flex items-center justify-center">
            <video
              src={product!.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              controls
              className={`w-full h-full object-cover ${product?.videoFocusClass || 'object-center'}`}
            />

            <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#0A2652]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-white border border-white/20">
              <Film className="w-3.5 h-3.5 text-[#A3D1C2]" />
              <span>Studio Product Film</span>
            </div>
          </div>
        ) : (
          <div className="relative w-full aspect-square bg-gradient-to-b from-[#F3F8FE] via-white to-[#FEF6E4] rounded-[2rem] overflow-hidden border border-[#0C458F]/15 shadow-[0_28px_70px_-28px_rgba(12,69,143,0.26)] flex items-center justify-center group">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setLens({ active: false, x: 50, y: 50 })}
              aria-label={`Zoom ${productName}`}
              className="relative w-full h-full flex items-center justify-center z-10 cursor-zoom-in overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={images[selectedIndex]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="relative w-full h-full transition-transform duration-200 ease-out"
                  style={
                    lens.active
                      ? {
                          transform: 'scale(1.55)',
                          transformOrigin: `${lens.x}% ${lens.y}%`,
                        }
                      : undefined
                  }
                >
                  <Image
                    src={images[selectedIndex]}
                    alt={`${productName} ${selectedIndex === 0 ? 'studio photograph' : 'back nutrition label'}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={
                      selectedIndex === 0
                        ? 'object-cover'
                        : 'object-contain p-8 sm:p-10 drop-shadow-[0_18px_30px_rgba(12,69,143,0.18)]'
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Inspect full-resolution packaging"
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 bg-white/95 hover:bg-[#0C458F] text-[#0C458F] hover:text-white px-3 py-1.5 rounded-full text-[11px] font-bold border border-[#0C458F]/15 shadow-xs transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Fullscreen</span>
            </button>

            <div className="pointer-events-none absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-[#0C458F] border border-[#0C458F]/15 shadow-xs z-20">
              {lens.active
                ? 'Hover Zoom Active'
                : selectedIndex === 0
                ? 'Studio View · Hover to Zoom'
                : 'Back Label · Hover to Zoom'}
            </div>
          </div>
        )}

        {/* Front / Back / Film Switcher Thumbnails */}
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((img, idx) => {
            const isActive = selectedMode === 'image' && selectedIndex === idx;
            return (
              <button
                key={img}
                type="button"
                onClick={() => {
                  setSelectedMode('image');
                  setSelectedIndex(idx);
                }}
                aria-label={`Select ${idx === 0 ? 'front' : 'back'} view`}
                className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-[#F4F9FE] transition-all ${
                  idx === 0 ? 'p-0' : 'p-2'
                } ${
                  isActive
                    ? 'border-[#0C458F] ring-2 ring-[#0C458F]/20 shadow-md'
                    : 'border-[#0C458F]/15 hover:border-[#0C458F]/45 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={img}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className={idx === 0 ? 'object-cover' : 'object-contain drop-shadow-sm'}
                  />
                </div>
              </button>
            );
          })}

          {hasVideo && (
            <button
              type="button"
              onClick={() => setSelectedMode('video')}
              aria-label={`Play studio film for ${productName}`}
              className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-[#0C458F] text-white flex flex-col items-center justify-center gap-1.5 transition-all ${
                selectedMode === 'video'
                  ? 'border-[#2E9E52] ring-2 ring-[#2E9E52]/30 shadow-md'
                  : 'border-[#0C458F]/30 hover:bg-[#083269]'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#FEF4DF] font-bold">
                Film
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen High-Res Packaging Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} zoomed image`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0A2652]/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] border border-[#0C458F]/20 p-5 sm:p-7 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                    {selectedIndex === 0 ? 'Commercial Studio View' : 'Back Label & Nutrition'}
                  </span>
                  <h3 className="font-sans text-lg font-extrabold text-[#0F223D]">{productName}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close zoom lightbox"
                  className="w-9 h-9 rounded-full bg-[#EEF6FC] text-[#0C458F] hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative w-full h-[65vh] max-h-[600px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#F3F8FE] to-[#FEF6E4] border border-[#0C458F]/10">
                <Image
                  src={images[selectedIndex]}
                  alt={`${productName} high-resolution view`}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className={selectedIndex === 0 ? 'object-cover' : 'object-contain p-4'}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
