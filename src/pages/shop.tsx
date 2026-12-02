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
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
              The Nutri Elan Pantry
            </span>
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F223D] leading-[1.06]">
              Wholesome snacks &amp;{' '}
              <span className="text-[#0C458F] font-serif italic font-semibold">daily mixes.</span>
            </h1>
            <p className="mt-4 text-base text-[#4A5B72] leading-relaxed">
              Every item is crafted in Bengaluru with whole ancient millets, natural sweeteners,
              and 100% transparent labels. Free shipping on orders above ₹499.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-4 mb-10 border border-[#0C458F]/15 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#0C458F] text-white border-[#0C458F] shadow-sm'
                      : 'bg-[#F4F9FE] text-[#2D415B] border-[#0C458F]/15 hover:border-[#0C458F]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-[#0C458F]" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F4F9FE] border border-[#0C458F]/15 rounded-full text-xs font-bold px-4 py-2 text-[#0F223D] focus:outline-none focus:ring-2 focus:ring-[#0C458F]"
              >
                <option value="featured">Featured Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          <div className="rounded-[2rem] bg-mint-radiant text-[#0F223D] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#0C458F]/15 shadow-sm">
            <div className="max-w-xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] block mb-2">
                Crunchy · Tasty · Nutritious
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0C458F]">
                Watch every recipe come alive in motion.
              </h2>
              <p className="mt-2 text-sm text-[#1A3548] font-medium">
                See our 60-second Brand Film with interactive chapters for every Nutri Elan pack.
              </p>
            </div>
            <Link
              href="/#brand-film"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0C458F] text-white text-xs sm:text-sm font-bold hover:bg-[#083269] transition-colors flex-shrink-0 shadow-md"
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
