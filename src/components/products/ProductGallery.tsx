import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '../../types/product';
import { Product3DViewer } from '../3d/Product3DViewer';
import { Camera, Rotate3D, Sparkles } from 'lucide-react';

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
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'photos' | '3d'>('photos');

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Top Header: View Mode Switcher (2D Photography vs 3D WebGL Model) */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          {product && (
            <div className="inline-flex p-1 bg-[#E8DCB9]/40 rounded-full border border-[rgba(53,16,29,0.12)]">
              <button
                type="button"
                onClick={() => setViewMode('photos')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-serif font-bold transition-all ${
                  viewMode === 'photos'
                    ? 'bg-brand-plum text-ivory-50 shadow-sm'
                    : 'text-brand-body/75 hover:text-brand-plum'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Packaging Photos</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-serif font-bold transition-all ${
                  viewMode === '3d'
                    ? 'bg-brand-burgundy text-white shadow-sm ring-1 ring-champagne-400'
                    : 'text-brand-body/75 hover:text-brand-plum'
                }`}
              >
                <Rotate3D className="w-3.5 h-3.5 text-champagne-500 animate-spin" />
                <span>Interactive 3D Pack</span>
              </button>
            </div>
          )}
        </div>

        <span className="text-[11px] font-mono text-brand-body/70 font-semibold hidden sm:inline-block">
          {viewMode === '3d'
            ? 'Three.js 360° Studio'
            : images.length > 1
            ? `${selectedIndex === 0 ? 'Front View' : 'Back View'} (${selectedIndex + 1}/${images.length})`
            : 'Front View'}
        </span>
      </div>

      {/* Main Display Area */}
      {viewMode === '3d' && product ? (
        <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-aubergine-950 border border-aubergine-800 shadow-xl flex items-center justify-center p-4">
          <Product3DViewer product={product} autoRotate={true} theme="dark" />
        </div>
      ) : (
        /* Primary Photo Display: Warm cream background with soft contact shadow, ZERO white background */
        <div className="relative w-full aspect-square bg-[#F0E5D3] rounded-3xl overflow-hidden border border-[rgba(53,16,29,0.12)] p-8 shadow-sm flex items-center justify-center">
          {/* Soft radial depth gradient matching brand reference */}
          <div
            className="absolute inset-0 pointer-events-none opacity-50"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(255, 255, 255, 0.7) 0%, rgba(240, 229, 211, 0) 70%)',
            }}
          />

          {/* Realistic ground contact shadow */}
          <div className="absolute bottom-8 w-1/2 h-4 bg-brand-plum/15 rounded-full blur-md" />

          {/* Main Transparent Packaging Cutout Image */}
          <div className="relative w-full h-full flex items-center justify-center z-10 transition-transform duration-300">
            <Image
              src={images[selectedIndex]}
              alt={`${productName} view ${selectedIndex + 1}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4 drop-shadow-lg transition-all duration-300"
            />
          </div>

          {/* View Badge */}
          <div className="absolute bottom-4 right-4 bg-[#F7EEDF]/90 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-mono font-bold text-brand-plum border border-[rgba(53,16,29,0.15)] shadow-xs z-20">
            {selectedIndex === 0 ? 'Front Packaging' : 'Nutrition & Ingredients'}
          </div>
        </div>
      )}

      {/* Thumbnails Carousel: Only active in Photos mode */}
      {viewMode === 'photos' && images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Select photo ${idx + 1}`}
              className={`relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 bg-[#F0E5D3] p-2 transition-all ${
                selectedIndex === idx
                  ? 'border-brand-burgundy ring-2 ring-brand-burgundy/30 shadow-md scale-105'
                  : 'border-[rgba(53,16,29,0.15)] hover:border-brand-plum opacity-75 hover:opacity-100'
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
