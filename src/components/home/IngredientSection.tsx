import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, RotateCw, ZoomIn, X } from 'lucide-react';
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
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) || PRODUCTS[0];
  const serving = activeProduct.nutritionPerServing || activeProduct.nutrition;
  const displayImage = showFront
    ? activeProduct.primaryImage
    : activeProduct.galleryImages[1] || activeProduct.primaryImage;

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const energyPct = Math.min(100, Math.round(((serving.energyKcal ?? 0) / 160) * 100));
  const proteinPct = Math.min(100, Math.round(((serving.proteinG ?? 0) / 5) * 100));
  const fibrePct = Math.min(100, Math.round(((serving.dietaryFibreG ?? 0) / 4) * 100));
  const sugarPct = Math.min(100, Math.round(((serving.addedSugarsG ?? 0) / 10) * 100));

  return (
    <section className="relative bg-gradient-to-b from-[#DCEEFB] via-[#E8F4FE] to-[#F4FAFF] text-[#0E2A47] overflow-hidden border-t border-[#B9DCFA]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Full-Bleed Studio Back-of-Pack Label Viewer on Crisp Light-Blue Bezel */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
          >
            <div className="rounded-[2.25rem] p-2.5 bg-white/90 backdrop-blur-md border border-[#9CCBF7] shadow-[0_30px_75px_-24px_rgba(21,101,192,0.22)]">
              <div className="relative aspect-square w-full rounded-[1.75rem] overflow-hidden bg-[#EBF5FE] group">
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={`Zoom into ${activeProduct.name} ${showFront ? 'front pack' : 'back label'}`}
                  className="relative w-full h-full cursor-zoom-in block"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeProduct.id}-${showFront ? 'front' : 'back'}`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={displayImage}
                        alt={`${activeProduct.name} ${showFront ? 'studio front photograph' : 'studio back ingredient label'}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 44vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </button>

                {/* Crisp Frosted Top Controls */}
                <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#9CCBF7] text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#1565C0] shadow-xs">
                    {showFront ? 'Studio Front' : 'Studio Back Label'}
                  </span>
                  <div className="flex items-center gap-1.5 pointer-events-auto">
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-label="Inspect full-resolution label"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/95 hover:bg-[#1565C0] text-[#0E2A47] hover:text-white backdrop-blur-md text-[11px] font-bold transition-colors border border-[#9CCBF7] shadow-xs"
                    >
                      <ZoomIn className="w-3 h-3" />
                      <span>Zoom</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFront((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#1565C0] text-[#0E2A47] hover:text-white backdrop-blur-md text-[11px] font-bold transition-colors border border-[#9CCBF7] shadow-xs"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>{showFront ? 'Back Label' : 'Front Pack'}</span>
                    </button>
                  </div>
                </div>

                {/* Clean Frosted Bottom FSSAI Strip */}
                <div className="absolute bottom-3.5 inset-x-3.5 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#9CCBF7]/80 px-4 py-2.5 flex items-center justify-between gap-3 pointer-events-none shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#E3F2FD] text-[#1565C0] flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-extrabold text-[#0E2A47] block truncate">
                        {activeProduct.name} · {activeProduct.netQty}
                      </span>
                      <span className="text-[11px] font-mono text-[#2B4C6F] block">
                        FSSAI Lic: {activeProduct.fssaiNumber}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#1565C0] hidden sm:inline">
                    Tap to zoom
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Clean-Label Ingredient & Macro Proof */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-2.5">
                <span className="w-7 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
                  100% Honest Label Transparency
                </span>
              </div>
              <h2 className="editorial-display text-4xl sm:text-5xl text-[#0E2A47] leading-[1.04]">
                Know every{' '}
                <span className="italic font-normal text-[#1565C0]">ingredient.</span>
              </h2>
            </div>

            {/* Light-Blue Product Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#1565C0]/15 pb-4">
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
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#1565C0] text-white shadow-sm'
                        : 'bg-white text-[#2B4C6F] hover:bg-[#D8ECFD] hover:text-[#1565C0] border border-[#B9DCFA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[240px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  {/* Crisp White Ingredient Pills */}
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#B9DCFA] text-xs font-semibold text-[#0E2A47] shadow-2xs capitalize"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B95EC]" aria-hidden="true" />
                        <span>{ing}</span>
                      </span>
                    ))}
                  </div>

                  {/* Luminous White-on-Sky Nutrient Cards with Spring Progress Bars */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-white border border-[#B9DCFA] p-3.5 space-y-2 shadow-2xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6B8C] block">
                          Energy ({serving.servingSize})
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#0E2A47] mt-0.5 block">
                          {serving.energyKcal}{' '}
                          <span className="text-xs font-normal text-[#4A6B8C]">kcal</span>
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#E3F2FD] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${energyPct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#1565C0]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#B9DCFA] p-3.5 space-y-2 shadow-2xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6B8C] block">
                          Protein
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#1565C0] mt-0.5 block">
                          {serving.proteinG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#E3F2FD] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${proteinPct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#3B95EC]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#B9DCFA] p-3.5 space-y-2 shadow-2xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6B8C] block">
                          Dietary Fibre
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#0E2A47] mt-0.5 block">
                          {serving.dietaryFibreG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#E3F2FD] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${fibrePct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#5CA8F6]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#B9DCFA] p-3.5 space-y-2 shadow-2xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6B8C] block">
                          Added Sugar
                        </span>
                        <span className="font-mono text-lg font-extrabold text-[#2E9E52] mt-0.5 block">
                          {serving.addedSugarsG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#E6F6F0] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(8, sugarPct)}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#2E9E52]"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#2B4C6F]">
                    <strong className="text-[#0E2A47]">Allergen info:</strong>{' '}
                    {activeProduct.allergens.join(' ')}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/ingredients"
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-sm transition-colors group"
              >
                <span>Open Full Ingredient &amp; Nutrition Lab</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/products/${activeProduct.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1565C0] hover:text-[#0E2A47] transition-colors underline underline-offset-4"
              >
                <span>Inspect {activeProduct.name} Table</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen High-Res Back-of-Pack Label Lightbox */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Full resolution ${activeProduct.name} label`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0E2A47]/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#F5FAFF] rounded-[2rem] border border-[#9CCBF7] p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1565C0] font-bold">
                    {showFront ? 'Studio Front Packaging' : 'Studio Back Nutrition Label'}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#0E2A47]">
                    {activeProduct.name} · {activeProduct.netQty}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFront((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#1565C0] text-[#1565C0] hover:text-white border border-[#9CCBF7] text-xs font-bold transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Flip Pack</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    aria-label="Close zoom viewer"
                    className="w-9 h-9 rounded-full bg-white hover:bg-[#1565C0] text-[#0E2A47] hover:text-white border border-[#9CCBF7] flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-square max-h-[68vh] rounded-2xl overflow-hidden bg-white border border-[#B9DCFA]">
                <Image
                  src={displayImage}
                  alt={`${activeProduct.name} zoomed label`}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
