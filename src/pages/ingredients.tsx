import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PRODUCTS } from '../data/products';
import { Product } from '../types/product';
import {
  ChevronRight,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Leaf,
  RotateCw,
  AlertCircle,
  BarChart3,
  Maximize2,
  X,
} from 'lucide-react';

const MASTER_INGREDIENTS = [
  {
    name: 'Finger Millet (Ragi)',
    benefit:
      'Rich in bio-available calcium, dietary fiber, and bone-building minerals. Featured in Nutri Ragi Mix and Ragi Bhel.',
    category: 'Ancient Grains',
  },
  {
    name: 'Little Millet & Jowar',
    benefit:
      'High-energy, slow-release ancient supergrains packed with micronutrients. Found in Millet Nutri Bar and Choco Millet Nutri Bar.',
    category: 'Ancient Grains',
  },
  {
    name: 'Sun-Ripened Dates & Syrup',
    benefit:
      'Natural sweetness paired with potassium, fiber, and gentle sustained energy — replacing refined white sugar.',
    category: 'Natural Sweeteners',
  },
  {
    name: 'Iron-Rich Jaggery & Honey',
    benefit:
      'Unrefined sugarcane jaggery and pure honey for natural trace minerals and comforting traditional taste.',
    category: 'Natural Sweeteners',
  },
  {
    name: 'Almonds, Cashews & Walnuts',
    benefit:
      'Wholesome plant-based healthy fats and natural protein supporting active focus and healthy childhood growth.',
    category: 'Nuts & Seeds',
  },
  {
    name: 'Pumpkin Seeds & Flax Seeds',
    benefit:
      'Nutrient-dense seeds supplying natural zinc, magnesium, and digestive fiber in every crunchy bite.',
    category: 'Nuts & Seeds',
  },
  {
    name: 'Pure Cocoa Powder & Extract',
    benefit:
      'Rich antioxidant cocoa notes creating a kid-loved velvety chocolate bar without synthetic chocolate flavoring.',
    category: 'Cocoa & Flavor',
  },
  {
    name: 'Toasted Coconut Slices',
    benefit:
      'Crisp coconut slices in Ragi Bhel adding natural crunch, aroma, and wholesome plant fats.',
    category: 'Nuts & Seeds',
  },
];

const CATEGORIES = ['All', 'Ancient Grains', 'Natural Sweeteners', 'Nuts & Seeds', 'Cocoa & Flavor'];

export default function IngredientsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [nutritionBasis, setNutritionBasis] = useState<'serving' | '100g'>('serving');
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    product: Product;
    side: 'front' | 'back';
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxState(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState]);

  const visibleIngredients =
    activeCategory === 'All'
      ? MASTER_INGREDIENTS
      : MASTER_INGREDIENTS.filter((i) => i.category === activeCategory);

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <Head>
        <title>Ingredient &amp; Nutrition Transparency Lab | Nutri Elan Foods</title>
        <meta
          name="description"
          content="Inspect every verbatim Nutri Elan ingredient list, back-of-pack FSSAI label, allergen declaration, and side-by-side nutrition table."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* 1. Signature Royal Cobalt Page Hero */}
        <section className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div
            className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[360px] h-[360px] rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Ingredients</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Every Ingredient Declared.{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">
                Nothing Hidden.
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              We preserve our exact FSSAI-printed packaging ingredient lists and lab-tested
              nutrition tables so parents can trust every single bite with complete peace of mind.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A3D1C2]" />
                0% Maida &amp; Palm Oil
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Leaf className="w-3.5 h-3.5 text-[#FEF4DF]" />
                Whole Ancient Millets &amp; Ragi
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Sparkles className="w-3.5 h-3.5 text-[#A3D1C2]" />
                Lab-Tested Macros
              </span>
            </div>
          </div>

          {/* Smooth Wave Into White Canvas */}
          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]"
            aria-hidden="true"
          >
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

        {/* 2. Filterable Primary Super-Ingredients Matrix */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E3F1FC] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-3">
                    Kitchen-Familiar Goodness
                  </span>
                  <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D]">
                    Our Primary{' '}
                    <span className="text-[#0C458F] font-serif italic font-semibold">
                      Super-Ingredients
                    </span>
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#0C458F] text-white shadow-sm'
                            : 'bg-white text-[#0F223D] border border-[#0C458F]/15 hover:border-[#0C458F] hover:text-[#0C458F]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visibleIngredients.map((item) => (
                  <motion.div
                    key={item.name}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[1.5rem] p-6 border border-[#0C458F]/15 hover:border-[#0C458F]/40 shadow-xs hover:shadow-[0_18px_40px_-24px_rgba(12,69,143,0.25)] transition-all space-y-3"
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F2F8FD] text-[#0C458F] text-[10px] font-mono font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="font-sans text-base font-extrabold text-[#0F223D]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#4A5B72] leading-relaxed">{item.benefit}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 3. Side-by-Side Interactive Nutrition Comparator across all 4 Packs */}
            <div className="bg-gradient-to-br from-[#F2F8FD] via-white to-[#FEF4DF]/60 rounded-[2.25rem] border border-[#0C458F]/15 p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-1">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Side-by-Side Lab Nutrition</span>
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                    Compare All 4 Nutri Elan Packs
                  </h2>
                </div>

                <div className="inline-flex items-center bg-white p-1 rounded-full border border-[#0C458F]/15 shadow-xs self-start">
                  <button
                    type="button"
                    onClick={() => setNutritionBasis('serving')}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      nutritionBasis === 'serving'
                        ? 'bg-[#0C458F] text-white shadow-xs'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    Per Serving
                  </button>
                  <button
                    type="button"
                    onClick={() => setNutritionBasis('100g')}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      nutritionBasis === '100g'
                        ? 'bg-[#0C458F] text-white shadow-xs'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    Per 100g
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto bg-white rounded-2xl border border-[#0C458F]/15">
                <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#0C458F] text-white">
                      <th className="py-3.5 px-5 font-bold">Product</th>
                      <th className="py-3.5 px-4 font-bold">Basis</th>
                      <th className="py-3.5 px-4 font-bold">Energy</th>
                      <th className="py-3.5 px-4 font-bold">Protein</th>
                      <th className="py-3.5 px-4 font-bold">Dietary Fibre</th>
                      <th className="py-3.5 px-4 font-bold">Added Sugar</th>
                      <th className="py-3.5 px-4 font-bold">Sodium</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0C458F]/10">
                    {PRODUCTS.map((p) => {
                      const n =
                        nutritionBasis === 'serving' && p.nutritionPerServing
                          ? p.nutritionPerServing
                          : p.nutrition;
                      return (
                        <tr key={p.id} className="hover:bg-[#F5FAFE] transition-colors">
                          <td className="py-3.5 px-5">
                            <Link
                              href={`/products/${p.slug}`}
                              className="flex items-center gap-3 group"
                            >
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                                <Image
                                  src={p.primaryImage}
                                  alt={p.name}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              </div>
                              <span className="font-bold text-[#0F223D] group-hover:text-[#0C458F]">
                                {p.name}
                              </span>
                            </Link>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-[#4A5B72]">
                            {n.servingSize}
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-[#0F223D]">
                            {n.energyKcal} kcal
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-[#176440]">
                            {n.proteinG}g
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-[#0C458F]">
                            {n.dietaryFibreG}g
                          </td>
                          <td className="py-3.5 px-4 font-mono font-semibold text-[#4A5B72]">
                            {n.addedSugarsG}g
                          </td>
                          <td className="py-3.5 px-4 font-mono text-[#4A5B72]">
                            {n.sodiumMg} mg
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4. Verbatim Packaging Declarations + Flippable Front/Back Pack PNG Cards */}
            <div className="space-y-8">
              <div>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E6F6F0] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#176440] mb-3">
                  Official Printed Labels
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D]">
                  Verbatim Packaging{' '}
                  <span className="text-[#0C458F] font-serif italic font-semibold">
                    Declarations
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {PRODUCTS.map((product) => {
                  const showBack = !!flippedMap[product.id];
                  const backImg = product.galleryImages[1] || product.primaryImage;
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-xs hover:shadow-[0_22px_50px_-24px_rgba(12,69,143,0.22)] transition-all space-y-5"
                    >
                      <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                        {/* Flippable & Click-to-Zoom Official Pack Cutout */}
                        <div className="flex flex-col items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                product,
                                side: showBack ? 'back' : 'front',
                              })
                            }
                            aria-label={`Zoom ${product.name} ${showBack ? 'back label' : 'studio photo'}`}
                            className="group relative w-32 h-32 rounded-2xl overflow-hidden bg-gradient-to-b from-[#F2F8FD] to-[#FEF4DF] border border-[#0C458F]/10 focus:outline-none focus:ring-2 focus:ring-[#0C458F]"
                          >
                            <Image
                              src={showBack ? backImg : product.primaryImage}
                              alt={`${product.name} ${showBack ? 'back label' : 'studio photo'}`}
                              fill
                              sizes="128px"
                              className={
                                showBack
                                  ? 'object-contain p-2 drop-shadow-sm transition-transform duration-300 group-hover:scale-105'
                                  : 'object-cover transition-transform duration-300 group-hover:scale-105'
                              }
                            />
                            <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-white/95 text-[#0C458F] shadow-sm flex items-center justify-center opacity-90 group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                              <Maximize2 className="w-3 h-3" />
                            </span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleFlip(product.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E3F1FC] hover:bg-[#0C458F] text-[#0C458F] hover:text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>{showBack ? 'Front' : 'Label'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  product,
                                  side: 'back',
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF4DF] hover:bg-[#0C458F] text-[#9A6310] hover:text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors"
                            >
                              <Maximize2 className="w-2.5 h-2.5" />
                              <span>Zoom</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
                          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F]">
                              {product.category}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#0C458F] bg-[#F2F8FD] px-3 py-1 rounded-full border border-[#0C458F]/15">
                              ₹{product.mrp} · {product.netQty}
                            </span>
                          </div>
                          <h3 className="font-sans text-xl font-extrabold text-[#0F223D]">
                            {product.name}
                          </h3>
                          <p className="text-[11px] font-mono text-[#4A5B72]">
                            FSSAI Lic: {product.fssaiNumber}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-[#F5F9FD] rounded-2xl border border-[#0C458F]/10 space-y-1.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0C458F] block">
                          Verbatim Ingredients Declaration
                        </span>
                        <p className="text-xs font-mono text-[#0F223D] leading-relaxed">
                          {product.rawIngredientsText}
                        </p>
                      </div>

                      <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FEF4DF]/70 border border-[#F7D081]/70 text-xs text-[#0F223D]">
                        <AlertCircle className="w-4 h-4 text-[#9A6310] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Allergen Info: </span>
                          <span className="text-[#4A5B72]">{product.allergens.join(' ')}</span>
                        </div>
                      </div>

                      <div className="pt-1 flex items-center justify-between">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269]"
                        >
                          <span>Inspect Full Product &amp; Video</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fullscreen High-Res FSSAI Packaging Label Lightbox */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxState(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxState.product.name} Packaging Label Inspector`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#041126]/90 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-white/20"
            >
              <div className="px-6 py-4 bg-[#F2F8FD] border-b border-[#0C458F]/10 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0C458F] font-bold block">
                    FSSAI Lic: {lightboxState.product.fssaiNumber}
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#0F223D] truncate">
                    {lightboxState.product.name} —{' '}
                    {lightboxState.side === 'back' ? 'Back Nutrition Label' : 'Studio Front Pack'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxState(null)}
                  aria-label="Close label inspector"
                  className="w-9 h-9 rounded-full bg-white border border-[#0C458F]/15 text-[#0F223D] hover:bg-[#0C458F] hover:text-white flex items-center justify-center flex-shrink-0 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-square w-full max-h-[68vh] bg-gradient-to-b from-[#F5FAFE] to-[#FEF8EB] flex items-center justify-center">
                <Image
                  src={
                    lightboxState.side === 'back'
                      ? lightboxState.product.galleryImages[1] ||
                        lightboxState.product.primaryImage
                      : lightboxState.product.primaryImage
                  }
                  alt={`${lightboxState.product.name} ${lightboxState.side}`}
                  fill
                  sizes="(max-width: 768px) 95vw, 680px"
                  className={
                    lightboxState.side === 'back'
                      ? 'object-contain p-5'
                      : 'object-cover'
                  }
                />
              </div>

              <div className="px-6 py-4 bg-white border-t border-[#0C458F]/10 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F2F8FD] border border-[#0C458F]/10">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => (prev ? { ...prev, side: 'front' } : null))
                    }
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      lightboxState.side === 'front'
                        ? 'bg-[#0C458F] text-white'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    Studio Front
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => (prev ? { ...prev, side: 'back' } : null))
                    }
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      lightboxState.side === 'back'
                        ? 'bg-[#0C458F] text-white'
                        : 'text-[#4A5B72] hover:text-[#0C458F]'
                    }`}
                  >
                    Back FSSAI Label
                  </button>
                </div>

                <Link
                  href={`/products/${lightboxState.product.slug}`}
                  onClick={() => setLightboxState(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:underline"
                >
                  <span>Shop {lightboxState.product.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
