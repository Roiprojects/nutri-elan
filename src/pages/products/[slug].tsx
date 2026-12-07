import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { GetServerSideProps } from 'next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProductGallery } from '../../components/products/ProductGallery';
import { ProductCard } from '../../components/products/ProductCard';
import { PRODUCTS, getProductBySlug } from '../../data/products';
import { readDatabase } from '../../lib/db';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  Star,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Plus,
  Minus,
  Sparkles,
  Truck,
  RotateCcw,
  Check,
  Zap,
  AlertCircle,
  Heart,
} from 'lucide-react';

interface ProductPageProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailPage({ product, relatedProducts }: ProductPageProps) {
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [addedPulse, setAddedPulse] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'nutrition' | 'preparation' | 'details'>(
    'ingredients'
  );

  useEffect(() => {
    setQuantity(1);
    setActiveTab('ingredients');
  }, [product?.id]);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!product) return null;

  const serving = product.nutritionPerServing || product.nutrition;

  const handleAddToBag = () => {
    if (!addToCart(product, quantity)) return;
    setAddedPulse(true);
    setTimeout(() => setAddedPulse(false), 1600);
  };

  const handleBuyNow = () => {
    if (!addToCart(product, quantity, { silent: true })) return;
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const saved = isSaved(product.id);
  const lineTotal = product.mrp * quantity;
  const packPresets = [
    { qty: 1, label: 'Single Pack', badge: null },
    { qty: 3, label: 'Pack of 3', badge: 'Tiffin Week' },
    { qty: 6, label: 'Pack of 6', badge: 'Popular' },
    { qty: 10, label: 'Pack of 10', badge: 'Family Value' },
  ];

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: `https://nutri-elan.vercel.app${product.primaryImage}`,
    brand: { '@type': 'Brand', name: 'Nutri Elan' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.mrp,
      availability: 'https://schema.org/InStock',
      url: `https://nutri-elan.vercel.app/products/${product.slug}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <Head>
        <title>{`${product.name} (₹${product.mrp}) | Nutri Elan`}</title>
        <meta name="description" content={product.shortDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.name} — ₹${product.mrp} | Nutri Elan`} />
        <meta property="og:description" content={product.shortDescription} />
        <meta
          property="og:image"
          content={`https://nutri-elan.vercel.app${product.primaryImage}`}
        />
        <meta
          name="twitter:image"
          content={`https://nutri-elan.vercel.app${product.primaryImage}`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* Compact Light-Blue Breadcrumb Header Strip */}
        <section className="relative pt-32 sm:pt-36 pb-8 bg-gradient-to-r from-[#DCEEFB] via-[#EAF5FE] to-[#F3F9FF] text-[#0E2A47] border-b border-[#B9DCFA] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#2B4C6F]"
            >
              <Link href="/" className="hover:text-[#1565C0] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <Link href="/shop" className="hover:text-[#1565C0] transition-colors">
                Products
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-[#1565C0] font-bold">{product.name}</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#9CCBF7] text-[11px] font-mono font-semibold text-[#1565C0] shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
              FSSAI Lic: {product.fssaiNumber}
            </span>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {/* Main Product Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Official Pack PNG & Studio Product Video Gallery */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <ProductGallery
                images={product.galleryImages}
                productName={product.name}
                product={product}
              />
            </div>

            {/* Right: Flagship Purchase Panel */}
            <div className="lg:col-span-6 space-y-6">
              {/* Category, Weight & Stock Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 bg-[#0C458F] text-white text-[11px] font-mono font-bold rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="px-3.5 py-1 bg-[#FEF4DF] text-[#9A6310] border border-[#F7D081]/70 text-[11px] font-mono font-bold rounded-full">
                  Net Wt: {product.netQty}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#E6F6F0] text-[#176440] text-xs font-bold rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h1 className="editorial-display text-3xl sm:text-4xl lg:text-5xl text-[#061836] leading-[1.06]">
                  {product.name}
                </h1>
                <p className="text-sm font-semibold text-[#0C458F] mt-2">{product.tagline}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2.5">
                <div className="flex items-center text-[#E59A2E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-[#0F223D]">
                  {product.rating.toFixed(1)} / 5.0
                </span>
                <span className="text-xs text-[#4A5B72]">
                  ({product.reviewCount} verified family reviews)
                </span>
              </div>

              {/* Luminous Price Card */}
              <div className="p-5 bg-gradient-to-r from-[#F2F8FD] to-[#FEF7E8] rounded-2xl border border-[#0C458F]/15 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#4A5B72] block">
                    Maximum Retail Price
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#0C458F]">
                      ₹{product.mrp}
                    </span>
                    <span className="text-xs text-[#4A5B72]">(Incl. of all taxes)</span>
                  </div>
                </div>
                <div className="text-left sm:text-right space-y-0.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#176440]">
                    <Truck className="w-3.5 h-3.5" />
                    Shiprocket PIN-Code Delivery
                  </span>
                  <span className="block text-[11px] font-mono text-[#4A5B72]">
                    Dispatched in 3–4 Days · Bengaluru
                  </span>
                </div>
              </div>

              {/* Per-Serving Macro Snapshot Strip */}
              <div className="grid grid-cols-4 gap-2.5">
                <div className="rounded-2xl bg-white border border-[#0C458F]/15 p-3 text-center shadow-xs">
                  <span className="text-[10px] font-mono uppercase text-[#4A5B72] block">
                    Energy
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-[#0C458F]">
                    {serving.energyKcal}
                  </span>
                  <span className="text-[10px] text-[#4A5B72] block">kcal</span>
                </div>
                <div className="rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/60 p-3 text-center">
                  <span className="text-[10px] font-mono uppercase text-[#176440] block">
                    Protein
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-[#176440]">
                    {serving.proteinG}g
                  </span>
                  <span className="text-[10px] text-[#176440]/80 block">
                    per {serving.servingSize}
                  </span>
                </div>
                <div className="rounded-2xl bg-[#FEF4DF] border border-[#F7D081]/70 p-3 text-center">
                  <span className="text-[10px] font-mono uppercase text-[#9A6310] block">
                    Fibre
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-[#9A6310]">
                    {serving.dietaryFibreG}g
                  </span>
                  <span className="text-[10px] text-[#9A6310]/80 block">natural</span>
                </div>
                <div className="rounded-2xl bg-[#F2F8FD] border border-[#0C458F]/15 p-3 text-center">
                  <span className="text-[10px] font-mono uppercase text-[#0C458F] block">
                    Maida
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-[#0C458F]">
                    0%
                  </span>
                  <span className="text-[10px] text-[#4A5B72] block">whole grain</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#2D415B] leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#0C458F]/10 text-xs font-semibold text-[#0F223D]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#E59A2E] flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Quick Pack Quantity Presets + Stepper + Add to Bag + Buy Now */}
              <div className="pt-5 border-t border-[#0C458F]/15 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                      Select Pack Quantity
                    </span>
                    {lineTotal >= 399 ? (
                      <span className="text-[11px] font-bold text-[#176440]">
                        Unlocks 10% OFF with code DASARA10
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#4A5B72]">
                        Add ₹{399 - lineTotal} more for 10% OFF (DASARA10)
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {packPresets.map((preset) => {
                      const active = quantity === preset.qty;
                      return (
                        <button
                          key={preset.qty}
                          type="button"
                          onClick={() => setQuantity(preset.qty)}
                          className={`relative rounded-2xl px-3 py-2.5 text-left border transition-all ${
                            active
                              ? 'bg-[#0C458F] border-[#0C458F] text-white shadow-sm'
                              : 'bg-white border-[#0C458F]/15 text-[#0F223D] hover:border-[#0C458F]/45 hover:bg-[#F5F9FD]'
                          }`}
                        >
                          {preset.badge && (
                            <span
                              className={`inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full mb-1 ${
                                active
                                  ? 'bg-[#FEF4DF] text-[#0C458F]'
                                  : 'bg-[#E3F1FC] text-[#0C458F]'
                              }`}
                            >
                              {preset.badge}
                            </span>
                          )}
                          <span className="block text-xs font-extrabold leading-tight">
                            {preset.label}
                          </span>
                          <span
                            className={`block font-mono text-[11px] mt-0.5 ${
                              active ? 'text-[#DCEBFA]' : 'text-[#4A5B72]'
                            }`}
                          >
                            ₹{product.mrp * preset.qty}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="flex items-center justify-between sm:justify-center gap-3">
                    <div className="flex items-center justify-center border border-[#0C458F]/20 rounded-full bg-white px-2 py-1.5 shadow-xs flex-1 sm:flex-initial">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 sm:w-10 text-center font-mono font-extrabold text-[#0F223D] text-sm">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                      className={`sm:hidden w-12 h-12 flex-shrink-0 rounded-full border flex items-center justify-center transition-all ${
                        saved
                          ? 'bg-[#FFF0F0] border-[#E5484D]/35 text-[#E5484D]'
                          : 'bg-white border-[#0C458F]/20 text-[#4A5B72] hover:text-[#E5484D] hover:border-[#E5484D]/35'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:flex sm:flex-1 items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handleAddToBag}
                      className={`btn-shimmer flex-1 py-3.5 sm:py-4 px-4 sm:px-7 text-xs sm:text-sm font-bold rounded-full shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
                        addedPulse
                          ? 'bg-[#2E9E52] text-white'
                          : 'bg-[#0C458F] hover:bg-[#083269] text-white'
                      }`}
                    >
                      {addedPulse ? (
                        <>
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add · ₹{product.mrp * quantity}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="py-3.5 sm:py-4 px-4 sm:px-6 rounded-full bg-[#FEF4DF] hover:bg-[#FDE7BA] text-[#0F223D] border border-[#E59A2E]/40 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Zap className="w-4 h-4 text-[#E59A2E]" />
                      <span>Buy Now</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`hidden sm:flex w-14 h-14 flex-shrink-0 rounded-full border items-center justify-center transition-all ${
                      saved
                        ? 'bg-[#FFF0F0] border-[#E5484D]/35 text-[#E5484D]'
                        : 'bg-white border-[#0C458F]/20 text-[#4A5B72] hover:text-[#E5484D] hover:border-[#E5484D]/35'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Delivery & Guarantee */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#4A5B72]">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#0C458F]" />
                    <span>Dispatched within 3–4 days from Bengaluru</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-[#2E9E52]" />
                    <span>48-hr Damaged/Wrong Pack Guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Tabs: Ingredients, Verified Nutrition Table, Preparation & Packaging */}
          <div className="mt-16 sm:mt-20 bg-white rounded-[2rem] border border-[#0C458F]/15 p-6 sm:p-10 shadow-[0_24px_60px_-30px_rgba(12,69,143,0.2)]">
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#0C458F]/10 pb-5 mb-8">
              <button
                type="button"
                onClick={() => setActiveTab('ingredients')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'ingredients'
                    ? 'bg-[#0C458F] text-white shadow-sm'
                    : 'bg-[#F2F8FD] text-[#0F223D] hover:bg-[#E3F1FC] hover:text-[#0C458F]'
                }`}
              >
                Ingredients &amp; Allergens
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('nutrition')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'nutrition'
                    ? 'bg-[#0C458F] text-white shadow-sm'
                    : 'bg-[#F2F8FD] text-[#0F223D] hover:bg-[#E3F1FC] hover:text-[#0C458F]'
                }`}
              >
                Verified Nutritional Table
              </button>

              {product.preparation && (
                <button
                  type="button"
                  onClick={() => setActiveTab('preparation')}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'preparation'
                      ? 'bg-[#0C458F] text-white shadow-sm'
                      : 'bg-[#F2F8FD] text-[#0F223D] hover:bg-[#E3F1FC] hover:text-[#0C458F]'
                  }`}
                >
                  Preparation Method
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'details'
                    ? 'bg-[#0C458F] text-white shadow-sm'
                    : 'bg-[#F2F8FD] text-[#0F223D] hover:bg-[#E3F1FC] hover:text-[#0C458F]'
                }`}
              >
                Packaging &amp; Manufacturer
              </button>
            </div>

            {activeTab === 'ingredients' && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-sans text-lg font-extrabold text-[#0F223D] mb-3">
                    Ingredients List (Verbatim Packaging Declaration)
                  </h2>
                  <p className="text-sm text-[#0F223D] font-mono bg-[#F2F8FD] p-5 rounded-2xl border border-[#0C458F]/15 leading-relaxed">
                    {product.rawIngredientsText}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {product.ingredients.map((ing) => (
                    <div
                      key={ing}
                      className="px-3.5 py-2.5 bg-[#F7FAFE] rounded-xl text-xs font-bold text-[#0F223D] capitalize border border-[#0C458F]/10"
                    >
                      {ing}
                    </div>
                  ))}
                </div>

                {product.allergens.length > 0 && (
                  <div className="p-4 bg-[#FEF4DF]/80 rounded-2xl border border-[#F7D081]/80 flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-[#9A6310] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-extrabold text-[#0F223D] block mb-0.5">
                        Allergen Advice
                      </span>
                      <p className="text-xs text-[#4A5B72]">{product.allergens.join(' ')}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-sans text-lg font-extrabold text-[#0F223D]">
                    Nutritional Information (Lab Verified per Packaging)
                  </h2>
                  <span className="text-xs text-[#0C458F] font-mono font-bold bg-[#E3F1FC] px-3 py-1 rounded-full">
                    Base: {product.nutrition.servingSize}
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#0C458F]/15">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#0C458F] text-white">
                        <th className="py-3.5 px-5 font-bold">Nutritional Parameter</th>
                        <th className="py-3.5 px-4 font-bold">Per 100g</th>
                        {product.nutritionPerServing && (
                          <th className="py-3.5 px-4 font-bold">
                            Per Serving ({product.nutritionPerServing.servingSize})
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0C458F]/10 text-[#0F223D]">
                      {[
                        ['Energy (Kcal)', product.nutrition.energyKcal, product.nutritionPerServing?.energyKcal, false],
                        ['Protein (g)', product.nutrition.proteinG, product.nutritionPerServing?.proteinG, false],
                        ['Carbohydrates (g)', product.nutrition.carbsG, product.nutritionPerServing?.carbsG, false],
                        ['Total Sugars (g)', product.nutrition.totalSugarsG, product.nutritionPerServing?.totalSugarsG, true],
                        ['Added Sugar (g)', product.nutrition.addedSugarsG, product.nutritionPerServing?.addedSugarsG, true],
                        ['Dietary Fibre (g)', product.nutrition.dietaryFibreG, product.nutritionPerServing?.dietaryFibreG, false],
                        ['Total Fat (g)', product.nutrition.totalFatG, product.nutritionPerServing?.totalFatG, false],
                        ['Saturated Fat (g)', product.nutrition.saturatedFatG, product.nutritionPerServing?.saturatedFatG, true],
                        ['Trans Fat (g)', product.nutrition.transFatG, product.nutritionPerServing?.transFatG, true],
                        ['Cholesterol (mg)', product.nutrition.cholesterolMg, product.nutritionPerServing?.cholesterolMg, false],
                        ['Sodium (mg)', product.nutrition.sodiumMg, product.nutritionPerServing?.sodiumMg, false],
                      ].map(([label, per100, perServ, isSub]) => (
                        <tr key={String(label)} className="hover:bg-[#F5FAFE]">
                          <td
                            className={`py-3 px-5 ${
                              isSub ? 'pl-9 text-[#4A5B72]' : 'font-semibold text-[#0F223D]'
                            }`}
                          >
                            {label}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-[#0C458F]">{per100}</td>
                          {product.nutritionPerServing && (
                            <td className="py-3 px-4 font-mono font-semibold text-[#0F223D]">
                              {perServ}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'preparation' && product.preparation && (
              <div className="space-y-5">
                <h2 className="font-sans text-lg font-extrabold text-[#0F223D]">
                  Simple 3-Step Preparation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {product.preparation.map((step, idx) => (
                    <div
                      key={step}
                      className="p-6 bg-[#F2F8FD] rounded-2xl border border-[#0C458F]/15 space-y-3"
                    >
                      <span className="w-9 h-9 rounded-full bg-[#0C458F] text-white flex items-center justify-center text-xs font-mono font-bold">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-[#0F223D] leading-relaxed font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="space-y-5 text-xs sm:text-sm text-[#0F223D]">
                <h2 className="font-sans text-lg font-extrabold text-[#0F223D]">
                  Verified Manufacturing &amp; Statutory Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#F2F8FD] p-6 rounded-2xl border border-[#0C458F]/15">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] block">
                      Manufactured By
                    </span>
                    <p className="leading-relaxed text-[#2D415B]">{product.manufacturer}</p>
                    <span className="font-mono text-xs text-[#0C458F] font-bold block pt-1">
                      FSSAI Lic No: {product.fssaiNumber}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] block">
                      Marketed &amp; Sold By
                    </span>
                    <p className="leading-relaxed text-[#2D415B]">{product.marketingBy}</p>
                    <span className="font-mono text-xs text-[#0C458F] font-bold block pt-1">
                      FSSAI Lic No: {product.marketingFssai}
                    </span>
                    <p className="pt-1 font-semibold text-[#0F223D]">
                      Customer Care:{' '}
                      <span className="font-mono text-[#0C458F]">
                        {product.customerCare}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <div className="text-center mb-10">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F]">
                  Complete Your Pantry
                </span>
                <h2 className="mt-2 font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D]">
                  You May Also{' '}
                  <span className="text-[#0C458F] font-serif italic font-semibold">Love</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                {relatedProducts.map((rel, idx) => (
                  <ProductCard key={rel.id} product={rel} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Floating Bottom Quick-Buy Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-[72px] lg:bottom-4 inset-x-0 z-30 px-3 sm:px-4 pointer-events-none flex justify-center"
          >
            <div className="pointer-events-auto w-full max-w-3xl rounded-full bg-white/95 backdrop-blur-xl border border-[#0C458F]/20 shadow-[0_22px_55px_rgba(12,69,143,0.28)] px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-[#F2F8FD] border border-[#0C458F]/10 flex-shrink-0">
                  <Image
                    src={product.primaryImage}
                    alt={product.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold text-[#0F223D] truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] font-mono font-bold text-[#0C458F]">
                    ₹{product.mrp} · {product.netQty}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="hidden sm:inline-flex px-4 py-2.5 rounded-full bg-[#FEF4DF] hover:bg-[#FDE7BA] text-[#0F223D] border border-[#E59A2E]/40 text-xs font-bold items-center gap-1 transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 text-[#E59A2E]" />
                  <span>Buy Now</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className={`btn-shimmer px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors ${
                    addedPulse
                      ? 'bg-[#2E9E52] text-white'
                      : 'bg-[#0C458F] hover:bg-[#083269] text-white'
                  }`}
                >
                  {addedPulse ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add · ₹{product.mrp * quantity}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const slug = String(params?.slug || '');
  let allProducts: Product[] = PRODUCTS;
  try {
    const db = await readDatabase();
    if (Array.isArray(db.products) && db.products.length > 0) {
      allProducts = db.products;
    }
  } catch {
    // Fall back to static catalog if storage read fails
  }

  const product =
    allProducts.find((p) => p.slug === slug) || getProductBySlug(slug);

  if (!product) {
    return { notFound: true };
  }

  const relatedProducts = allProducts.filter((p) => p.slug !== slug).slice(0, 3);

  return {
    props: {
      product,
      relatedProducts,
    },
  };
};
