import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  // Real parent testimonials from nutrielan.com
  const reviews = [
    {
      name: 'Sana',
      role: 'Verified Parent',
      product: 'School Lunchbox Favourite',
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
      product: 'Crunchy Ragi Range',
      quote:
        'Perfectly crunchy and tasty. A wholesome traditional snack that my whole family enjoys every evening.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-white/50 backdrop-blur-sm border-t border-forest-900/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#B56537]">
              Parent Voices
            </span>
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-forest-950 leading-[1.06]">
            Trusted at <span className="italic text-[#B56537]">family tables.</span>
          </h2>
        </motion.div>

        {/* Kinfolk-style Editorial Pull-Quote Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-forest-900/15 border-y border-forest-900/15">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="py-9 md:py-10 md:px-9 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#C69B56] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="font-serif italic text-xl sm:text-2xl text-forest-950 leading-[1.45]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 pt-4 border-t border-forest-900/10 flex items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-semibold text-forest-950 block">{rev.name}</span>
                  <span className="text-[11px] font-mono text-[#7C736B]">{rev.role}</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#B56537]">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Grand Velvet-Forest & Brass Closing CTA Plaque */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65 }}
          className="rounded-[2.25rem] bg-[#0C1F17] bg-forest-mesh text-oat-100 p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden shadow-[0_32px_90px_rgba(11,29,21,0.28)] ring-1 ring-[#C69B56]/30"
        >
          <div
            className="absolute inset-3.5 rounded-[1.65rem] border border-[#C69B56]/20 pointer-events-none"
            aria-hidden="true"
          />

          <div
            className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl translate-x-1/3 -translate-y-1/3"
            style={{ background: 'radial-gradient(circle, #D4A75A 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#D8B472] block mb-3">
              Complimentary Shipping Above ₹499
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-normal text-oat-50 leading-[1.08]">
              Elevate your family&apos;s <span className="italic text-[#E6CE9F]">everyday pantry.</span>
            </h3>
            <p className="mt-3 text-sm text-oat-200/75 leading-relaxed">
              Freshly packed in Bengaluru and delivered across India within 3–5 business days.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-oat-100 text-forest-950 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D8B472] transition-colors group"
            >
              <span>Shop All Editions</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#C69B56]/40 text-oat-100 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-oat-100/10 transition-colors"
            >
              <span>Bulk &amp; School Orders</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
