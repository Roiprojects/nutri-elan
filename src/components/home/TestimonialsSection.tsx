import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Star,
  ArrowRight,
  ShieldCheck,
  Leaf,
  HeartHandshake,
  PackageCheck,
  Sparkles,
  Tag,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const TestimonialsSection: React.FC = () => {
  const { addBundle, applyCoupon } = useCart();
  const [actionAdded, setActionAdded] = useState<'single' | 'family' | null>(null);

  const singleBundlePrice = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);
  const familyBoxFull = singleBundlePrice * 2;
  const familyBoxDiscounted = familyBoxFull - Math.round(familyBoxFull * 0.1);

  const handleSingleBox = () => {
    addBundle(PRODUCTS, 1, { label: '4-Pack Starter Taster Box' });
    setActionAdded('single');
    setTimeout(() => setActionAdded(null), 1800);
  };

  const handleFamilyBox = () => {
    addBundle(PRODUCTS, 2, { label: '8-Pack Family Box (2× Each)' });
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

  const trustItems = [
    { icon: ShieldCheck, title: 'Safe & Parent-Trusted', desc: 'FSSAI certified recipes' },
    { icon: Leaf, title: '0% Maida & Preservatives', desc: '100% natural ancient grains' },
    { icon: HeartHandshake, title: 'Nutrient-Dense', desc: 'Millets, nuts, dates & seeds' },
    { icon: PackageCheck, title: 'Freshly Packed', desc: '24–48 hr Bengaluru dispatch' },
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FFFBF3] via-[#FFFDF8] to-[#FFFFFF] relative overflow-hidden border-t border-[#F4E6C8]/70">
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

        {/* Calm 4-Pillar Trust Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-[#E9E2D0]">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#EBF5FE] border border-[#C5E2FC] text-[#1565C0] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.9]" />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-extrabold text-[#0E2A47] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#4A647E] mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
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

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleSingleBox}
                className={`btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wide transition-all shadow-lg active:scale-[0.98] ${
                  actionAdded === 'single'
                    ? 'bg-[#2E9E52] text-white'
                    : 'bg-[#FEF4DF] hover:bg-white text-[#0E2A47]'
                }`}
              >
                {actionAdded === 'single' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>4-Pack Added!</span>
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
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-bold border transition-all active:scale-[0.98] ${
                  actionAdded === 'family'
                    ? 'bg-[#2E9E52] border-[#2E9E52] text-white'
                    : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                }`}
              >
                {actionAdded === 'family' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>8-Pack Added!</span>
                  </>
                ) : (
                  <>
                    <span>
                      8-Pack · ₹{familyBoxDiscounted}{' '}
                      <span className="line-through opacity-65 font-normal">₹{familyBoxFull}</span>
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

          {/* Right 7 Cols: Wide Uncropped 16:9 Studio 4-Pack Lineup Photograph (ALL 4 PACKS 100% VISIBLE!) */}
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
      </div>
    </section>
  );
};
