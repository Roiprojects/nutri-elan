import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
  Film,
  Layers,
  Leaf,
  Award,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

const MARQUEE_ITEMS = [
  { icon: ShieldCheck, text: '0% Maida & Palm Oil' },
  { icon: Leaf, text: 'Ancient Millets & Sprouted Ragi' },
  { icon: Sparkles, text: 'Sweetened with Dates, Honey & Jaggery' },
  { icon: Award, text: 'FSSAI Certified Bengaluru Kitchen' },
  { icon: Truck, text: 'Free Shipping Across India Above ₹499' },
  { icon: ShieldCheck, text: 'Founded by Two Mothers · 100% Honest Labels' },
];

export const HeroSection: React.FC = () => {
  const { addToCart, updateQuantity, items } = useCart();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [stageHovered, setStageHovered] = useState<boolean>(false);
  const [showClip, setShowClip] = useState<boolean>(false);
  const [pointer, setPointer] = useState({ x: 50, y: 38 });

  const activeProduct = PRODUCTS[activeIndex] || PRODUCTS[0];
  const activeServing = activeProduct.nutritionPerServing || activeProduct.nutrition;
  const activeInBagQty = items.find((i) => i.product.id === activeProduct.id)?.quantity || 0;

  useEffect(() => {
    if (stageHovered || showClip) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
    }, 4800);
    return () => clearInterval(id);
  }, [stageHovered, showClip]);

  const scrollToFilm = () => {
    const el = document.getElementById('brand-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-16 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
        {/* Sunlit Morning Editorial Hero Canvas — refined restraint & generous whitespace */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#FFFBF2] via-[#FFFFFF] to-[#EDF6FE] border border-[#0C458F]/15 shadow-[0_32px_90px_-24px_rgba(12,69,143,0.14)] p-6 sm:p-10 lg:p-14 xl:p-16 overflow-hidden">
          {/* Soft Sunlit Morning Glow Orbs */}
          <div
            className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none opacity-75 blur-3xl animate-drift-slow"
            style={{ background: 'radial-gradient(circle, #FDEBC3 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-28 right-1/4 w-[460px] h-[460px] rounded-full pointer-events-none opacity-65 blur-3xl animate-drift-reverse"
            style={{ background: 'radial-gradient(circle, #D2E9FB 0%, transparent 70%)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Column: Clean Editorial Typography & Focused Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0C458F]/15 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                  Yum for life, little one!
                </span>
              </div>

              <h1 className="font-sans text-[2.5rem] sm:text-5xl xl:text-[4rem] font-extrabold tracking-[-0.035em] text-[#0F223D] leading-[1.04]">
                Healthy beginnings,
                <br />
                <span className="text-[#0C458F] font-serif italic font-semibold">
                  happy growing
                </span>{' '}
                <span className="text-[#0C458F]">little ones.</span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#4A5B72] leading-[1.75] max-w-lg">
                Pure ancient millets, sprouted ragi, roasted nuts, and sun-ripened dates blended by
                two mothers in Bengaluru — safe, nourishing, and naturally delicious.
              </p>

              {/* Focused Primary & Secondary CTAs + Quiet Tiffin Box Shortcut */}
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#collection"
                    className="btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0C458F] text-white text-sm font-bold shadow-[0_16px_36px_-8px_rgba(12,69,143,0.45)] hover:bg-[#083269] transition-all duration-300 group active:scale-[0.98]"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>

                  <button
                    type="button"
                    onClick={scrollToFilm}
                    className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-white text-[#0C458F] border border-[#0C458F]/20 text-sm font-bold hover:border-[#0C458F] hover:bg-[#F2F8FD] transition-all duration-300 shadow-xs group"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#E6F6F0] text-[#2E9E52] flex items-center justify-center group-hover:bg-[#2E9E52] group-hover:text-white transition-colors">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>
                    <span>Watch Brand Film</span>
                  </button>
                </div>

                <a
                  href="#tiffin-builder"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A5B72] hover:text-[#0C458F] transition-colors pl-1 group"
                >
                  <span>Want to mix &amp; match?</span>
                  <span className="text-[#0C458F] underline underline-offset-4">
                    Build a custom Tiffin Box
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0C458F] transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Clean Minimal Trust Proof Line */}
              <div className="pt-6 border-t border-[#0C458F]/10 grid grid-cols-3 gap-5 max-w-md">
                <div>
                  <span className="font-sans text-2xl font-extrabold text-[#0C458F] block tracking-tight">
                    0%
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Maida &amp; Palm Oil
                  </span>
                </div>
                <div className="border-l border-[#0C458F]/10 pl-5">
                  <span className="font-sans text-2xl font-extrabold text-[#2E9E52] block tracking-tight">
                    100%
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Natural Grains
                  </span>
                </div>
                <div className="border-l border-[#0C458F]/10 pl-5">
                  <span className="font-sans text-2xl font-extrabold text-[#0F223D] block tracking-tight">
                    FSSAI
                  </span>
                  <span className="text-[11px] font-medium text-[#4A5B72]">
                    Certified Pure
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Sculpted Cursor-Lit Studio 4-Pack & Film Pedestal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setStageHovered(true)}
              onMouseLeave={() => {
                setStageHovered(false);
                setPointer({ x: 50, y: 38 });
              }}
              onMouseMove={handleStageMouseMove}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#F5FAFE] to-[#FEF5E2] p-5 sm:p-7 shadow-[0_28px_72px_-22px_rgba(12,69,143,0.18)] border border-[#0C458F]/15 overflow-hidden">
                {/* Interactive Cursor-Following Warm Sunlit Spotlight */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(360px circle at ${pointer.x}% ${pointer.y}%, rgba(254, 232, 184, 0.55), transparent 70%)`,
                  }}
                />

                {/* Minimal Top Stage Controls */}
                <div className="relative z-20 flex items-center justify-between gap-2 mb-4 px-1">
                  <div className="inline-flex items-center gap-1 bg-white/95 p-1 rounded-full border border-[#0C458F]/15 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setShowClip(false)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                        !showClip
                          ? 'bg-[#0C458F] text-white shadow-xs'
                          : 'text-[#0C458F] hover:bg-[#EEF6FC]'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>Packs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowClip(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                        showClip
                          ? 'bg-[#2E9E52] text-white shadow-xs'
                          : 'text-[#0C458F] hover:bg-[#EEF6FC]'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>Film</span>
                    </button>
                  </div>

                  {/* Clean Progress Dots */}
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Spotlight pack selector">
                    {PRODUCTS.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        aria-selected={i === activeIndex}
                        aria-label={`Select ${p.name}`}
                        onClick={() => setActiveIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          i === activeIndex
                            ? 'w-7 bg-[#0C458F]'
                            : 'w-2 bg-[#0C458F]/25 hover:bg-[#0C458F]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Stage Visual Area */}
                <div className="relative z-10 min-h-[250px] sm:min-h-[310px] flex flex-col justify-end">
                  <AnimatePresence mode="wait">
                    {showClip && activeProduct.videoUrl ? (
                      <motion.div
                        key={`clip-${activeProduct.id}`}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.28 }}
                        className="relative w-full h-[250px] sm:h-[305px] rounded-[1.5rem] overflow-hidden bg-[#0A2652] ring-1 ring-[#0C458F]/20 shadow-lg mb-2"
                      >
                        <video
                          src={activeProduct.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className={`w-full h-full object-cover ${activeProduct.videoFocusClass || 'object-center'}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2652]/65 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                          <span className="text-[11px] font-mono font-bold text-white/95 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                            {activeProduct.name} · Studio Reel
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="packs-stage"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="relative grid grid-cols-4 gap-2 sm:gap-3 items-end min-h-[250px] sm:min-h-[310px] px-1 pt-4 pb-5"
                      >
                        <div
                          className="absolute inset-x-6 bottom-4 h-px bg-gradient-to-r from-transparent via-[#0C458F]/20 to-transparent"
                          aria-hidden="true"
                        />

                        {PRODUCTS.map((prod, idx) => {
                          const isFocused = idx === activeIndex;
                          return (
                            <motion.button
                              key={prod.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(idx)}
                              onFocus={() => setActiveIndex(idx)}
                              onClick={() => setActiveIndex(idx)}
                              aria-label={`Spotlight ${prod.name}`}
                              animate={{
                                y: isFocused ? -14 : 0,
                                scale: isFocused ? 1.12 : 0.92,
                                opacity: isFocused ? 1 : 0.72,
                              }}
                              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                              className={`relative flex flex-col items-center justify-end h-[215px] sm:h-[280px] focus:outline-none ${
                                isFocused ? 'z-20' : 'z-10 hover:opacity-100'
                              }`}
                            >
                              {isFocused && (
                                <motion.div
                                  layoutId="heroPackHalo"
                                  className="absolute inset-x-0 bottom-4 top-6 rounded-3xl bg-gradient-to-b from-[#E3F1FC]/75 to-[#FEF4DF]/75 blur-xl pointer-events-none"
                                />
                              )}

                              <div
                                className={`absolute bottom-0 w-4/5 h-4 rounded-full blur-md transition-opacity duration-300 ${
                                  isFocused
                                    ? 'bg-[#0C458F]/30 opacity-100'
                                    : 'bg-[#0C458F]/15 opacity-50'
                                }`}
                              />

                              <div className="relative w-full h-full">
                                <Image
                                  src={prod.primaryImage}
                                  alt={prod.name}
                                  fill
                                  priority
                                  sizes="(max-width: 768px) 25vw, 180px"
                                  className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(12,69,143,0.18)]"
                                />
                              </div>
                            </motion.button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Minimal Glass Spotlight Bar with Inline Quantity Stepper */}
                <div className="relative z-20 mt-2 rounded-2xl bg-white/95 backdrop-blur-md px-4 sm:px-5 py-4 border border-[#0C458F]/15 shadow-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProduct.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F]">
                          <span>{activeProduct.netQty}</span>
                          <span>·</span>
                          <span>{activeServing.proteinG}g Protein</span>
                          <span>·</span>
                          <span>{activeServing.dietaryFibreG}g Fibre</span>
                        </div>
                        <Link href={`/products/${activeProduct.slug}`}>
                          <h2 className="font-sans text-lg sm:text-xl font-extrabold text-[#0F223D] hover:text-[#0C458F] mt-0.5 truncate transition-colors">
                            {activeProduct.name}
                          </h2>
                        </Link>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2.5 flex-shrink-0">
                        <span className="font-mono text-xl font-extrabold text-[#0C458F] mr-1">
                          ₹{activeProduct.mrp}
                        </span>

                        {activeInBagQty > 0 ? (
                          <div className="inline-flex items-center rounded-full bg-[#0C458F] text-white p-0.5 shadow-sm">
                            <button
                              type="button"
                              onClick={() => updateQuantity(activeProduct.id, activeInBagQty - 1)}
                              aria-label={`Remove one ${activeProduct.name}`}
                              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs font-bold">
                              {activeInBagQty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(activeProduct.id, activeInBagQty + 1)}
                              aria-label={`Add another ${activeProduct.name}`}
                              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(activeProduct, 1)}
                            className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-all active:scale-95 shadow-xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Airy, Calm Sky-Ice Editorial Trust Ticker */}
        <div className="relative rounded-full bg-[#F2F8FD] border border-[#0C458F]/15 text-[#0F223D] py-3 overflow-hidden">
          <div className="animate-marquee flex items-center gap-8 px-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.text}-${idx}`}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wide whitespace-nowrap text-[#0F223D]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0C458F] flex-shrink-0" />
                  <span>{item.text}</span>
                  <span className="text-[#E59A2E] ml-5">✦</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
