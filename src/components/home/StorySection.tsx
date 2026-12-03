import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#F4F8FD] via-[#EEF5FC] to-[#FAF4E8] text-[#061836] overflow-hidden py-24 sm:py-32">
      {/* Subtle Horizontal Hairline Top Rule */}
      <div className="absolute top-0 inset-x-0 h-[1px] hairline-gold opacity-50" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 6 Cols: Calm Kinfolk-Style Two-Mothers Monograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#D9B46A]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.28em] text-[#0C458F]">
                Founders&apos; Monograph · Bengaluru
              </p>
            </div>

            <h2 className="editorial-display text-4xl sm:text-5xl lg:text-[3.75rem] text-[#061836] leading-[1.03]">
              Nourishing with{' '}
              <span className="italic font-normal text-[#0C458F]">intention &amp; love.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#1C3250] leading-[1.8] font-medium border-l-2 border-[#D9B46A] pl-5">
              At Nutri Elan, we are not just food makers — we are two mothers who refused to choose
              between snacks children genuinely delight in and nutrition parents can inspect line by
              line.
            </p>

            <p className="text-sm sm:text-base text-[#4A5B72] leading-[1.85]">
              Every small batch begins with whole ancient millets, sprouted ragi, roasted almonds
              &amp; cashews, pure ghee, and sun-ripened dates — prepared under strict FSSAI hygiene
              in Bengaluru.
            </p>

            {/* Quiet 3-Metric Editorial Hairline Ledger */}
            <div className="grid grid-cols-3 gap-5 py-5 border-y border-[#0C458F]/15">
              <div>
                <span className="font-mono text-2xl font-bold text-[#061836] block">0%</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5B72] mt-1 block">
                  Maida &amp; Junk
                </span>
              </div>
              <div className="border-l border-[#0C458F]/15 pl-5">
                <span className="font-mono text-2xl font-bold text-[#0C458F] block">24–48h</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5B72] mt-1 block">
                  Fresh Dispatch
                </span>
              </div>
              <div className="border-l border-[#0C458F]/15 pl-5">
                <span className="font-mono text-2xl font-bold text-[#2E9E52] block">04</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5B72] mt-1 block">
                  Honest Recipes
                </span>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-6">
              <Link
                href="/story"
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#061836] hover:bg-[#0C458F] text-white text-xs sm:text-sm font-bold tracking-wide shadow-[0_16px_36px_-12px_rgba(6,24,54,0.4)] transition-all group"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 text-[#FEF4DF] transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#061836]">
                <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                <span>FSSAI Certified Kitchen</span>
              </span>
            </div>
          </motion.div>

          {/* Right 6 Cols: Double-Bezel Editorial Craft Motion Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-[2.5rem] p-2.5 bg-white/80 backdrop-blur-md ring-1 ring-[#0C458F]/10 shadow-[0_38px_85px_-26px_rgba(6,24,54,0.28)]">
              <div className="relative aspect-[4/3] w-full rounded-[2rem] overflow-hidden bg-[#061836] ring-1 ring-[#D9B46A]/25">
                <video
                  src="/nutrielan/videos/nutri-ragi-mix.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061836]/85 via-[#061836]/15 to-transparent pointer-events-none" />

                <div className="absolute top-5 left-5">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#061836]/75 backdrop-blur-md border border-[#FEF4DF]/20 text-[10px] font-mono uppercase tracking-[0.22em] text-[#FEF4DF]">
                    Small-Batch Craft
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D9B46A] font-semibold">
                    Two Mothers&apos; Promise
                  </p>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#FEF4DF] leading-snug">
                    &ldquo;Real ingredients never need artificial chemistry to taste wonderful.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
