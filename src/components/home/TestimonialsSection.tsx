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
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#F5FAFF] via-[#EEF6FE] to-[#E3F2FD] relative overflow-hidden border-t border-[#C4E1FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* AIDA STAGE 3 (DESIRE — SOCIAL PROOF) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1565C0]/15 pb-8"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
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

        {/* Clean 3-Column Light-Blue Editorial Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="rounded-[1.75rem] bg-white/90 border border-[#B9DCFA] p-7 shadow-xs flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-[#7BB8F5] select-none -mb-3"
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

              <footer className="flex items-center justify-between gap-2 text-xs pt-4 border-t border-[#E3F2FD]">
                <div>
                  <span className="font-extrabold text-[#0E2A47] block">{rev.name}</span>
                  <span className="text-[#4A6B8C]">{rev.role}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-bold text-[#1565C0]">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Calm 4-Pillar Trust Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-y border-[#1565C0]/15">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white border border-[#B9DCFA] text-[#1565C0] flex items-center justify-center flex-shrink-0 shadow-2xs">
                  <Icon className="w-5 h-5 stroke-[1.9]" />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-extrabold text-[#0E2A47] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#2B4C6F] mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* AIDA STAGE 4 — ACTION: LUMINOUS LIGHT-BLUE DUAL-OFFER CONVERSION BOX */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[2.5rem] bg-gradient-to-br from-[#CEE7FC] via-[#E4F2FE] to-[#F5FAFF] text-[#0E2A47] overflow-hidden shadow-[0_32px_80px_-24px_rgba(21,101,192,0.22)] border border-[#9CCBF7] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Copy & Two Zero-Friction Action Offers */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-white/95 border border-[#9CCBF7] text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0]">
              <Tag className="w-3.5 h-3.5" />
              <span>Code DASARA10: 10% OFF ₹399+ · Free Ship ₹499+</span>
            </div>

            <h3 className="editorial-display text-3xl sm:text-4xl lg:text-5xl text-[#0E2A47] leading-[1.04]">
              Ready to upgrade their{' '}
              <span className="italic font-normal text-[#1565C0]">snack box</span> today?
            </h3>

            <p className="text-sm sm:text-base text-[#2B4C6F] leading-relaxed max-w-md">
              Taste all four zero-maida recipes in one tap — freshly packed in Bengaluru and
              delivered across India in 3–5 business days.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleSingleBox}
                className={`btn-shimmer inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs sm:text-sm font-extrabold tracking-wide transition-all shadow-md active:scale-[0.98] ${
                  actionAdded === 'single'
                    ? 'bg-[#2E9E52] text-white'
                    : 'bg-[#1565C0] hover:bg-[#0C458F] text-white'
                }`}
              >
                {actionAdded === 'single' ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>4-Pack Taster Added!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#DCEEFB]" />
                    <span>Add 4-Pack Taster · ₹{singleBundlePrice}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleFamilyBox}
                className={`inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs sm:text-sm font-bold border transition-all active:scale-[0.98] ${
                  actionAdded === 'family'
                    ? 'bg-[#2E9E52] border-[#2E9E52] text-white'
                    : 'bg-white hover:bg-[#DCEEFB] border-[#7BB8F5] text-[#1565C0]'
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
                      8-Pack Box · ₹{familyBoxDiscounted}{' '}
                      <span className="line-through opacity-55 font-normal">₹{familyBoxFull}</span>
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#2B4C6F] pt-1">
              <span>✓ 0% Maida</span>
              <span>✓ 24–48h Dispatch</span>
              <Link href="/shop" className="text-[#1565C0] underline underline-offset-4 hover:text-[#0E2A47]">
                Or build your own box →
              </Link>
            </div>
          </div>

          {/* Right 16:9 Commercial Studio 4-Pack Lineup Photograph */}
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] lg:min-h-[410px] overflow-hidden">
            <Image
              src="/products/studio/nutri-elan-lineup.webp"
              alt="Complete Nutri Elan 4-pack studio lineup: Nutri Ragi Mix, Choco Millet Nutri Bar, Millet Nutri Bar, and Ragi Bhel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to right, rgba(235,245,254,0.88) 0%, rgba(235,245,254,0) 100%)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
