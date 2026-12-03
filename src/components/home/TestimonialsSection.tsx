import React from 'react';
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
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const TestimonialsSection: React.FC = () => {
  const { addBundle } = useCart();
  const bundlePrice = PRODUCTS.reduce((sum, p) => sum + p.mrp, 0);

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
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Editorial Luxury Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0C458F]/15 pb-8"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.28em] text-[#0C458F]">
                4.9 / 5.0 · Verified Indian Families
              </p>
            </div>
            <h2 className="editorial-display text-4xl sm:text-5xl text-[#061836]">
              Happy parents,{' '}
              <span className="italic font-normal text-[#0C458F]">healthy kids.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#D9A036]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="ml-2 text-xs font-mono font-bold text-[#061836]">
              Loved across India
            </span>
          </div>
        </motion.div>

        {/* Sculptural Frameless 3-Column Editorial Quote Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0C458F]/15">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="py-8 md:py-2 md:px-9 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 flex flex-col justify-between gap-7"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-[#D9B46A]/65 select-none -mb-3"
                  >
                    &ldquo;
                  </span>
                  <div className="flex items-center gap-0.5 text-[#D9A036]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="font-serif text-xl sm:text-[1.35rem] text-[#061836] leading-[1.55]">
                  {rev.quote}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-2 text-xs pt-4 border-t border-[#0C458F]/10">
                <div>
                  <span className="font-bold text-[#061836] block">{rev.name}</span>
                  <span className="text-[#4A5B72]">{rev.role}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#0C458F]">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Calm Horizontal 4-Pillar Trust Ledger */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-10 border-y border-[#0C458F]/15">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#F2F8FD] ring-1 ring-[#D9B46A]/35 text-[#061836] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-bold text-[#061836] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#4A5B72] mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Signature Midnight-Navy Collector's Box Closing Callout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[2.5rem] bg-gradient-to-br from-[#061836] via-[#0B2D64] to-[#0C458F] text-white overflow-hidden shadow-[0_38px_90px_-24px_rgba(6,24,54,0.48)] ring-1 ring-[#FEF4DF]/20 grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          {/* Left Copy & Luxury Dual CTAs */}
          <div className="lg:col-span-6 p-9 sm:p-12 lg:p-14 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
              <p className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#FEF4DF]">
                Free Shipping ₹499+ · Code DASARA10 (10% OFF)
              </p>
            </div>
            <h3 className="editorial-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.04]">
              Upgrade your child&apos;s{' '}
              <span className="italic font-normal text-[#FEF4DF]">snack box</span> today.
            </h3>
            <p className="text-sm sm:text-base text-[#DCEBFA]/90 leading-relaxed max-w-md">
              All four zero-maida millet &amp; ragi recipes freshly packed in Bengaluru and
              delivered across India in 3–5 business days.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Box' })
                }
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#FEF4DF] hover:bg-white text-[#061836] text-xs sm:text-sm font-extrabold tracking-wide transition-colors shadow-lg active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4 text-[#9A6310]" />
                <span>Add 4-Pack Taster · ₹{bundlePrice}</span>
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#FEF4DF]/30 text-white text-xs sm:text-sm font-bold hover:bg-white/10 transition-colors group"
              >
                <span>Shop All Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right 16:9 Commercial Studio Group Lineup Photograph */}
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] lg:min-h-[400px] overflow-hidden">
            <Image
              src="/products/studio/nutri-elan-lineup.webp"
              alt="Complete Nutri Elan 4-pack studio lineup: Nutri Ragi Mix, Choco Millet Nutri Bar, Millet Nutri Bar, and Ragi Bhel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-28 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to right, rgba(9,40,90,0.92) 0%, rgba(9,40,90,0) 100%)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
