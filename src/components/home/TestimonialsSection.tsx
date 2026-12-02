import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, ArrowRight, ShieldCheck, Leaf, HeartHandshake, PackageCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  // Real parent reviews from nutrielan.com paired with official Nutri Elan cutouts
  const reviews = [
    {
      name: 'Sana',
      role: 'Verified Parent',
      product: 'Choco Millet Nutri Bar',
      productImg: '/products/official/choco-millet-front.png',
      quote:
        'Nutri Elan products are perfect for school snack boxes. Kids enjoy them and parents feel good too.',
    },
    {
      name: 'Rohini',
      role: 'Verified Parent',
      product: 'Millet Nutri Bar',
      productImg: '/products/official/millet-bar-front.png',
      quote:
        'The Millet Nutri Bar tastes really good. Perfect balance of nutrition and flavor.',
    },
    {
      name: 'Rohini M.',
      role: 'Verified Family Customer',
      product: 'Ragi Bhel',
      productImg: '/products/official/ragi-bhel-front.png',
      quote:
        'Perfectly crunchy and tasty. A wholesome healthy snack that my whole family enjoys every evening.',
    },
  ];

  // Directly mirrors the 4 blue-icon trust pillars on nutrielan.com
  const trustItems = [
    {
      icon: ShieldCheck,
      title: 'Safe & Parent-Trusted',
      desc: 'FSSAI certified small-batch recipes',
    },
    {
      icon: Leaf,
      title: '100% Natural & Preservative-Free',
      desc: 'Zero maida, zero refined palm oil',
    },
    {
      icon: HeartHandshake,
      title: 'Nutrient-Dense for Growth',
      desc: 'Whole millets, nuts, dates & seeds',
    },
    {
      icon: PackageCheck,
      title: 'Freshly Packed & Hygienic',
      desc: 'Dispatched in 24–48 hrs from Bengaluru',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Two-Tone Heading directly matching nutrielan.com + Verified Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF4DF] border border-[#F7D081]/70 text-[11px] font-mono font-bold text-[#9A6310]">
            <Star className="w-3.5 h-3.5 fill-[#E59A2E] text-[#E59A2E]" />
            <span>4.9 / 5.0 · Loved by Indian Families</span>
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F223D]">
            Happy Parents,{' '}
            <span className="text-[#0C458F] font-serif italic font-semibold">Healthy Kids</span>
          </h2>
        </motion.div>

        {/* 3 Product-Paired Soft-Ice Review Cards (echoing nutrielan.com enhanced 20x) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.blockquote
              key={`${rev.name}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative bg-white rounded-[2rem] p-6 sm:p-7 border border-[#0C458F]/15 shadow-xs hover:shadow-[0_24px_55px_-20px_rgba(12,69,143,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                {/* Real Official Pack Cutout Thumbnail */}
                <div className="relative w-16 h-20 rounded-2xl bg-gradient-to-b from-[#F2F8FD] to-[#FEF5E3] border border-[#0C458F]/10 p-1.5 flex-shrink-0 shadow-xs">
                  <Image
                    src={rev.productImg}
                    alt={rev.product}
                    fill
                    sizes="64px"
                    className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-0.5 text-[#E59A2E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#0F223D] leading-relaxed font-medium">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#0C458F]/10 flex items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-extrabold text-[#0F223D] block">{rev.name}</span>
                  <span className="text-[11px] text-[#4A5B72]">{rev.role}</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#F2F8FD] text-[#0C458F] border border-[#0C458F]/15">
                  {rev.product}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* 4 Royal Cobalt Trust Badges Strip (echoing nutrielan.com's 4 trust icons) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-[#F2F8FD] rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 bg-white rounded-2xl p-4 border border-[#0C458F]/10 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 stroke-[2]" />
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

        {/* Closing Royal Cobalt Blue CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="rounded-[2.25rem] bg-gradient-to-r from-[#0C458F] via-[#124FA0] to-[#0A2652] text-white p-9 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden shadow-[0_28px_75px_rgba(12,69,143,0.28)]"
        >
          <div
            className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none opacity-25 blur-3xl translate-x-1/3 -translate-y-1/3"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute left-0 bottom-0 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl -translate-x-1/4 translate-y-1/3"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#FEF4DF] mb-3">
              Free Shipping Above ₹499
            </span>
            <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.08]">
              Upgrade your child&apos;s{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">snack box</span> today.
            </h3>
            <p className="mt-3 text-sm text-[#DCEBFA] leading-relaxed">
              Freshly packed in Bengaluru and delivered across India within 3–5 business days.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0C458F] text-sm font-bold hover:bg-[#FEF4DF] transition-colors shadow-md group"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/15 transition-colors"
            >
              <span>Bulk &amp; School Orders</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
