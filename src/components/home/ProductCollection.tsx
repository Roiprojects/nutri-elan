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
  { label: 'Porridge & Health Mix', value: 'Porridge & Health Mix' },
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
    <section id="collection" className="py-20 sm:py-28 bg-transparent bg-atelier-dots relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
              The Everyday Pantry
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-[1.08]">
              Find your family&apos;s <span className="italic font-normal">favourite.</span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-terracotta-600 transition-colors group self-start md:self-auto"
          >
            <span>Explore full shop</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Interactive Category Pills */}
        {onSelectCategory && (
          <div className="flex flex-wrap items-center gap-2.5 pb-10">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onSelectCategory(cat.value)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-forest-900 text-oat-100 border-forest-900 shadow-sm'
                      : 'bg-oat-50 text-[#4B4540] border-forest-900/15 hover:border-forest-900/35 hover:text-forest-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
