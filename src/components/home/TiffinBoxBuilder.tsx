import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import {
  Plus,
  Minus,
  ShoppingBag,
  Sparkles,
  Truck,
  CheckCircle2,
  RotateCcw,
  Package,
} from 'lucide-react';

interface BoxPreset {
  id: string;
  label: string;
  tagline: string;
  counts: Record<string, number>;
}

const PRESETS: BoxPreset[] = [
  {
    id: 'discovery',
    label: 'All-4 Discovery',
    tagline: 'Taste every Nutri Elan pack',
    counts: {
      'choco-millet-nutri-bar': 1,
      'millet-nutri-bar': 1,
      'nutri-ragi-mix': 1,
      'ragi-bhel': 1,
    },
  },
  {
    id: 'school-week',
    label: 'School Week (6 Packs)',
    tagline: 'Mess-free tiffin favorites',
    counts: {
      'choco-millet-nutri-bar': 2,
      'millet-nutri-bar': 2,
      'nutri-ragi-mix': 0,
      'ragi-bhel': 2,
    },
  },
  {
    id: 'free-ship',
    label: 'Family Pantry (Free Ship)',
    tagline: '9 packs · unlocks FREE delivery',
    counts: {
      'choco-millet-nutri-bar': 3,
      'millet-nutri-bar': 2,
      'nutri-ragi-mix': 2,
      'ragi-bhel': 2,
    },
  },
];

function parseGrams(netQty: string): number {
  const m = netQty.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}

export const TiffinBoxBuilder: React.FC = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const [counts, setCounts] = useState<Record<string, number>>(PRESETS[2].counts);
  const [activePreset, setActivePreset] = useState<string>('free-ship');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const adjustCount = (id: string, delta: number) => {
    setActivePreset('custom');
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(12, (prev[id] || 0) + delta)),
    }));
  };

  const applyPreset = (preset: BoxPreset) => {
    setActivePreset(preset.id);
    setCounts({ ...preset.counts });
  };

  const resetBox = () => {
    setActivePreset('custom');
    setCounts({
      'choco-millet-nutri-bar': 0,
      'millet-nutri-bar': 0,
      'nutri-ragi-mix': 0,
      'ragi-bhel': 0,
    });
  };

  const totalPacks = PRODUCTS.reduce((sum, p) => sum + (counts[p.id] || 0), 0);
  const totalPrice = PRODUCTS.reduce((sum, p) => sum + (counts[p.id] || 0) * p.mrp, 0);
  const totalGrams = PRODUCTS.reduce(
    (sum, p) => sum + (counts[p.id] || 0) * parseGrams(p.netQty),
    0
  );

  const freeShippingGoal = 499;
  const remainingForFree = Math.max(0, freeShippingGoal - totalPrice);
  const freeProgress = Math.min(100, (totalPrice / freeShippingGoal) * 100);
  const unlockedFreeShip = totalPrice >= freeShippingGoal;

  // Flatten visual tray items (cap visual slots at 12 for crisp layout)
  const traySlots: Array<{ key: string; product: (typeof PRODUCTS)[number] }> = [];
  PRODUCTS.forEach((p) => {
    const qty = counts[p.id] || 0;
    for (let i = 0; i < qty; i++) {
      traySlots.push({ key: `${p.id}-${i}`, product: p });
    }
  });

  const handleAddBoxToBag = () => {
    if (totalPacks === 0) return;
    PRODUCTS.forEach((p) => {
      const qty = counts[p.id] || 0;
      if (qty > 0) addToCart(p, qty, { silent: true });
    });
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setIsCartOpen(true);
    }, 450);
  };

  const cardBgTints = [
    'bg-[#FEF5E3] border-[#F7D081]/60',
    'bg-[#E6F6F0] border-[#A3D1C2]/60',
    'bg-[#FFFFFF] border-[#0C458F]/15',
    'bg-[#E3F1FC] border-[#0C458F]/15',
  ];

  return (
    <section id="tiffin-builder" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#F2F8FD] via-[#FFFFFF] to-[#FEF5E3]/70 border border-[#0C458F]/15 shadow-[0_30px_80px_-30px_rgba(12,69,143,0.18)] p-6 sm:p-10 lg:p-12">
          {/* Header + One-Click Preset Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F1FC] text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-3">
                <Package className="w-3.5 h-3.5" />
                <span>Interactive Tiffin Box Studio</span>
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F223D] leading-[1.08]">
                Build your family{' '}
                <span className="text-[#0C458F] font-serif italic font-semibold">tiffin box.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A5B72] leading-relaxed">
                Mix and match your kids&apos; favorite millet bars, sprouted ragi porridge, and
                crunchy ragi bhel. Cross ₹499 to unlock FREE Pan-India shipping automatically.
              </p>
            </div>

            {/* Curated Preset Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#0C458F] text-white shadow-md'
                        : 'bg-white text-[#0F223D] border border-[#0C458F]/15 hover:border-[#0C458F] hover:text-[#0C458F]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Column Builder Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 4 Official Pack Selector Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRODUCTS.map((product, idx) => {
                const qty = counts[product.id] || 0;
                return (
                  <div
                    key={product.id}
                    className={`rounded-3xl border p-4 sm:p-5 flex items-center gap-4 transition-all duration-300 ${
                      qty > 0
                        ? `${cardBgTints[idx % cardBgTints.length]} shadow-md ring-1 ring-[#0C458F]/20`
                        : 'bg-white border-[#0C458F]/15 hover:border-[#0C458F]/35'
                    }`}
                  >
                    <div className="relative w-20 h-24 flex-shrink-0">
                      <Image
                        src={product.primaryImage}
                        alt={product.name}
                        fill
                        sizes="88px"
                        className="object-contain drop-shadow-[0_12px_16px_rgba(12,69,143,0.18)]"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0C458F]">
                          {product.netQty} · {product.category}
                        </span>
                        <h3 className="font-sans text-sm sm:text-base font-extrabold text-[#0F223D] leading-tight">
                          {product.name}
                        </h3>
                        <span className="font-mono text-sm font-bold text-[#0C458F]">
                          ₹{product.mrp}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-full bg-white border border-[#0C458F]/20 p-0.5 shadow-xs">
                          <button
                            type="button"
                            onClick={() => adjustCount(product.id, -1)}
                            disabled={qty === 0}
                            aria-label={`Remove one ${product.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] disabled:opacity-35 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-extrabold text-[#0F223D]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustCount(product.id, 1)}
                            aria-label={`Add one ${product.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center bg-[#0C458F] text-white hover:bg-[#083269] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {qty > 0 && (
                          <span className="text-[11px] font-mono font-bold text-[#4A5B72]">
                            ₹{qty * product.mrp}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Live Visual Tiffin Box Tray + Free Shipping Meter + One-Click Add */}
            <div className="lg:col-span-5 bg-white rounded-[2rem] border border-[#0C458F]/15 shadow-[0_24px_55px_-28px_rgba(12,69,143,0.28)] p-6 space-y-5">
              {/* Top Tray Header */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] block">
                    Your Custom Box
                  </span>
                  <h3 className="font-sans text-lg font-extrabold text-[#0F223D]">
                    {totalPacks} {totalPacks === 1 ? 'Pack' : 'Packs'} · {totalGrams} g Total
                  </h3>
                </div>
                {totalPacks > 0 && (
                  <button
                    type="button"
                    onClick={resetBox}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#4A5B72] hover:text-[#0C458F] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {/* Free Shipping Progress Gauge */}
              <div
                className={`rounded-2xl p-3.5 border transition-colors ${
                  unlockedFreeShip
                    ? 'bg-[#E6F6F0] border-[#A3D1C2]'
                    : 'bg-[#F2F8FD] border-[#0C458F]/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    {unlockedFreeShip ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#2E9E52]" />
                        <span className="text-[#176440]">FREE Pan-India Shipping Unlocked!</span>
                      </>
                    ) : (
                      <>
                        <Truck className="w-4 h-4 text-[#0C458F]" />
                        <span className="text-[#0F223D]">
                          Add <strong className="font-mono text-[#0C458F]">₹{remainingForFree}</strong>{' '}
                          for Free Shipping
                        </span>
                      </>
                    )}
                  </span>
                  <span className="font-mono text-[11px] text-[#0C458F]">
                    {Math.round(freeProgress)}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${freeProgress}%` }}
                    transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0C458F] via-[#2B70C9] to-[#2E9E52]"
                  />
                </div>
              </div>

              {/* Visual Pack Tray with Bouncing Official PNGs */}
              <div className="min-h-[150px] rounded-2xl bg-gradient-to-b from-[#F5FAFE] to-[#FEF8EB] border border-dashed border-[#0C458F]/25 p-4 flex flex-col justify-center">
                {traySlots.length === 0 ? (
                  <p className="text-center text-xs text-[#4A5B72] py-8">
                    Tap <strong>+</strong> on any pack on the left to fill your family tiffin box.
                  </p>
                ) : (
                  <div className="flex flex-wrap items-end justify-center gap-2">
                    <AnimatePresence>
                      {traySlots.slice(0, 12).map((slot) => (
                        <motion.div
                          key={slot.key}
                          initial={{ opacity: 0, scale: 0.6, y: -16 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.6, y: 10 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                          className="relative w-12 h-16"
                          title={slot.product.name}
                        >
                          <Image
                            src={slot.product.primaryImage}
                            alt={slot.product.name}
                            fill
                            sizes="56px"
                            className="object-contain drop-shadow-[0_8px_10px_rgba(12,69,143,0.2)]"
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    {traySlots.length > 12 && (
                      <span className="px-2.5 py-1 rounded-full bg-[#0C458F] text-white font-mono text-[11px] font-bold">
                        +{traySlots.length - 12} more
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Total Price & One-Click Add Box CTA */}
              <div className="pt-2 border-t border-[#0C458F]/10 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#4A5B72] block">
                      Box Total (Incl. all taxes)
                    </span>
                    <span className="text-[11px] text-[#2E9E52] font-semibold">
                      {unlockedFreeShip ? '+ ₹0 Shipping' : '+ ₹50 Standard Shipping'}
                    </span>
                  </div>
                  <span className="font-mono text-3xl font-extrabold text-[#0C458F]">
                    ₹{totalPrice}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddBoxToBag}
                  disabled={totalPacks === 0}
                  className={`btn-shimmer w-full py-4 px-6 rounded-full text-sm font-bold flex items-center justify-center gap-2.5 shadow-lg transition-all active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed ${
                    addedFeedback
                      ? 'bg-[#2E9E52] text-white'
                      : 'bg-[#0C458F] hover:bg-[#083269] text-white'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Added {totalPacks} Packs to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        Add Full Box to Bag ({totalPacks}) · ₹{totalPrice}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
