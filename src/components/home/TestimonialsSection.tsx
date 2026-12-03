import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Star,
  ArrowRight,
  ShieldCheck,
  Leaf,
  Baby,
  BadgeCheck,
  Sparkles,
  Tag,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

const FOOD_GALLERY_TILES = [
  {
    src: '/gallery/food-1.webp',
    alt: 'Wholesome millet, seed, and berry nutrition bars',
  },
  {
    src: '/gallery/food-2.webp',
    alt: 'Nourishing breakfast bowls with oats, fresh berries, citrus, and milk',
  },
  {
    src: '/gallery/food-3.webp',
    alt: 'Rich cocoa, almond, and crunchy ancient millet energy squares',
  },
  {
    src: '/gallery/food-4.webp',
    alt: 'Sprouted finger millet ragi grains and wholesome preparations',
  },
  {
    src: '/gallery/food-5.webp',
    alt: 'Handcrafted millet and nut snack bars arranged fresh',
  },
  {
    src: '/gallery/food-6.webp',
    alt: 'Traditional crunchy ragi murukku served in a woven basket',
  },
];

export const TestimonialsSection: React.FC = () => {
  const { addBundle, applyCoupon } = useCart();
  const [actionAdded, setActionAdded] = useState<'single' | 'family' | null>(null);

  const singleBundlePrice = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);
  const familyBoxFull = singleBundlePrice * 2;
  const familyBoxDiscounted = familyBoxFull - Math.round(familyBoxFull * 0.1);

  const handleSingleBox = () => {
    const ok = addBundle(PRODUCTS, 1, { label: '4-Pack Starter Taster Box' });
    if (!ok) return;
    setActionAdded('single');
    setTimeout(() => setActionAdded(null), 1800);
  };

  const handleFamilyBox = () => {
    const ok = addBundle(PRODUCTS, 2, { label: '8-Pack Family Box (2× Each)' });
    if (!ok) return;
    applyCoupon('DASARA10');
    setActionAdded('family');
    setTimeout(() => setActionAdded(null), 1800);
  };

  const reviews = [
    {
      name: 'Sana',
      role: 'Verified Parent',
      product: 'Choco Millet Nutri Bar',
      quote:
        'Nutri Elan products are perfect for school snack boxes. Kids enjoy them and parents feel good too.',
    },
    {
      name: 'Rohini',
      role: 'Verified Parent',
      product: 'Millet Nutri Bar',
      quote:
        'The Millet Nutri Bar tastes really good. Perfect balance of nutrition and flavor.',
    },
    {
      name: 'Rohini M.',
      role: 'Verified Family Customer',
      product: 'Ragi Bhel',
      quote:
        'Perfectly crunchy and tasty. A wholesome healthy snack that my whole family enjoys every evening.',
    },
  ];

  const trustPromises = [
    {
      icon: ShieldCheck,
      line1: 'Safe & Pediatrician',
      line2: 'Approved',
    },
    {
      icon: Leaf,
      line1: '100% Natural &',
      line2: 'Preservative-Free',
    },
    {
      icon: Baby,
      line1: 'Nutrient-Dense for',
      line2: 'Growth',
    },
    {
      icon: BadgeCheck,
      line1: 'Freshly Packed &',
      line2: 'Hygienic',
    },
  ];

  return (
    <section className="pt-20 sm:pt-28 pb-0 bg-gradient-to-b from-[#FFFBF3] via-[#FFFDF8] to-[#FFFFFF] relative overflow-hidden border-t border-[#F4E6C8]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* AIDA STAGE 3 (DESIRE — SOCIAL PROOF) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5DEC9] pb-8"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-[#E59A2E]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
                4.9 / 5.0 · Real Indian Families
              </p>
            </div>
            <h2 className="editorial-display text-4xl sm:text-5xl text-[#0E2A47]">
              Happy parents,{' '}
              <span className="italic font-normal text-[#1565C0]">healthy kids.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#E59A2E]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="ml-2 text-xs font-mono font-bold text-[#0E2A47]">
              Loved across India
            </span>
          </div>
        </motion.div>

        {/* Clean 3-Column Pure White Parent Quotes on Warm Cream */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="rounded-[1.75rem] bg-white border border-[#ECE4D2] p-7 shadow-[0_14px_35px_-22px_rgba(14,42,71,0.14)] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-[#E59A2E]/60 select-none -mb-3"
                  >
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-0.5 text-[#E59A2E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="font-serif text-lg sm:text-xl text-[#0E2A47] leading-[1.55]">
                  {rev.quote}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-2 text-xs pt-4 border-t border-[#F3EEE2]">
                <div>
                  <span className="font-extrabold text-[#0E2A47] block">{rev.name}</span>
                  <span className="text-[#4A647E]">{rev.role}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-bold px-2.5 py-1 rounded-full bg-[#EBF5FE] text-[#1565C0]">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* AIDA STAGE 4 — ACTION: VIBRANT SKY-CERULEAN CENTERPIECE WITH WIDE UNCROPPED 4-PACK LINEUP */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[2.5rem] bg-gradient-to-br from-[#1967C9] via-[#247BE0] to-[#3B95F0] text-white overflow-hidden shadow-[0_34px_85px_-24px_rgba(21,101,192,0.42)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left 5 Cols: Crisp High-Contrast Copy & Two Action Offers */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#FEF4DF]">
              <Tag className="w-3.5 h-3.5" />
              <span>Code DASARA10 · 10% OFF ₹399+</span>
            </div>

            <h3 className="editorial-display text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.06]">
              Ready to upgrade their{' '}
              <span className="italic font-normal text-[#FEF4DF]">snack box</span> today?
            </h3>

            <p className="text-sm sm:text-[15px] text-[#E3F2FD] leading-relaxed">
              Taste all four zero-maida recipes in one tap — freshly packed in Bengaluru and
              delivered across India in 3–5 business days.
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1 max-w-sm">
              <button
                type="button"
                onClick={handleSingleBox}
                className={`btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap transition-all shadow-lg active:scale-[0.98] ${
                  actionAdded === 'single'
                    ? 'bg-[#2E9E52] text-white'
                    : 'bg-[#FEF4DF] hover:bg-white text-[#0E2A47]'
                }`}
              >
                {actionAdded === 'single' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>4-Pack Taster Added!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#B47010]" />
                    <span>Add 4-Pack Taster · ₹{singleBundlePrice}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleFamilyBox}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap border transition-all active:scale-[0.98] ${
                  actionAdded === 'family'
                    ? 'bg-[#2E9E52] border-[#2E9E52] text-white'
                    : 'bg-white/15 hover:bg-white/25 border-white/35 text-white'
                }`}
              >
                {actionAdded === 'family' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>8-Pack + 10% OFF Added!</span>
                  </>
                ) : (
                  <>
                    <span>
                      8-Pack Family Box · ₹{familyBoxDiscounted}{' '}
                      <span className="line-through opacity-70 font-normal">₹{familyBoxFull}</span>
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[#E3F2FD] pt-1">
              <span>✓ Free Ship ₹499+</span>
              <span>✓ 24–48h Dispatch</span>
              <Link href="/shop" className="text-[#FEF4DF] underline underline-offset-4 hover:text-white font-bold">
                Custom box →
              </Link>
            </div>
          </div>

          {/* Right 7 Cols: Wide Uncropped 16:9 Studio 4-Pack Lineup Photograph */}
          <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[420px] bg-[#F7F1E5] overflow-hidden">
            <Image
              src="/products/studio/nutri-elan-lineup.webp"
              alt="Complete Nutri Elan 4-pack studio lineup: Nutri Ragi Mix, Choco Millet Nutri Bar, Millet Nutri Bar, and Ragi Bhel"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center"
            />
          </div>
        </motion.div>

        {/* Exact 4 Nutri Elan Trust Promise Cards Above Full-Bleed Food Gallery */}
        <div className="pt-2 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {trustPromises.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.line1}-${item.line2}`}
                  className="flex items-center gap-4 px-5 py-5 rounded-2xl bg-white border border-[#DCEEFB] shadow-[0_10px_28px_-20px_rgba(21,101,192,0.22)] hover:border-[#9CCAF7] hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h3 className="font-sans text-[13px] sm:text-sm font-bold text-[#0E2A47] leading-snug">
                    <span className="block">{item.line1}</span>
                    <span className="block">{item.line2}</span>
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge 6-Photo Appetizing Food Strip Right Above the Footer */}
      <div className="w-full grid grid-cols-3 md:grid-cols-6 gap-0 border-t border-[#DCEEFB]">
        {FOOD_GALLERY_TILES.map((tile) => (
          <Link
            key={tile.src}
            href="/shop"
            aria-label={`Explore Nutri Elan snacks — ${tile.alt}`}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F5F9FD] block"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="(max-width: 768px) 33vw, 17vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0E2A47]/0 group-hover:bg-[#0E2A47]/10 transition-colors duration-300"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};
