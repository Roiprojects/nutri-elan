import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, ArrowRight, ShieldCheck, Leaf, HeartHandshake, PackageCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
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
    { icon: Leaf, title: '0% Maida & Preservatives', desc: '100% natural grains' },
    { icon: HeartHandshake, title: 'Nutrient-Dense', desc: 'Millets, nuts, dates & seeds' },
    { icon: PackageCheck, title: 'Freshly Packed', desc: '24–48 hr Bengaluru dispatch' },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0C458F]/15 pb-8"
        >
          <div>
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#0C458F] mb-2">
              4.9 / 5.0 · Verified Indian Families
            </p>
            <h2 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0F223D]">
              Happy parents,{' '}
              <span className="text-[#0C458F] font-serif italic font-semibold">healthy kids.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[#E59A2E]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="ml-2 text-xs font-mono font-bold text-[#0F223D]">
              Loved across India
            </span>
          </div>
        </motion.div>

        {/* Clean Frameless 3-Column Editorial Quote Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0C458F]/15">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="py-8 md:py-2 md:px-8 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-0.5 text-[#E59A2E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-serif text-lg sm:text-xl text-[#0F223D] leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <footer className="flex items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-extrabold text-[#0F223D] block">{rev.name}</span>
                  <span className="text-[#4A5B72]">{rev.role}</span>
                </div>
                <span className="font-mono text-[11px] font-bold text-[#0C458F]">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Calm Horizontal 4-Pillar Trust Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-10 border-y border-[#0C458F]/15">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#EEF6FC] text-[#0C458F] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.9]" />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-extrabold text-[#0F223D] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#4A5B72] mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Flagship Closing Callout Featuring the 16:9 Studio 4-Pack Family Lineup Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="rounded-[2.5rem] bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#082452] text-white overflow-hidden shadow-[0_32px_80px_-24px_rgba(12,69,143,0.42)] grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6 p-9 sm:p-12 lg:p-14 space-y-6 relative z-10">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#FEF4DF]">
              Free Pan-India Shipping Above ₹499
            </p>
            <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.06]">
              Upgrade your child&apos;s{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">snack box</span>{' '}
              today.
            </h3>
            <p className="text-sm sm:text-base text-[#DCEBFA] leading-relaxed max-w-md">
              All four zero-maida recipes freshly packed in Bengaluru and delivered across India in
              3–5 business days.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/shop"
                className="btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#0C458F] text-sm font-extrabold hover:bg-[#FEF4DF] transition-colors shadow-lg group"
              >
                <span>Shop All 4 Packs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/15 transition-colors"
              >
                <span>Bulk &amp; School Orders</span>
              </Link>
            </div>
          </div>

          {/* Right 16:9 Commercial Studio Group Lineup Photograph */}
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] lg:min-h-[380px] overflow-hidden">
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
                  'linear-gradient(to right, rgba(11,55,118,0.85) 0%, rgba(11,55,118,0) 100%)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
