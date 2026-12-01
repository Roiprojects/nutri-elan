import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { Hero3DShowcase } from '../components/3d/Hero3DShowcase';
import { PRODUCTS } from '../data/products';
import { Filter, SlidersHorizontal } from 'lucide-react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  const categories = ['All', 'Nutri Bars', 'Porridge & Health Mix', 'Crunchy Snacks'];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.mrp - b.mrp;
    if (sortBy === 'price-high') return b.mrp - a.mrp;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <>
      <Head>
        <title>Shop All Products | Nutri Elan Whole Food Nutrition</title>
        <meta
          name="description"
          content="Explore our complete catalogue of handcrafted kids nutri bars, sprouted ragi porridge mix, and crispy ragi bhel snacks. Genuine ingredients, verified nutrition."
        />
      </Head>

      <Header theme="light" />

      <div className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Authentic Kitchen Essentials
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-aubergine-950">
              The Nutri Elan Collection
            </h1>
            <p className="mt-4 text-base text-aubergine-800/80 leading-relaxed">
              Every item is crafted with whole millets, unrefined sweeteners, and certified clean recipes.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="bg-white rounded-2xl p-4 mb-10 border border-ivory-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-aubergine-950 text-ivory-50 shadow-sm'
                      : 'bg-ivory-100 text-aubergine-900 hover:bg-ivory-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-ivory-100 border border-ivory-300 rounded-lg text-xs font-semibold px-3 py-2 text-aubergine-900 focus:outline-none focus:ring-2 focus:ring-champagne-400"
              >
                <option value="featured">Featured Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Interactive 3D Pack Studio */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-aubergine-800">
            <Hero3DShowcase />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

