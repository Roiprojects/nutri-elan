import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { Plus, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const packImage = product.primaryImage;
  const hoverImage = product.galleryImages[1] || packImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1800);
  };

  return (
    <div
      className="group relative flex flex-col bg-[#F0E5D3] rounded-2xl overflow-hidden border border-[rgba(53,16,29,0.08)] transition-all duration-500 hover:shadow-[0_16px_48px_rgba(53,16,29,0.14)] hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-500 group-hover:opacity-80"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(255,255,255,0.65) 0%, rgba(240,229,211,0) 65%)',
        }}
      />

      {/* Top Meta: Net Quantity pill */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-4">
        <span className="text-[9px] font-mono font-semibold uppercase tracking-widest text-brand-plum/60 bg-brand-plum/8 px-2 py-0.5 rounded-full border border-brand-plum/10">
          {product.netQty}
        </span>
      </div>

      {/* Product Image — the main link to the PDP */}
      <Link
        href={`/products/${product.slug}`}
        className="relative w-full aspect-[4/5] flex items-center justify-center px-6 pb-2 pt-1 cursor-pointer z-10"
        aria-label={`View ${product.name}`}
      >
        {/* Soft contact shadow */}
        <div className="absolute bottom-3 w-3/5 h-3 bg-brand-plum/15 rounded-full blur-lg transition-all duration-500 group-hover:w-4/5 group-hover:h-4 group-hover:bg-brand-plum/20" />

        {/* Product Image with lift + subtle scale on hover */}
        <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]">
          <Image
            src={isHovered && hoverImage !== packImage ? hoverImage : packImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px"
            className="object-contain drop-shadow-[0_8px_24px_rgba(53,16,29,0.2)] transition-opacity duration-300"
            priority={index < 4}
          />
        </div>
      </Link>

      {/* Bottom: Name + Price + Add button */}
      <div className="relative z-10 px-4 pb-4 pt-3 border-t border-[rgba(53,16,29,0.1)] flex items-end justify-between gap-2">
        <div className="flex-1 min-w-0">
          <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden>
            <h3 className="font-serif text-sm sm:text-base font-bold text-brand-plum leading-tight hover:text-brand-burgundy transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <span className="text-xs font-sans text-brand-body/70 mt-0.5 block">
            ₹{product.mrp}
          </span>
        </div>

        {/* Circular Burgundy "+" → expands to "Add to bag" on hover */}
        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to bag`}
          className={`flex-shrink-0 inline-flex items-center justify-center rounded-full bg-brand-burgundy text-white transition-all duration-300 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-plum ${
            addedAnimation
              ? 'w-auto px-3.5 h-9 bg-emerald-700 gap-1.5'
              : 'w-9 h-9 group-hover:w-auto group-hover:px-3.5 group-hover:gap-1.5'
          }`}
        >
          {addedAnimation ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[2.5] flex-shrink-0" />
              <span className="text-[11px] font-semibold tracking-wide pr-0.5">Added</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 stroke-[2.5] flex-shrink-0" />
              <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-[64px] transition-all duration-300 pr-0.5">
                Add to bag
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
