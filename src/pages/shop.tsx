import React, { useState, useMemo, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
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
  Plus,
  Check,
  Star,
  Sparkles,
  Tag,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';

export default function ShopPage() {
  const { addToCart, addBundle, applyCoupon } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [layoutMode, setLayoutMode] = useState<'grid-4' | 'grid-2' | 'list'>('grid-4');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [bundleAdded, setBundleAdded] = useState<'single' | 'family' | null>(null);
  const [filmModalOpen, setFilmModalOpen] = useState(false);

  useEffect(() => {
    if (!filmModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilmModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filmModalOpen]);

  const categories = [
    { label: 'All Packs', value: 'All', count: PRODUCTS.length },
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
    return PRODUCTS.filter(
      (p) => selectedCategory === 'All' || p.category === selectedCategory
    ).sort((a, b) => {
      if (sortBy === 'price-low') return a.mrp - b.mrp;
      if (sortBy === 'price-high') return b.mrp - a.mrp;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, sortBy]);

  const singleBundleTotal = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);
  const familyBoxTotal = singleBundleTotal * 2;
  const familyBoxDiscounted = familyBoxTotal - Math.round(familyBoxTotal * 0.1);

  const handleQuickAdd = (product: (typeof PRODUCTS)[number]) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId((prev) => (prev === product.id ? null : prev)), 1600);
  };

  const handleAddSingleBundle = () => {
    addBundle(PRODUCTS, 1, { label: '4-Pack Taster Box (1× Each)' });
    setBundleAdded('single');
    setTimeout(() => setBundleAdded(null), 1800);
  };

  const handleAddFamilyBundle = () => {
    addBundle(PRODUCTS, 2, { label: '8-Pack Family Box (2× Each)' });
    applyCoupon('DASARA10');
    setBundleAdded('family');
    setTimeout(() => setBundleAdded(null), 1800);
  };

  return (
    <>
      <Head>
        <title>Products | Nutri Elan — Wholesome Millet &amp; Ragi Snacks</title>
        <meta
          name="description"
          content="Shop all 4 Nutri Elan zero-maida millet nutri bars, sprouted ragi porridge mix, and crispy ragi bhel — or grab the 1-click Family Taster Bundle."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-white min-h-screen">
        {/* 1. Compact Signature Royal Cobalt Page Header */}
        <section className="relative pt-32 sm:pt-36 pb-14 sm:pb-16 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div
            className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-4"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Products</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              The Nutri Elan{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">Collection</span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              Four honest, zero-maida recipes crafted by two mothers in Bengaluru. Hover any pack
              to watch its studio film, or inspect the verified FSSAI nutrition label.
            </p>

            {/* Subtle Offer & Free Shipping Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FEF4DF]">
                <Tag className="w-3.5 h-3.5 text-[#FEF4DF]" />
                <span>Code DASARA10: 10% OFF ₹399+</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E3F1FC]">
                <Truck className="w-3.5 h-3.5 text-[#A3D1C2]" />
                <span>Free Shipping Above ₹499</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E3F1FC]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A3D1C2]" />
                <span>100% Natural · FSSAI Certified</span>
              </span>
            </div>
          </div>

          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 48"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-11 block"
            >
              <path
                d="M0,18 C320,56 700,0 1080,28 C1260,40 1360,18 1440,22 L1440,48 L0,48 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* 2. Zero-Clutter Full-Width Catalogue */}
        <section className="py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Editorial Horizontal Filter & Sort Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0C458F]/10">
              {/* Category Pills */}
              <div
                role="tablist"
                aria-label="Filter products by category"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-[#0C458F] text-white shadow-sm'
                          : 'bg-[#F2F8FD] text-[#2D415B] hover:bg-[#E3F1FC] hover:text-[#0C458F]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : 'bg-white text-[#0C458F]'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: View Mode Switcher + Sort */}
              <div className="flex items-center justify-between md:justify-end gap-3">
                <div className="hidden sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#F2F8FD] border border-[#0C458F]/10">
                  <button
                    type="button"
                    onClick={() => setLayoutMode('grid-4')}
                    aria-label="4-column gallery"
                    className={`p-1.5 rounded-full transition-colors ${
                      layoutMode === 'grid-4'
                        ? 'bg-[#0C458F] text-white'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    <Grid3X3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('grid-2')}
                    aria-label="2-column editorial grid"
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
                    <option value="featured">Featured Order</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Product Gallery Grid or Editorial List */}
            {layoutMode === 'list' ? (
              <div className="space-y-6">
                {filteredProducts.map((product) => {
                  const isAdded = addedId === product.id;
                  return (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white rounded-[2rem] border border-[#0C458F]/15 shadow-xs hover:shadow-[0_22px_55px_rgba(12,69,143,0.12)] transition-all overflow-hidden grid grid-cols-1 md:grid-cols-12"
                    >
                      <div className="md:col-span-4 relative aspect-square md:aspect-auto md:min-h-[260px] overflow-hidden bg-[#FEF8EC]">
                        <Link
                          href={`/products/${product.slug}`}
                          className="relative w-full h-full block"
                        >
                          <Image
                            src={product.primaryImage}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 340px"
                            className="object-cover hover:scale-105 transition-transform duration-500"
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
                            <h2 className="font-sans text-2xl font-extrabold text-[#0F223D] hover:text-[#0C458F] transition-colors">
                              {product.name}
                            </h2>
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
                            <span className="font-mono text-3xl font-extrabold text-[#0C458F]">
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
                                  <span>Add to Bag</span>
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
                className={`grid grid-cols-1 gap-7 sm:gap-8 ${
                  layoutMode === 'grid-2'
                    ? 'sm:grid-cols-2 max-w-4xl mx-auto'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {filteredProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            )}

            {/* 3. Signature 1-Click "Try All 4 Packs" Family Taster Bundle Spotlight */}
            <div className="mt-6 rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#F2F8FD] via-[#FFFFFF] to-[#FEF4DF]/75 border border-[#0C458F]/15 shadow-[0_24px_65px_-28px_rgba(12,69,143,0.2)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <span className="inline-flex items-center gap-1.5 self-start px-3.5 py-1 rounded-full bg-[#E3F1FC] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                  <span>Most Popular With First-Time Parents</span>
                </span>

                <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-[1.08]">
                  Can&apos;t pick just one?{' '}
                  <span className="font-serif italic font-semibold text-[#0C458F]">
                    Try all four packs.
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-[#4A5B72] leading-relaxed">
                  Get every Nutri Elan recipe in a single tap — Choco Millet Bar, Millet Nutri Bar,
                  Sprouted Nutri Ragi Mix, and crispy Ragi Bhel. Choose the 8-Pack Family Box to
                  automatically unlock <strong className="text-[#0C458F]">10% OFF (`DASARA10`)</strong>.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleAddSingleBundle}
                    className={`btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-md transition-all active:scale-[0.98] ${
                      bundleAdded === 'single'
                        ? 'bg-[#2E9E52] text-white'
                        : 'bg-[#0C458F] hover:bg-[#083269] text-white'
                    }`}
                  >
                    {bundleAdded === 'single' ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>4-Pack Taster Added!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>1× All 4 Packs · ₹{singleBundleTotal}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleAddFamilyBundle}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold border transition-all active:scale-[0.98] ${
                      bundleAdded === 'family'
                        ? 'bg-[#2E9E52] border-[#2E9E52] text-white'
                        : 'bg-[#FEF4DF] hover:bg-[#FDE7BA] border-[#E59A2E]/50 text-[#0F223D]'
                    }`}
                  >
                    {bundleAdded === 'family' ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>8-Pack + DASARA10 Applied!</span>
                      </>
                    ) : (
                      <>
                        <Tag className="w-3.5 h-3.5 text-[#9A6310]" />
                        <span>
                          2× Family Box · ₹{familyBoxDiscounted}{' '}
                          <span className="line-through opacity-55 font-normal">
                            ₹{familyBoxTotal}
                          </span>
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden">
                <Image
                  src="/products/studio/nutri-elan-lineup.webp"
                  alt="All four Nutri Elan millet and ragi snack packs arranged together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* 4. Compact Brand Film Cinema Banner (Inline Modal!) */}
            <div className="rounded-[2rem] bg-mint-radiant text-[#0F223D] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#0C458F]/15 shadow-sm">
              <div className="max-w-lg">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] block mb-1.5">
                  Crunchy · Tasty · Nutritious
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0C458F]">
                  Watch every recipe come alive in motion.
                </h2>
                <p className="mt-1.5 text-sm text-[#1A3548] font-medium">
                  Play our 60-second Nutri Elan Brand Film right here without leaving the shop.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFilmModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0C458F] text-white text-xs sm:text-sm font-bold hover:bg-[#083269] transition-colors flex-shrink-0 shadow-md"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Brand Film</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Inline Fullscreen Brand Film Modal */}
      <AnimatePresence>
        {filmModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFilmModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Nutri Elan Brand Film"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#041126]/90 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-black ring-1 ring-white/20 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setFilmModalOpen(false)}
                aria-label="Close brand film"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-[#0C458F] flex items-center justify-center backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video w-full">
                <video
                  src="/nutrielan/brand-film.mp4"
                  poster="/products/studio/nutri-elan-lineup.webp"
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
