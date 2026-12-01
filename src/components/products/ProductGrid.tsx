import React from 'react';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title = 'Our Four Essentials',
  subtitle = 'Crafted without compromises: ancient grains, cold-pressed oils, real dates and sun-dried spices.',
}) => {
  return (
    <section id="collection" className="py-20 bg-ivory-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
            Wholesome Kids Snacking
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
            {title}
          </h2>
          <p className="mt-3 text-base text-aubergine-800/80 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 4-Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
