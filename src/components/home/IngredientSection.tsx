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

  // Visual bar scale helpers (relative to sensible per-serving max benchmarks)
  const energyPct = Math.min(100, Math.round(((serving.energyKcal ?? 0) / 160) * 100));
  const proteinPct = Math.min(100, Math.round(((serving.proteinG ?? 0) / 5) * 100));
  const fibrePct = Math.min(100, Math.round(((serving.dietaryFibreG ?? 0) / 4) * 100));
  const sugarPct = Math.min(100, Math.round(((serving.addedSugarsG ?? 0) / 10) * 100));

  return (
    <section className="relative bg-gradient-to-b from-[#061836] via-[#082047] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
      {/* Seamless Organic Top Wave from Story Monograph Band into Obsidian Navy Atelier */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 52"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block"
        >
          <path
            d="M0,0 L1440,0 L1440,22 C1160,56 840,2 520,30 C280,50 120,16 0,28 Z"
            fill="#F1F6FC"
          />
        </svg>
      </div>

      {/* Delicate sky-blue etched botanical curves */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 text-[#A3D1C2] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 720"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-80 120 C 260 40, 520 260, 920 140 C 1180 60, 1340 180, 1520 110"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-80 175 C 260 95, 520 315, 920 195 C 1180 115, 1340 235, 1520 165"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M-80 560 C 280 460, 620 680, 1020 530 C 1240 450, 1380 570, 1520 500"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle
          cx="1290"
          cy="140"
          r="170"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Real Back-of-Pack Label & Front Pack Viewer with Fullscreen Loupe Zoom */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative aspect-[4/4.6] w-full rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.4)] border border-white/15 bg-[#061836]/80 backdrop-blur-md p-6 flex flex-col justify-between">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(227, 241, 252, 0.16) 0%, transparent 65%)',
                }}
              />

              <div className="relative z-20 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A3D1C2]">
                  {showFront ? 'Front Packaging' : 'Actual Back Label'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Inspect full-resolution label"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/15 hover:bg-white hover:text-[#0C458F] text-white text-[11px] font-bold transition-colors border border-white/15"
                  >
                    <ZoomIn className="w-3 h-3" />
                    <span>Zoom</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFront((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white hover:text-[#0C458F] text-white text-[11px] font-bold transition-colors border border-white/15"
                  >
                    <RotateCw className="w-3 h-3" />
                    <span>{showFront ? 'Back Label' : 'Front Pack'}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Zoom into ${activeProduct.name} label`}
                className="relative flex-1 w-full my-3 cursor-zoom-in group"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProduct.id}-${showFront ? 'front' : 'back'}`}
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <Image
                      src={displayImage}
                      alt={`${activeProduct.name} ${showFront ? 'studio photograph' : 'back ingredient label'}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={
                        showFront
                          ? 'object-cover rounded-2xl shadow-2xl'
                          : 'object-contain p-2 drop-shadow-[0_22px_36px_rgba(0,0,0,0.5)] group-hover:scale-[1.03] transition-transform duration-300'
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </button>

              <div className="relative z-20 rounded-2xl bg-[#0A2652]/90 backdrop-blur-md border border-white/15 px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#A3D1C2]/20 text-[#A3D1C2] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block truncate">
                      {activeProduct.name} · {activeProduct.netQty}
                    </span>
                    <span className="text-[11px] text-[#C5E1F8] block">
                      FSSAI Lic: {activeProduct.fssaiNumber}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#A3D1C2] hidden sm:inline">
                  Tap to inspect
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Product Tabs + Verbatim Ingredients + Animated Macro Bars */}
          <motion.div
            className="lg:col-span-7 space-y-7"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-7 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#FEF4DF]">
                  100% Honest Label Transparency
                </span>
              </div>
              <h2 className="editorial-display text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.04]">
                Know every{' '}
                <span className="italic font-normal text-[#FEF4DF]">ingredient.</span>
              </h2>
            </div>

            {/* Product Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#FEF4DF]/15 pb-4">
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
                        ? 'bg-[#FEF4DF] text-[#061836] shadow-md'
                        : 'bg-white/10 text-[#C5E1F8] hover:bg-white/20 hover:text-white border border-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[250px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#FEF4DF]/15 text-xs font-medium text-[#FEF4DF] capitalize"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#D9B46A]" aria-hidden="true" />
                        <span>{ing}</span>
                      </span>
                    ))}
                  </div>

                  {/* Animated Nutrient Cards with Spring Progress Bars */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-[#061836]/75 border border-white/15 p-3.5 space-y-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C5E1F8]/80 block">
                          Energy ({serving.servingSize})
                        </span>
                        <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                          {serving.energyKcal}{' '}
                          <span className="text-xs font-normal text-[#C5E1F8]">kcal</span>
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${energyPct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#FEF4DF]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#061836]/75 border border-white/15 p-3.5 space-y-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C5E1F8]/80 block">
                          Protein
                        </span>
                        <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                          {serving.proteinG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${proteinPct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#A3D1C2]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#061836]/75 border border-white/15 p-3.5 space-y-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C5E1F8]/80 block">
                          Dietary Fibre
                        </span>
                        <span className="font-mono text-lg font-bold text-white mt-0.5 block">
                          {serving.dietaryFibreG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${fibrePct}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#68B2F8]"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#061836]/75 border border-white/15 p-3.5 space-y-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C5E1F8]/80 block">
                          Added Sugar
                        </span>
                        <span className="font-mono text-lg font-bold text-[#A3D1C2] mt-0.5 block">
                          {serving.addedSugarsG}g
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(8, sugarPct)}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="h-full rounded-full bg-[#2E9E52]"
                        />
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#C5E1F8]/85">
                    <strong className="text-white">Allergen info:</strong>{' '}
                    {activeProduct.allergens.join(' ')}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/ingredients"
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0C458F] text-xs font-bold hover:bg-[#FEF4DF] transition-colors group"
              >
                <span>Open Full Ingredient &amp; Nutrition Lab</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/products/${activeProduct.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5E1F8] hover:text-white transition-colors underline underline-offset-4"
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#061836]/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#0A2652] rounded-[2rem] border border-white/20 p-5 sm:p-7 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A3D1C2]">
                    {showFront ? 'Front Packaging' : 'Official Printed Back Label'}
                  </span>
                  <h3 className="font-sans text-lg font-extrabold text-white">
                    {activeProduct.name} · {activeProduct.netQty}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFront((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white hover:text-[#0C458F] text-white text-xs font-bold transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Flip Pack</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    aria-label="Close zoom viewer"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-[#0C458F] text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative w-full h-[65vh] max-h-[600px] rounded-2xl bg-[#061836] border border-white/10 p-4">
                <Image
                  src={displayImage}
                  alt={`${activeProduct.name} zoomed label`}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft Wave back to Crisp White */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,22 C320,62 660,0 1020,32 C1220,50 1340,16 1440,26 L1440,56 L0,56 Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
        </svg>
      </div>
    </section>
  );
};
