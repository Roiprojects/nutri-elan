import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, RotateCw } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

const TAB_MAP = [
  { id: 'choco-millet-nutri-bar', label: 'Choco Millet' },
  { id: 'millet-nutri-bar', label: 'Millet Bar' },
  { id: 'nutri-ragi-mix', label: 'Ragi Mix' },
  { id: 'ragi-bhel', label: 'Ragi Bhel' },
];

export const IngredientSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(TAB_MAP[0].id);
  const [showFront, setShowFront] = useState<boolean>(false);

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) || PRODUCTS[0];
  const serving = activeProduct.nutritionPerServing || activeProduct.nutrition;
  const displayImage = showFront
    ? activeProduct.primaryImage
    : activeProduct.galleryImages[1] || activeProduct.primaryImage;

  return (
    <section className="relative py-20 sm:py-28 bg-forest-900 bg-forest-mesh text-oat-100 overflow-hidden">
      {/* Delicate etched botanical contour curves on dark forest stage */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08] text-harvest-300 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 720"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-80 120 C 260 40, 520 260, 920 140 C 1180 60, 1340 180, 1520 110" stroke="currentColor" strokeWidth="1.2" />
        <path d="M-80 175 C 260 95, 520 315, 920 195 C 1180 115, 1340 235, 1520 165" stroke="currentColor" strokeWidth="0.9" />
        <path d="M-80 560 C 280 460, 620 680, 1020 530 C 1240 450, 1380 570, 1520 500" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="1290" cy="140" r="170" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
      </svg>

      {/* Ambient botanical light */}
      <div
        className="absolute top-0 right-0 w-[640px] h-[640px] rounded-full pointer-events-none opacity-20 blur-3xl -translate-y-1/3 translate-x-1/4"
        style={{ background: 'radial-gradient(circle, #D49A3A 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Real Back-of-Pack Label & Front Packaging Stage (exclusively from products/) */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/4.6] w-full rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.45)] border border-oat-100/15 bg-forest-950/75 backdrop-blur-md p-6 flex flex-col justify-between">
              {/* Soft spotlight behind pack */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(242, 236, 225, 0.16) 0%, transparent 65%)',
                }}
              />

              {/* Top Controls */}
              <div className="relative z-20 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-harvest-300">
                  {showFront ? 'Front Packaging' : 'Actual Back Label'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowFront((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-oat-100/15 hover:bg-oat-100 hover:text-forest-900 text-oat-100 text-[11px] font-semibold transition-colors border border-oat-100/15"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>{showFront ? 'See Back Label' : 'See Front Pack'}</span>
                </button>
              </div>

              {/* Animated Real Packaging Image */}
              <div className="relative flex-1 w-full my-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProduct.id}-${showFront ? 'front' : 'back'}`}
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <Image
                      src={displayImage}
                      alt={`${activeProduct.name} ${showFront ? 'front packaging' : 'back ingredient label'}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-contain p-2 drop-shadow-[0_22px_36px_rgba(0,0,0,0.55)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Verification Strip */}
              <div className="relative z-20 rounded-2xl bg-forest-900/85 backdrop-blur-md border border-oat-100/15 px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-harvest-400/20 text-harvest-300 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-white block truncate">
                    {activeProduct.name} · {activeProduct.netQty}
                  </span>
                  <span className="text-[11px] text-oat-200/70 block">
                    FSSAI Lic: {activeProduct.fssaiNumber}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Product Tabs + Verbatim Ingredients + Nutrition Snapshot */}
          <motion.div
            className="lg:col-span-7 space-y-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-harvest-300 block mb-3">
                Radical Transparency
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]">
                Know every <span className="italic font-normal text-harvest-300">ingredient.</span>
              </h2>
            </div>

            {/* Product Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-oat-100/15 pb-4">
              {TAB_MAP.map((tab) => {
                const isActive = activeId === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveId(tab.id);
                      setShowFront(false);
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-oat-100 text-forest-900 shadow-md'
                        : 'bg-oat-100/10 text-oat-200/75 hover:bg-oat-100/15 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Product Verbatim Ingredient Breakdown */}
            <div className="min-h-[230px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-6"
                >
                  {/* Ingredient Pills */}
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="px-3.5 py-1.5 rounded-full bg-oat-100/10 border border-oat-100/15 text-xs font-medium text-oat-100 capitalize"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  {/* Per-Serving Verified Macros */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-forest-950/60 border border-oat-100/10 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-oat-200/60 block">
                        Energy ({serving.servingSize})
                      </span>
                      <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                        {serving.energyKcal} <span className="text-xs font-normal text-oat-200/70">kcal</span>
                      </span>
                    </div>
                    <div className="rounded-2xl bg-forest-950/60 border border-oat-100/10 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-oat-200/60 block">
                        Protein
                      </span>
                      <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                        {serving.proteinG}g
                      </span>
                    </div>
                    <div className="rounded-2xl bg-forest-950/60 border border-oat-100/10 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-oat-200/60 block">
                        Dietary Fibre
                      </span>
                      <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                        {serving.dietaryFibreG}g
                      </span>
                    </div>
                    <div className="rounded-2xl bg-forest-950/60 border border-oat-100/10 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-oat-200/60 block">
                        Added Sugar
                      </span>
                      <span className="font-mono text-lg font-bold text-harvest-300 mt-0.5 block">
                        {serving.addedSugarsG}g
                      </span>
                    </div>
                  </div>

                  {/* Allergen clarity */}
                  <p className="text-xs text-oat-200/65">
                    <strong className="text-oat-100">Allergen info:</strong>{' '}
                    {activeProduct.allergens.join(' ')}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Links */}
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/ingredients"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-oat-100 text-forest-900 text-xs font-semibold hover:bg-harvest-300 transition-colors group"
              >
                <span>Explore Full Ingredient Glossary</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/products/${activeProduct.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-oat-200 hover:text-white transition-colors underline underline-offset-4"
              >
                <span>Inspect {activeProduct.name} Nutrition Table</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
