import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const StorySection: React.FC = () => {
  const principles = [
    'Parent-first mindset where clarity and safety come before loud marketing claims',
    'Traditional Indian supergrains paired with modern food science & FSSAI hygiene',
    'Designed for daily lunchboxes, easy digestion, and long-term growth foundations',
  ];

  return (
    <section className="py-20 sm:py-28 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block">
              Nourishing with Love
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-[1.08]">
              Thoughtfully made.
              <br />
              <span className="italic font-normal text-terracotta-500">Simply enjoyed.</span>
            </h2>

            <p className="text-base text-[#4B4540] leading-relaxed">
              Nutri Elan Foods Pvt. Ltd. is a Bengaluru-based kids and family nutrition company
              focused on creating safe, gentle, and trustworthy foods for growing children.
            </p>

            <p className="text-sm text-[#635B55] leading-relaxed">
              Built with a parent-first mindset, we combine Karnataka&apos;s rich heritage of finger
              millet (ragi), little millet, and jowar with sun-dried dates, pure cocoa, and roasted
              nuts — so healthy eating feels natural, comforting, and joyful every single day.
            </p>

            {/* 3 Clean Principles */}
            <ul className="space-y-3 pt-2">
              {principles.map((point) => (
                <li key={point} className="flex items-start gap-3 text-xs sm:text-sm text-forest-900 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-elan-green flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest-900 text-oat-100 text-xs sm:text-sm font-semibold hover:bg-terracotta-500 transition-colors shadow-sm group"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Editorial 4-Pack Composition using exclusively official products/ PNGs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative w-full rounded-[2rem] bg-white/75 backdrop-blur-md border border-forest-900/10 shadow-[0_28px_70px_rgba(20,51,38,0.12)] p-6 sm:p-10 overflow-hidden">
              {/* Warm architectural sun glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 40%, rgba(243, 224, 181, 0.55) 0%, rgba(250, 247, 242, 0) 70%)',
                }}
              />

              {/* 2x2 Sculpted Product Showcase Grid */}
              <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-5">
                {PRODUCTS.map((prod, idx) => (
                  <Link
                    key={prod.id}
                    href={`/products/${prod.slug}`}
                    className={`group relative rounded-2xl p-4 sm:p-5 border border-forest-900/10 flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      idx === 0
                        ? 'bg-[#F5EBE4]/80'
                        : idx === 1
                        ? 'bg-[#FBF3E0]/80'
                        : idx === 2
                        ? 'bg-[#E9F1EB]/80'
                        : 'bg-[#FCEEE5]/80'
                    }`}
                  >
                    <div className="relative w-full h-36 sm:h-44">
                      <Image
                        src={prod.primaryImage}
                        alt={prod.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 240px"
                        className="object-contain p-1 drop-shadow-[0_12px_20px_rgba(20,51,38,0.18)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-2 font-serif text-xs sm:text-sm font-semibold text-forest-900 text-center">
                      {prod.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Floating Heritage Quote Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-forest-900/10 max-w-xs z-20">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta-600 font-semibold block">
                Bengaluru Kitchen
              </span>
              <p className="font-serif text-base font-semibold text-forest-900 mt-1 leading-snug">
                &ldquo;Real ingredients never need artificial chemistry to taste wonderful.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
