import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '../../types/product';
import { ProductCard } from '../products/ProductCard';
import { ArrowRight } from 'lucide-react';

interface ProductCollectionProps {
  products: Product[];
  selectedCategory?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const ProductCollection: React.FC<ProductCollectionProps> = ({
  products,
  selectedCategory,
}) => {
  const displayedProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory || selectedCategory === 'all')
    : products;

  const finalProducts = displayedProducts.length > 0 ? displayedProducts : products;

  return (
    <section id="collection" className="py-24 sm:py-32 bg-[#F7EEDF] relative overflow-hidden">
      {/* Soft ambient radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(ellipse at center top, #DDD0B5 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-baseline justify-between pb-8 mb-12"
        >
          <div>
            {/* Eyebrow label */}
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-burgundy/80 mb-3">
              The Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-plum leading-[1.08]">
              Find your favourite.
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-serif font-medium text-brand-plum hover:text-brand-burgundy transition-colors duration-200 group shrink-0"
          >
            <span className="hidden sm:inline">View all</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Fine divider */}
        <div className="w-full h-px bg-[rgba(53,16,29,0.14)] mb-12" />

        {/* 4-Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {finalProducts.map((product, idx) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
