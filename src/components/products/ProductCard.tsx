import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { Plus, Check, Star, RotateCw } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const [showBack, setShowBack] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const frontImage = product.primaryImage;
  const backImage = product.galleryImages[1] || frontImage;
  const hasBack = backImage !== frontImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1800);
  };

  return (
    <article className="group relative flex flex-col bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-forest-900/10 transition-all duration-500 hover:bg-white hover:shadow-[0_24px_60px_rgba(20,51,38,0.12)] hover:-translate-y-1.5">
      {/* Visual Stage */}
      <div className="relative bg-oat-200/80 pt-4 pb-6 px-5 overflow-hidden">
        {/* Soft Studio Light */}
        <div
          className="absolute inset-0 pointer-events-none opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.85) 0%, rgba(242,236,225,0) 70%)',
          }}
        />

        {/* Top Row: Weight Pill + Front/Back Flip Toggle */}
        <div className="relative z-20 flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-forest-900/80 bg-oat-50/90 px-2.5 py-1 rounded-full border border-forest-900/10">
            {product.netQty}
          </span>

          {hasBack && (
            <button
              type="button"
              onClick={() => setShowBack((prev) => !prev)}
              aria-label={showBack ? `Show front of ${product.name}` : `Show back label of ${product.name}`}
              title={showBack ? 'View Front Pack' : 'Inspect Back Label'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors border ${
                showBack
                  ? 'bg-forest-900 text-oat-100 border-forest-900'
                  : 'bg-oat-50/90 text-forest-900/75 border-forest-900/10 hover:bg-forest-900 hover:text-oat-100'
              }`}
            >
              <RotateCw className="w-3 h-3" />
              <span>{showBack ? 'Front' : 'Label'}</span>
            </button>
          )}
        </div>

        {/* Product Image Link */}
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block w-full aspect-[4/4.3] z-10"
        >
          {/* Ground Shadow */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-3.5 bg-forest-950/15 rounded-full blur-md transition-all duration-500 group-hover:w-4/5 group-hover:bg-forest-950/20" />

          <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]">
            <Image
              src={showBack ? backImage : frontImage}
              alt={`${product.name} ${showBack ? 'back nutrition label' : 'packaging'}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
              className="object-contain p-1 drop-shadow-[0_14px_24px_rgba(20,51,38,0.18)] transition-all duration-300"
              priority={index < 4}
            />
          </div>
        </Link>
      </div>

      {/* Product Metadata & Purchase Action */}
      <div className="flex-1 flex flex-col justify-between p-5 bg-oat-50">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-600">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-900">
              <Star className="w-3 h-3 fill-harvest-400 text-harvest-400" />
              <span>{product.rating.toFixed(1)}</span>
            </span>
          </div>

          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest-900 leading-snug hover:text-terracotta-600 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-xs text-[#635B55] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Price + Add to Bag */}
        <div className="mt-5 pt-4 border-t border-forest-900/10 flex items-center justify-between gap-3">
          <div>
            <span className="font-serif text-xl font-bold text-forest-900">
              ₹{product.mrp}
            </span>
            <span className="block text-[10px] text-[#635B55]">Incl. of all taxes</span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to bag`}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-250 shadow-sm active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 ${
              addedAnimation
                ? 'bg-elan-green text-white'
                : 'bg-forest-900 text-oat-100 hover:bg-terracotta-500'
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
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
