import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Product3DViewer } from './Product3DViewer';
import { PRODUCTS } from '../../data/products';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Layers, CheckCircle2 } from 'lucide-react';

export const Hero3DShowcase: React.FC = () => {
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <section className="py-24 bg-aubergine-950 text-ivory-50 relative overflow-hidden border-b border-aubergine-800">
      {/* Cinematic Studio Lighting: Champagne gold radial spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 55, 0.16) 0%, rgba(28, 17, 26, 0.95) 75%, #12080e 100%)',
        }}
      />

      {/* Floating ambient glow orbs */}
      <div className="absolute top-1/4 -left-36 w-80 h-80 bg-champagne-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-80 h-80 bg-elan-orange/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-champagne-500/20 text-champagne-300 border border-champagne-500/40 mb-3 shadow-lg backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
            Interactive 3D Stage
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-md">
            Explore Every Product in 3D
          </h2>
          <p className="mt-4 text-base text-ivory-300/80 leading-relaxed">
            Drag to inspect real packaging geometry in 360°, explore dual-sided ingredient declarations, and watch unrefined supergrains orbit in real-time space.
          </p>

          {/* Product Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedProductId(p.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md ${
                  selectedProductId === p.id
                    ? 'bg-champagne-500 text-aubergine-950 ring-2 ring-champagne-300 scale-105 font-extrabold'
                    : 'bg-aubergine-900/80 text-ivory-200 hover:bg-aubergine-800 border border-aubergine-700/60'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3D Stage & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: 3D Canvas Stage with ZERO white background */}
          <motion.div
            key={selectedProduct.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex justify-center"
          >
            <Product3DViewer product={selectedProduct} autoRotate={true} theme="dark" />
          </motion.div>

          {/* Right: Product Spec Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-5"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-champagne-400 uppercase tracking-wider block mb-1">
                    {selectedProduct.category} • Net Wt: {selectedProduct.netQty}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-xs font-semibold text-champagne-300 mt-1">
                    {selectedProduct.tagline}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-aubergine-900/60 border border-aubergine-700/80 backdrop-blur-md shadow-lg space-y-1">
                  <span className="text-xs text-ivory-400 block font-medium">Verified Maximum Retail Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-bold text-white font-mono">
                      ₹{selectedProduct.mrp}
                    </span>
                    <span className="text-xs text-ivory-400">
                      (Inclusive of all taxes)
                    </span>
                  </div>
                </div>

                <p className="text-sm text-ivory-200/85 leading-relaxed">
                  {selectedProduct.fullDescription}
                </p>

                {/* Key Nutrition Badges */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 bg-aubergine-900/70 rounded-xl border border-aubergine-700">
                    <span className="text-ivory-400 block text-[10px]">Energy</span>
                    <span className="font-mono font-bold text-white">
                      {selectedProduct.nutrition.energyKcal} kcal
                    </span>
                  </div>
                  <div className="p-2.5 bg-aubergine-900/70 rounded-xl border border-aubergine-700">
                    <span className="text-ivory-400 block text-[10px]">Protein</span>
                    <span className="font-mono font-bold text-white">
                      {selectedProduct.nutrition.proteinG}g
                    </span>
                  </div>
                  <div className="p-2.5 bg-aubergine-900/70 rounded-xl border border-aubergine-700">
                    <span className="text-ivory-400 block text-[10px]">Added Sugar</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {selectedProduct.nutrition.addedSugarsG}g
                    </span>
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-3 flex items-center gap-4">
                  <Link
                    href={`/products/${selectedProduct.slug}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-champagne-500 text-aubergine-950 text-xs font-bold uppercase tracking-wider rounded-full shadow-xl hover:bg-champagne-400 transition-all group"
                  >
                    <span>View Nutrition Table & Buy</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <span className="text-xs font-mono text-champagne-400/80">
                    FSSAI: {selectedProduct.fssaiNumber}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
