import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '../../types/product';
import { Play, Film } from 'lucide-react';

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

  if (!images || images.length === 0) {
    return null;
  }

  const hasVideo = Boolean(product?.videoUrl);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Studio Display */}
      {selectedMode === 'video' && hasVideo ? (
        <div className="relative w-full aspect-square bg-[#0C1F17] rounded-[2rem] overflow-hidden ring-1 ring-[#C69B56]/35 shadow-xl flex items-center justify-center">
          <video
            src={product!.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            controls
            className={`w-full h-full object-cover ${product?.videoFocusClass || 'object-center'}`}
          />

          <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 bg-black/55 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-[#E6CE9F] border border-white/15">
            <Film className="w-3.5 h-3.5" />
            <span>Studio Product Film</span>
          </div>
        </div>
      ) : (
        <div className="relative w-full aspect-square bg-oat-200/80 rounded-[2rem] overflow-hidden border border-forest-900/10 p-8 sm:p-12 shadow-sm flex items-center justify-center">
          {/* Soft studio radial light */}
          <div
            className="absolute inset-0 pointer-events-none opacity-75"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(255, 255, 255, 0.85) 0%, rgba(242, 236, 225, 0) 70%)',
            }}
          />

          {/* Soft contact shadow */}
          <div className="absolute bottom-8 w-1/2 h-4 bg-forest-950/15 rounded-full blur-md" />

          {/* Packaging Cutout */}
          <div className="relative w-full h-full flex items-center justify-center z-10">
            <Image
              src={images[selectedIndex]}
              alt={`${productName} ${selectedIndex === 0 ? 'front packaging' : 'back nutrition label'}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-2 drop-shadow-[0_18px_32px_rgba(20,51,38,0.2)] transition-all duration-300"
            />
          </div>

          {/* View pill */}
          <div className="absolute bottom-4 right-4 bg-oat-50/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-forest-900 border border-forest-900/15 shadow-xs z-20">
            {selectedIndex === 0 ? 'Front Packaging' : 'Back Label & Nutrition'}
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
              className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-oat-200/80 p-2 transition-all ${
                isActive
                  ? 'border-terracotta-500 ring-2 ring-terracotta-500/20 shadow-md'
                  : 'border-forest-900/10 hover:border-forest-900/40 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-sm"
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
            className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-[#0C1F17] text-oat-100 flex flex-col items-center justify-center gap-1.5 transition-all ${
              selectedMode === 'video'
                ? 'border-[#D8B472] ring-2 ring-[#D8B472]/30 shadow-md'
                : 'border-forest-900/25 hover:border-[#C69B56] opacity-85 hover:opacity-100'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-[#D8B472]/20 text-[#E6CE9F] flex items-center justify-center">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E6CE9F]">
              Film
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
