import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '../../types/product';
import { ProductCard } from '../products/ProductCard';
import { ArrowRight } from 'lucide-react';

interface ProductCollectionProps {
  products: Product[];
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}

const CATEGORIES = [
  { label: 'All Products', value: 'All' },
  { label: 'Nutri Bars', value: 'Nutri Bars' },
  { label: 'Porridge & Ragi Mix', value: 'Porridge & Health Mix' },
  { label: 'Crunchy Snacks', value: 'Crunchy Snacks' },
];

export const ProductCollection: React.FC<ProductCollectionProps> = ({
  products,
  selectedCategory = 'All',
  onSelectCategory,
}) => {
  const activeCat = selectedCategory || 'All';
  const displayedProducts =
    activeCat === 'All' ? products : products.filter((p) => p.category === activeCat);

  return (
    <section id="collection" className="py-20 sm:py-24 bg-transparent bg-atelier-dots relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Signature Two-Tone Header matching nutrielan.com */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#0C458F]/15 mb-9"
        >
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
              Hover Any Pack for Live Studio Film
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F223D]">
              Our <span className="text-[#0C458F]">Most Loved Products</span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-bold text-[#0C458F] hover:text-[#083269] transition-colors group self-start md:self-auto pb-1 border-b-2 border-[#0C458F]/25 hover:border-[#0C458F]"
          >
            <span>View Full Shop</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Interactive Royal Cobalt Category Filter Pills */}
        {onSelectCategory && (
          <div className="flex flex-wrap items-center gap-2.5 pb-10">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onSelectCategory(cat.value)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-[#0C458F] text-white border-[#0C458F] shadow-sm'
                      : 'bg-white/90 text-[#2D415B] border-[#0C458F]/15 hover:border-[#0C458F] hover:text-[#0C458F]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* 4-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
