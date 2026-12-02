import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '../../types/product';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  product?: Product;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Studio Display */}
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
        <div className="absolute bottom-4 right-4 bg-oat-50/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold text-forest-900 border border-forest-900/12 shadow-xs z-20">
          {selectedIndex === 0 ? 'Front Packaging' : 'Back Label & Nutrition'}
        </div>
      </div>

      {/* Front / Back Switcher Thumbnails */}
      {images.length > 1 && (
        <div className="flex items-center gap-3">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Select ${idx === 0 ? 'front' : 'back'} view`}
              className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-oat-200/80 p-2 transition-all ${
                selectedIndex === idx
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
          ))}
        </div>
      )}
    </div>
  );
};
