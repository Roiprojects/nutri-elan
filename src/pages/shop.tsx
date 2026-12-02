import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import {
  ChevronRight,
  SlidersHorizontal,
  LayoutGrid,
  Grid3X3,
  List,
  Play,
  ArrowRight,
  RotateCcw,
  Plus,
  Check,
  Star,
  Sparkles,
} from 'lucide-react';

export default function ShopPage() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [layoutMode, setLayoutMode] = useState<'grid-3' | 'grid-2' | 'list'>('grid-3');
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = [
    { label: 'All Products', value: 'All', count: PRODUCTS.length },
    {
      label: 'Nutri Bars',
      value: 'Nutri Bars',
      count: PRODUCTS.filter((p) => p.category === 'Nutri Bars').length,
    },
    {
      label: 'Porridge & Health Mix',
      value: 'Porridge & Health Mix',
      count: PRODUCTS.filter((p) => p.category === 'Porridge & Health Mix').length,
    },
    {
      label: 'Crunchy Snacks',
      value: 'Crunchy Snacks',
      count: PRODUCTS.filter((p) => p.category === 'Crunchy Snacks').length,
    },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.mrp <= maxPrice;
      return matchesCat && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.mrp - b.mrp;
      if (sortBy === 'price-high') return b.mrp - a.mrp;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(100);
    setSortBy('featured');
  };

  const handleQuickAdd = (product: (typeof PRODUCTS)[number]) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId((prev) => (prev === product.id ? null : prev)), 1800);
  };

  const hasActiveFilters = selectedCategory !== 'All' || maxPrice < 100;

  return (
    <>
      <Head>
        <title>Products | Nutri Elan — Wholesome Millet &amp; Ragi Snacks</title>
        <meta
          name="description"
          content="Browse Nutri Elan millet nutri bars, sprouted ragi porridge mix, and crispy ragi bhel. Filter by category or price, watch product studio films, and inspect real labels."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* 1. Cohesive Royal Cobalt Blue Page Header Banner */}
        <section className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div
            className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Products</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Our <span className="font-serif italic font-semibold text-[#FEF4DF]">Products</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              Handcrafted in Bengaluru with whole ancient millets, sprouted ragi, roasted nuts, and
              natural dates. Hover any pack to preview its studio film or flip to inspect the real
              nutrition label.
            </p>
          </div>

          {/* Smooth Wave Into Crisp White */}
          <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]" aria-hidden="true">
            <svg
              viewBox="0 0 1440 48"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-12 block"
            >
              <path
                d="M0,18 C320,56 700,0 1080,28 C1260,40 1360,18 1440,22 L1440,48 L0,48 Z"
                fill="#FFFFFF"
                fillOpacity="0.95"
              />
            </svg>
          </div>
        </section>

        {/* 2. Classic Two-Column Shop Architecture (Sidebar Filters + Main Grid) Enhanced 20x */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* LEFT SIDEBAR: Categories, Price Range Slider, Quick-Pick Products */}
              <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
                {/* Categories Card */}
                <div className="bg-white rounded-3xl p-6 border border-[#0C458F]/15 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#0C458F]/10 pb-3">
                    <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                      Categories
                    </h2>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A5B72] hover:text-[#0C458F] transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  <ul className="space-y-1.5">
                    {categories.map((cat) => {
                      const isActive = selectedCategory === cat.value;
                      return (
                        <li key={cat.value}>
                          <button
                            type="button"
                            onClick={() => setSelectedCategory(cat.value)}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                              isActive
                                ? 'bg-[#0C458F] text-white shadow-sm'
                                : 'text-[#2D415B] hover:bg-[#EEF6FC] hover:text-[#0C458F]'
                            }`}
                          >
                            <span>{cat.label}</span>
                            <span
                              className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                                isActive
                                  ? 'bg-white/20 text-white'
                                  : 'bg-[#F2F8FD] text-[#0C458F]'
                              }`}
                            >
                              {cat.count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Filter By Price Card (echoing nutrielan.com's blue price range slider) */}
                <div className="bg-white rounded-3xl p-6 border border-[#0C458F]/15 shadow-xs space-y-4">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] border-b border-[#0C458F]/10 pb-3">
                    Filter by Price
                  </h2>

                  <div className="space-y-3">
                    <input
                      type="range"
                      min={50}
                      max={100}
                      step={5}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      aria-label="Filter maximum price"
                      className="w-full h-1.5 accent-[#0C458F] bg-[#E3F1FC] rounded-full cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#4A5B72]">
                        Price:{' '}
                        <strong className="font-mono text-[#0F223D]">₹50 — ₹{maxPrice}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#EEF6FC] text-[#0C458F] font-mono text-[10px] font-bold">
                        {filteredProducts.length} match
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sidebar Products Quick List (directly replicating nutrielan.com sidebar) */}
                <div className="bg-white rounded-3xl p-6 border border-[#0C458F]/15 shadow-xs space-y-4">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] border-b border-[#0C458F]/10 pb-3">
                    Products
                  </h2>

                  <div className="space-y-3">
                    {PRODUCTS.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/products/${prod.slug}`}
                        className="flex items-center gap-3 p-2 rounded-2xl hover:bg-[#F2F8FD] transition-colors group"
                      >
                        <div className="relative w-12 h-14 rounded-xl bg-gradient-to-b from-[#F3F8FE] to-[#FEF7E8] border border-[#0C458F]/10 flex-shrink-0 p-1">
                          <Image
                            src={prod.primaryImage}
                            alt={prod.name}
                            fill
                            sizes="48px"
                            className="object-contain p-0.5"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="font-sans text-xs font-bold text-[#0F223D] group-hover:text-[#0C458F] block truncate transition-colors">
                            {prod.name}
                          </span>
                          <span className="font-mono text-xs font-bold text-[#0C458F] block mt-0.5">
                            ₹{prod.mrp}.00
                          </span>
                          <span className="text-[10px] text-[#6D7D92]">{prod.netQty}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* RIGHT MAIN COLUMN: Toolbar + Product Grid/List + Mint Banner */}
              <div className="lg:col-span-9 space-y-8">
                {/* Top Shop Toolbar (Breadcrumb, Count, Grid Switcher, Sort) */}
                <div className="bg-white rounded-3xl px-5 py-4 border border-[#0C458F]/15 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#4A5B72]">
                    <span className="font-bold text-[#0F223D]">
                      Showing {filteredProducts.length} of {PRODUCTS.length} products
                    </span>
                    {selectedCategory !== 'All' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E3F1FC] text-[#0C458F] font-bold text-[11px]">
                        {selectedCategory}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 justify-between sm:justify-end">
                    {/* Layout Switcher (echoing nutrielan.com's grid icons) */}
                    <div className="hidden sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#F2F8FD] border border-[#0C458F]/10">
                      <button
                        type="button"
                        onClick={() => setLayoutMode('grid-2')}
                        aria-label="2-column grid"
                        className={`p-1.5 rounded-full transition-colors ${
                          layoutMode === 'grid-2'
                            ? 'bg-[#0C458F] text-white'
                            : 'text-[#4A5B72] hover:text-[#0C458F]'
                        }`}
                      >
                        <LayoutGrid className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLayoutMode('grid-3')}
                        aria-label="3-column grid"
                        className={`p-1.5 rounded-full transition-colors ${
                          layoutMode === 'grid-3'
                            ? 'bg-[#0C458F] text-white'
                            : 'text-[#4A5B72] hover:text-[#0C458F]'
                        }`}
                      >
                        <Grid3X3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLayoutMode('list')}
                        aria-label="Detailed list view"
                        className={`p-1.5 rounded-full transition-colors ${
                          layoutMode === 'list'
                            ? 'bg-[#0C458F] text-white'
                            : 'text-[#4A5B72] hover:text-[#0C458F]'
                        }`}
                      >
                        <List className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Sort Select */}
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#0C458F]" />
                      <label htmlFor="shop-sort" className="sr-only">
                        Sort products
                      </label>
                      <select
                        id="shop-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-[#F2F8FD] border border-[#0C458F]/15 rounded-full text-xs font-bold px-4 py-2 text-[#0F223D] focus:outline-none focus:ring-2 focus:ring-[#0C458F]"
                      >
                        <option value="featured">Default sorting</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Products Display */}
                {filteredProducts.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 border border-[#0C458F]/15 text-center space-y-4">
                    <p className="font-sans text-lg font-bold text-[#0F223D]">
                      No products match your current price filter.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0C458F] text-white text-xs font-bold hover:bg-[#083269] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset All Filters</span>
                    </button>
                  </div>
                ) : layoutMode === 'list' ? (
                  /* Detailed Horizontal Showcase View with Official Cutout + Studio Video */
                  <div className="space-y-6">
                    {filteredProducts.map((product) => {
                      const isAdded = addedId === product.id;
                      return (
                        <motion.article
                          key={product.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-3xl border border-[#0C458F]/15 shadow-xs hover:shadow-[0_20px_50px_rgba(12,69,143,0.12)] transition-all overflow-hidden grid grid-cols-1 md:grid-cols-12"
                        >
                          <div className="md:col-span-4 bg-gradient-to-b from-[#F3F8FE] to-[#FEF7E8] p-6 flex items-center justify-center relative min-h-[240px]">
                            <Link
                              href={`/products/${product.slug}`}
                              className="relative w-full h-52 block"
                            >
                              <Image
                                src={product.primaryImage}
                                alt={product.name}
                                fill
                                sizes="260px"
                                className="object-contain p-2 drop-shadow-[0_16px_22px_rgba(12,69,143,0.16)] hover:scale-105 transition-transform duration-300"
                              />
                            </Link>
                          </div>

                          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-4">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F]">
                                  {product.category} · {product.netQty}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F223D]">
                                  <Star className="w-3.5 h-3.5 fill-[#E59A2E] text-[#E59A2E]" />
                                  <span>{product.rating.toFixed(1)}</span>
                                </span>
                              </div>

                              <Link href={`/products/${product.slug}`}>
                                <h3 className="font-sans text-2xl font-extrabold text-[#0F223D] hover:text-[#0C458F] transition-colors">
                                  {product.name}
                                </h3>
                              </Link>

                              <p className="mt-2 text-sm text-[#4A5B72] leading-relaxed">
                                {product.shortDescription}
                              </p>

                              <div className="flex flex-wrap gap-2 mt-4">
                                {product.highlights.slice(0, 3).map((h) => (
                                  <span
                                    key={h}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-3 py-1 rounded-full bg-[#F2F8FD] text-[#0C458F] border border-[#0C458F]/10"
                                  >
                                    <Sparkles className="w-3 h-3 text-[#2E9E52]" />
                                    <span>{h}</span>
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="pt-4 border-t border-[#0C458F]/10 flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <span className="font-sans text-3xl font-extrabold text-[#0C458F]">
                                  ₹{product.mrp}
                                </span>
                                <span className="text-xs text-[#6D7D92] ml-2">Incl. of all taxes</span>
                              </div>

                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => handleQuickAdd(product)}
                                  className={`inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-bold transition-all shadow-sm ${
                                    isAdded
                                      ? 'bg-[#2E9E52] text-white'
                                      : 'bg-[#0C458F] text-white hover:bg-[#083269]'
                                  }`}
                                >
                                  {isAdded ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                      <span>Added</span>
                                    </>
                                  ) : (
                                    <>
                                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                      <span>Add to Cart</span>
                                    </>
                                  )}
                                </button>
                                <Link
                                  href={`/products/${product.slug}`}
                                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#0C458F]/20 text-[#0C458F] text-xs font-bold hover:bg-[#EEF6FC] transition-colors"
                                >
                                  <span>Inspect Pack</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      layoutMode === 'grid-2' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-3'
                    }`}
                  >
                    {filteredProducts.map((product, idx) => (
                      <ProductCard key={product.id} product={product} index={idx} />
                    ))}
                  </div>
                )}

                {/* Mint-Sage Brand Film Callout */}
                <div className="rounded-[2rem] bg-mint-radiant text-[#0F223D] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#0C458F]/15 shadow-sm">
                  <div className="max-w-lg">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] block mb-1.5">
                      Crunchy · Tasty · Nutritious
                    </span>
                    <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0C458F]">
                      Watch every recipe come alive in motion.
                    </h2>
                    <p className="mt-1.5 text-sm text-[#1A3548] font-medium">
                      See our 60-second Brand Film with interactive chapters for all 4 Nutri Elan packs.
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
