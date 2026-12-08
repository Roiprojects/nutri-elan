import React, { useState, useMemo, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { useStorefront } from '../context/StorefrontContext';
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
  Coffee,
  MessageCircle,
} from 'lucide-react';

export default function ShopPage() {
  const { products: liveProducts, settings } = useStorefront();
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

  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(liveProducts.map((p) => p.category)));
    return [
      { label: 'All Packs', value: 'All', count: liveProducts.length },
      ...uniqueCats.map((cat) => ({
        label: cat,
        value: cat,
        count: liveProducts.filter((p) => p.category === cat).length,
      })),
    ];
  }, [liveProducts]);

  const filteredProducts = useMemo(() => {
    return liveProducts
      .filter((p) => selectedCategory === 'All' || p.category === selectedCategory)
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.mrp - b.mrp;
        if (sortBy === 'price-high') return b.mrp - a.mrp;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [liveProducts, selectedCategory, sortBy]);

  const inStockBundle = useMemo(
    () => liveProducts.filter((p) => p.inStock).slice(0, 4),
    [liveProducts]
  );
  const healthMixProducts = useMemo(
    () =>
      liveProducts.filter((p) => {
        const c = p.category.toLowerCase();
        return c.includes('mix') || c.includes('drink') || c.includes('porridge');
      }),
    [liveProducts]
  );
  const waDigits = (settings.whatsappNumber || '919972387879').replace(/\D/g, '');
  const singleBundleTotal = inStockBundle.reduce((sum, p) => sum + p.mrp, 0);
  const familyBoxTotal = singleBundleTotal * 2;
  const familyBoxDiscounted = familyBoxTotal - Math.round(familyBoxTotal * 0.1);

  const handleQuickAdd = (product: (typeof liveProducts)[number]) => {
    if (!product.inStock) return;
    if (!addToCart(product, 1)) return;
    setAddedId(product.id);
    setTimeout(() => setAddedId((prev) => (prev === product.id ? null : prev)), 1600);
  };

  const handleAddSingleBundle = () => {
    if (!addBundle(inStockBundle, 1, { label: `${inStockBundle.length}-Pack Taster Box (1× Each)` })) return;
    setBundleAdded('single');
    setTimeout(() => setBundleAdded(null), 1800);
  };

  const handleAddFamilyBundle = () => {
    if (!addBundle(inStockBundle, 2, { label: `${inStockBundle.length * 2}-Pack Family Box (2× Each)` })) return;
    applyCoupon(settings.announcementPromoCode || 'DASARA10');
    setBundleAdded('family');
    setTimeout(() => setBundleAdded(null), 1800);
  };

  return (
    <>
      <Head>
        <title>Products | Nutri Elan Foods — Millet Snacks &amp; Health Drink Mixes</title>
        <meta
          name="description"
          content="Shop Nutri Elan Foods zero-maida millet nutri bars, sprouted ragi health drink & porridge mix, and crispy ragi bhel — click any pack for full ingredients & nutrition."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-white min-h-screen">
        {/* 1. Luminous Sky-Blue Page Header */}
        <section className="relative pt-32 sm:pt-36 pb-14 sm:pb-16 bg-gradient-to-br from-[#D8ECFD] via-[#E8F4FE] to-[#F4FAFF] text-[#0E2A47] overflow-hidden border-b border-[#B9DCFA]">
          <div
            className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full pointer-events-none opacity-70 blur-3xl"
            style={{ background: 'radial-gradient(circle, #B6DCFC 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full pointer-events-none opacity-65 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)' }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#2B4C6F] mb-4"
            >
              <Link href="/" className="hover:text-[#1565C0] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-[#1565C0] font-bold">Products</span>
            </nav>

            <h1 className="editorial-display text-4xl sm:text-5xl lg:text-6xl text-[#0E2A47]">
              The Nutri Elan{' '}
              <span className="italic font-normal text-[#1565C0]">Collection</span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-[#2B4C6F] max-w-2xl mx-auto leading-relaxed">
              Four honest, zero-maida recipes crafted by two mothers in Bengaluru. Hover any pack
              to watch its studio film, or inspect the verified FSSAI nutrition label.
            </p>

            {/* Clean Light-Blue Offer & Free Shipping Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#9CCBF7] text-[#1565C0] font-bold shadow-2xs">
                <Tag className="w-3.5 h-3.5" />
                <span>Code DASARA10: 10% OFF ₹399+</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#9CCBF7] text-[#0E2A47] font-semibold shadow-2xs">
                <Truck className="w-3.5 h-3.5 text-[#1565C0]" />
                <span>Shiprocket PIN Delivery · 3–4 Days Dispatch</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#9CCBF7] text-[#0E2A47] font-semibold shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                <span>100% Natural · FSSAI Certified</span>
              </span>
            </div>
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
                            unoptimized={product.primaryImage.startsWith('data:')}
                            sizes="(max-width: 768px) 100vw, 340px"
                            className={`object-cover hover:scale-105 transition-transform duration-500 ${
                              !product.inStock ? 'grayscale opacity-75' : ''
                            }`}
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
                              disabled={!product.inStock}
                              onClick={() => handleQuickAdd(product)}
                              className={`inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-bold transition-all shadow-sm ${
                                !product.inStock
                                  ? 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                                  : isAdded
                                  ? 'bg-[#2E9E52] text-white'
                                  : 'bg-[#0C458F] text-white hover:bg-[#083269]'
                              }`}
                            >
                              {!product.inStock ? (
                                <span>Out of Stock</span>
                              ) : isAdded ? (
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

            {/* 2.5 Dedicated Powder-Based Health Drink & Porridge Mixes Spotlight */}
            {healthMixProducts.length > 0 && (
              <div className="rounded-[2.25rem] bg-gradient-to-br from-[#FFFDF7] via-[#FFFFFF] to-[#EDF7F2] border border-[#CBE4FC] shadow-[0_24px_65px_-28px_rgba(21,101,192,0.18)] p-6 sm:p-10 space-y-7">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCEEFB] pb-5">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ECF9F2] border border-[#BBE5CE] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1E6B47]">
                      <Coffee className="w-3.5 h-3.5" />
                      <span>Powder-Based Health Drink &amp; Porridge Mixes</span>
                    </span>
                    <h2 className="editorial-display text-2xl sm:text-4xl text-[#0E2A47] leading-tight">
                      Wholesome daily{' '}
                      <span className="italic font-normal text-[#1565C0]">
                        powder mixes
                      </span>{' '}
                      — ready in 5 minutes.
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A647E] leading-relaxed">
                      Crafted in small batches in Bengaluru using sprouted ragi, roasted lentils,
                      nuts &amp; seeds — zero maida, zero maltodextrin, zero refined sugar.
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                      'Hi Nutri Elan Foods! Please share updates on your powder-based health drink mixes.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#ECF9F2] hover:bg-[#2E9E52] border border-[#BBE5CE] text-[#1E6B47] hover:text-white text-xs font-bold transition-colors self-start md:self-auto flex-shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Ask About New Health Mix Flavors</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {healthMixProducts.map((mix) => {
                    const isAdded = addedId === mix.id;
                    return (
                      <div
                        key={mix.id}
                        className="rounded-3xl bg-white border border-[#DCEEFB] p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start shadow-sm hover:shadow-md transition-shadow"
                      >
                        <Link
                          href={`/products/${mix.slug}`}
                          className="relative w-full sm:w-40 aspect-square rounded-2xl overflow-hidden bg-[#F4FAFF] border border-[#DCEEFB] flex-shrink-0"
                        >
                          <Image
                            src={mix.primaryImage}
                            alt={mix.name}
                            fill
                            unoptimized={mix.primaryImage.startsWith('data:')}
                            sizes="(max-width: 640px) 100vw, 160px"
                            className="object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#1565C0] block">
                                {mix.category} · {mix.netQty}
                              </span>
                              <Link href={`/products/${mix.slug}`}>
                                <h3 className="font-sans text-lg font-extrabold text-[#0E2A47] hover:text-[#1565C0] transition-colors">
                                  {mix.name}
                                </h3>
                              </Link>
                            </div>
                            <span className="font-mono text-xl font-extrabold text-[#1565C0] flex-shrink-0">
                              ₹{mix.mrp}
                            </span>
                          </div>

                          <p className="text-xs text-[#4A647E] leading-relaxed">
                            {mix.shortDescription}
                          </p>

                          <div className="flex flex-wrap gap-1.5 text-[10px] font-mono font-bold">
                            <span className="px-2.5 py-1 rounded-full bg-[#F4FAFF] text-[#1565C0] border border-[#DCEEFB]">
                              {mix.nutrition.proteinG}g Protein / 100g
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-[#ECF9F2] text-[#1E6B47] border border-[#BBE5CE]">
                              {mix.nutrition.dietaryFibreG}g Fibre
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-[#FFFDF2] text-[#9A6310] border border-[#F1DDA8]">
                              {mix.nutrition.addedSugarsG}g Added Sugar
                            </span>
                          </div>

                          {mix.preparation && mix.preparation.length > 0 && (
                            <div className="rounded-2xl bg-[#F7FBFF] border border-[#E6F2FC] p-3 space-y-1 text-[11px] text-[#2B4C6F]">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1565C0] block">
                                Quick Preparation
                              </span>
                              {mix.preparation.slice(0, 3).map((step, i) => (
                                <p key={i} className="leading-snug">
                                  {step}
                                </p>
                              ))}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <button
                              type="button"
                              disabled={!mix.inStock}
                              onClick={() => handleQuickAdd(mix)}
                              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                                !mix.inStock
                                  ? 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                                  : isAdded
                                  ? 'bg-[#2E9E52] text-white'
                                  : 'bg-[#1565C0] hover:bg-[#0C458F] text-white shadow-sm'
                              }`}
                            >
                              {!mix.inStock ? (
                                <span>Out of Stock</span>
                              ) : isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Add to Bag</span>
                                </>
                              )}
                            </button>
                            <Link
                              href={`/products/${mix.slug}`}
                              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full border border-[#CBE4FC] hover:bg-[#F2F8FE] text-[#1565C0] text-xs font-bold transition-colors"
                            >
                              <span>Full Label</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Balanced Companion Card While Expanding Health Drink Mix Range (Auto-replaces once 2nd mix is added in Admin!) */}
                  {healthMixProducts.length === 1 && (
                    <div className="rounded-3xl bg-gradient-to-br from-[#0A254D] via-[#114285] to-[#1C71D4] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden shadow-md">
                      <div
                        aria-hidden="true"
                        className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-35 pointer-events-none"
                        style={{
                          background: 'radial-gradient(circle, #82C1FA 0%, transparent 70%)',
                        }}
                      />
                      <div className="relative z-10 space-y-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#FEF4DF]">
                          <Sparkles className="w-3 h-3" />
                          <span>Expanding Our Kitchen Lineup</span>
                        </span>
                        <h3 className="editorial-display text-2xl sm:text-3xl text-white leading-tight">
                          More powder health drink mixes{' '}
                          <span className="italic font-normal text-[#FEF4DF]">on the way.</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-[#D6EBFE] leading-relaxed">
                          We are crafting new daily health drink powders made with sprouted millets,
                          roasted nuts &amp; natural spices — zero maltodextrin, zero refined sugar,
                          zero artificial flavors.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[11px] text-[#E3F2FD]">
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
                            <Check className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                            <span>0% Maida &amp; Maltodextrin</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
                            <Check className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                            <span>Mixes in Warm Milk or Water</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
                            <Check className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                            <span>Small-Batch Bengaluru Craft</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
                            <Check className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                            <span>Kid &amp; Family Friendly</span>
                          </div>
                        </div>
                      </div>
                      <div className="relative z-10 pt-2">
                        <a
                          href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                            'Hi Nutri Elan Foods! Please notify me when your new powder-based health drink mixes launch.'
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FEF4DF] hover:bg-white text-[#0E2A47] text-xs font-extrabold shadow-sm transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#1565C0]" />
                          <span>Get Early Launch Updates on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. Signature 1-Click "Try All 4 Packs" Family Taster Bundle Spotlight */}
            <div className="mt-6 rounded-[2.25rem] overflow-hidden bg-gradient-to-br from-[#D8ECFD] via-[#EAF5FE] to-[#F5FAFF] border border-[#9CCBF7] shadow-[0_24px_65px_-28px_rgba(21,101,192,0.2)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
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
                  disablePictureInPicture
                  disableRemotePlayback
                  controlsList="nodownload nopictureinpicture"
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
