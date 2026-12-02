import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { PRODUCTS } from '../data/products';
import { SlidersHorizontal, Play, ArrowRight } from 'lucide-react';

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
        <title>Shop All Products | Nutri Elan Millet &amp; Ragi Nutrition</title>
        <meta
          name="description"
          content="Shop handcrafted millet nutri bars, sprouted ragi porridge mix, and crispy ragi bhel snacks. Genuine ingredients, verified nutrition, free shipping above ₹499."
        />
      </Head>

      <Header />

      <main id="main-content" className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header */}
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
              The Nutri Elan Pantry
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest-900 leading-[1.06]">
              Wholesome snacks &amp; <span className="italic font-normal">daily mixes.</span>
            </h1>
            <p className="mt-4 text-base text-[#635B55] leading-relaxed">
              Every item is crafted in Bengaluru with whole ancient millets, natural sweeteners,
              and 100% transparent labels. Free shipping on orders above ₹499.
            </p>
          </div>

          {/* Filter & Sort Bar */}
          <div className="bg-oat-50 rounded-3xl p-4 mb-10 border border-forest-900/10 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-forest-900 text-oat-100 border-forest-900 shadow-sm'
                      : 'bg-oat-100 text-[#4B4540] border-forest-900/10 hover:border-forest-900/35'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-[#635B55]" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-oat-100 border border-forest-900/15 rounded-full text-xs font-semibold px-4 py-2 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-700"
              >
                <option value="featured">Featured Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          {/* Brand Film Callout Banner */}
          <div className="rounded-[2rem] bg-espresso-950 text-oat-100 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
            <div className="max-w-xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-harvest-300 block mb-2">
                Behind the Pack
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Want to see every recipe in motion?
              </h2>
              <p className="mt-2 text-sm text-oat-200/75">
                Watch our 60-second Nutri Elan film with interactive chapters for each bar, porridge mix, and snack.
              </p>
            </div>
            <Link
              href="/#brand-film"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-oat-100 text-forest-900 text-xs sm:text-sm font-semibold hover:bg-harvest-300 transition-colors flex-shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch Brand Film</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
