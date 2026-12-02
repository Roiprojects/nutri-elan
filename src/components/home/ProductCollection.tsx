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
  { label: 'All Editions', value: 'All' },
  { label: 'Nutri Bars', value: 'Nutri Bars' },
  { label: 'Porridge & Mix', value: 'Porridge & Health Mix' },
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
    <section id="collection" className="py-24 sm:py-32 bg-transparent bg-atelier-dots relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-forest-900/15 mb-10"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#B56537]">
                The Everyday Pantry
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] text-forest-950 leading-[1.04]">
              Curated for <span className="italic text-[#B56537]">daily nourishment.</span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-forest-950 hover:text-[#B56537] transition-colors group self-start md:self-auto pb-1 border-b border-forest-950/30 hover:border-[#B56537]"
          >
            <span>Explore Full Shop</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Minimal Category Selector */}
        {onSelectCategory && (
          <div className="flex flex-wrap items-center gap-2.5 pb-12">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onSelectCategory(cat.value)}
                  className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-250 border ${
                    isSelected
                      ? 'bg-forest-950 text-oat-50 border-forest-950 shadow-sm'
                      : 'bg-white/75 backdrop-blur-sm text-forest-900/75 border-forest-900/15 hover:border-[#C69B56] hover:text-forest-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {displayedProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
