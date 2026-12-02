import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { Plus, Check, RotateCw } from 'lucide-react';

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
    <article className="group relative flex flex-col bg-white/85 backdrop-blur-md rounded-[1.75rem] overflow-hidden border border-forest-900/10 transition-all duration-500 hover:bg-white hover:border-[#C69B56]/45 hover:shadow-[0_28px_70px_rgba(11,29,21,0.12)] hover:-translate-y-1.5">
      {/* Gallery Pedestal Stage */}
      <div className="relative bg-gradient-to-b from-[#F5EFE4] to-[#ECE3D3] pt-4 pb-6 px-5 overflow-hidden">
        {/* Warm Studio Spotlight */}
        <div
          className="absolute inset-0 pointer-events-none opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.92) 0%, rgba(236,227,211,0) 70%)',
          }}
        />

        {/* Top Minimal Ledger Bar */}
        <div className="relative z-20 flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-forest-900/70">
            No. 0{index + 1} · {product.netQty}
          </span>

          {hasBack && (
            <button
              type="button"
              onClick={() => setShowBack((prev) => !prev)}
              aria-label={showBack ? `Show front of ${product.name}` : `Show back label of ${product.name}`}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all border ${
                showBack
                  ? 'bg-forest-950 text-oat-50 border-forest-950'
                  : 'bg-white/85 text-forest-900/80 border-forest-900/10 hover:bg-forest-950 hover:text-oat-50'
              }`}
            >
              <RotateCw className="w-2.5 h-2.5" />
              <span>{showBack ? 'Front' : 'Label'}</span>
            </button>
          )}
        </div>

        {/* Product Image Link */}
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block w-full aspect-[4/4.5] z-10"
        >
          {/* Soft Sculpted Contact Shadow */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3/5 h-3.5 bg-forest-950/15 rounded-full blur-md transition-all duration-500 group-hover:w-4/5 group-hover:bg-forest-950/25" />

          <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]">
            <AnimatePresence mode="wait">
              <motion.div
                key={showBack ? 'back' : 'front'}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full"
              >
                <Image
                  src={showBack ? backImage : frontImage}
                  alt={`${product.name} ${showBack ? 'back nutrition label' : 'packaging'}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                  className="object-contain p-1 drop-shadow-[0_18px_24px_rgba(11,29,21,0.18)]"
                  priority={index < 4}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </Link>
      </div>

      {/* Bottom Editorial Details */}
      <div className="flex-1 flex flex-col justify-between p-6 bg-white/95">
        <div>
          <span className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-[#B56537] block mb-1.5">
            {product.category}
          </span>

          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-xl font-medium text-forest-950 leading-snug hover:text-[#B56537] transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 text-xs text-[#635B55] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Hairline Price + Luxury Action Row */}
        <div className="mt-6 pt-4 border-t border-forest-900/10 flex items-center justify-between gap-3">
          <div>
            <span className="font-serif text-2xl font-medium text-forest-950 leading-none">
              ₹{product.mrp}
            </span>
            <span className="block text-[10px] font-mono text-[#7C736B] mt-1">
              Incl. of taxes
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to bag`}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-all duration-300 shadow-sm active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 ${
              addedAnimation
                ? 'bg-elan-green text-white'
                : 'bg-forest-950 text-oat-50 hover:bg-[#B56537]'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
