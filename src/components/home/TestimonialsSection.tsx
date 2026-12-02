import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Quote } from 'lucide-react';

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
    <section className="py-20 sm:py-28 bg-white/45 backdrop-blur-sm border-t border-forest-900/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
            Happy Parents, Healthy Kids
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-[1.08]">
            Trusted at <span className="italic font-normal">family tables.</span>
          </h2>
        </motion.div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-7 border border-forest-900/10 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-0.5 text-harvest-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-forest-900/15" />
                </div>

                <p className="font-serif text-lg sm:text-xl text-forest-900 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-forest-900/10 flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-forest-900 block">{rev.name}</span>
                  <span className="text-[11px] text-[#635B55]">{rev.role}</span>
                </div>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-oat-200 text-forest-900">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Bottom Editorial CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-forest-900 text-oat-100 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden shadow-xl"
        >
          <div
            className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none opacity-25 blur-3xl translate-x-1/3 -translate-y-1/3"
            style={{ background: 'radial-gradient(circle, #D49A3A 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-harvest-300 block mb-2">
              Free Shipping Above ₹499
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Upgrade your child&apos;s snack box today.
            </h3>
            <p className="mt-2.5 text-sm text-oat-200/80 leading-relaxed">
              Freshly packed in Bengaluru and delivered across India within 3–5 business days.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-oat-100 text-forest-900 text-sm font-semibold hover:bg-harvest-300 transition-colors group"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-oat-100/25 text-oat-100 text-sm font-semibold hover:bg-oat-100/10 transition-colors"
            >
              <span>Bulk / School Orders</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
