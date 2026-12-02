import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const StorySection: React.FC = () => {
  const principles = [
    {
      num: '01',
      text: 'Parent-first mindset where clarity and safety matter more than loud marketing claims.',
    },
    {
      num: '02',
      text: 'Traditional Indian supergrains paired with modern food science and FSSAI hygiene.',
    },
    {
      num: '03',
      text: 'Designed for daily lunchboxes, easy digestion, and long-term growth foundations.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Brand Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-px bg-[#C69B56]" aria-hidden="true" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#B56537]">
                Nourishing with Love
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal tracking-[-0.02em] text-forest-950 leading-[1.05]">
              Thoughtfully made.
              <br />
              <span className="italic text-[#B56537]">Simply enjoyed.</span>
            </h2>

            <p className="text-base text-[#4C4641] leading-[1.8]">
              Nutri Elan Foods Pvt. Ltd. is a Bengaluru-based kids and family nutrition house
              focused on creating safe, gentle, and trustworthy foods for growing children.
            </p>

            <p className="text-sm text-[#635B55] leading-[1.8]">
              We bring together Karnataka&apos;s rich heritage of finger millet (ragi), little millet,
              and jowar with sun-dried dates, pure cocoa, and roasted nuts — so everyday eating
              feels calm, honest, and joyful.
            </p>

            {/* Numbered Hairline Manifesto */}
            <div className="divide-y divide-forest-900/10 border-y border-forest-900/10">
              {principles.map((p) => (
                <div key={p.num} className="py-3.5 flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-[#B56537] flex-shrink-0">
                    {p.num}
                  </span>
                  <span className="text-xs sm:text-sm text-forest-950/90 leading-relaxed">
                    {p.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/story"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest-950 text-oat-50 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B56537] transition-colors shadow-sm group"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Velvet Gallery Frame of the 4 Official Products */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative w-full rounded-[2.25rem] bg-[#0C1F17] bg-forest-mesh border border-[#C69B56]/30 shadow-[0_32px_90px_rgba(11,29,21,0.28)] p-7 sm:p-10 overflow-hidden">
              {/* Brass architectural inner frame */}
              <div
                className="absolute inset-3.5 rounded-[1.65rem] border border-[#C69B56]/20 pointer-events-none"
                aria-hidden="true"
              />

              {/* Overhead warm gallery light */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[280px] pointer-events-none opacity-35 blur-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse at top, rgba(226, 191, 128, 0.6) 0%, transparent 70%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[#E6CE9F]/75 mb-7">
                <span>Bengaluru Kitchen</span>
                <span>4 Signature Recipes</span>
              </div>

              {/* 2x2 Sculpted Museum Display */}
              <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-5">
                {PRODUCTS.map((prod, idx) => (
                  <Link
                    key={prod.id}
                    href={`/products/${prod.slug}`}
                    className="group relative rounded-2xl p-4 sm:p-5 bg-white/[0.04] hover:bg-white/[0.08] border border-[#C69B56]/15 hover:border-[#C69B56]/40 flex flex-col items-center justify-center transition-all duration-300"
                  >
                    <div className="relative w-full h-36 sm:h-44">
                      <Image
                        src={prod.primaryImage}
                        alt={prod.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 240px"
                        className="object-contain p-1 drop-shadow-[0_18px_24px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.18em] text-[#D8B472]">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-sm font-medium text-oat-50 text-center mt-0.5">
                      {prod.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Brass-accented Editorial Pull-Quote Plaque */}
            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-7 bg-[#FFFDF9]/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-[#C69B56]/35 max-w-xs z-20">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B56537] block">
                Our Philosophy
              </span>
              <p className="font-serif italic text-lg text-forest-950 mt-1.5 leading-snug">
                &ldquo;Honest grains never need artificial chemistry to taste extraordinary.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
