import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#FFFDF7] to-[#FFFBF2] text-[#0E2A47] overflow-hidden py-20 sm:py-28 border-t border-[#F3E9D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* AIDA STAGE 2 (INTEREST) — PROBLEM -> TWO MOTHERS' SOLUTION */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
                Why Parents Switch · Our Story
              </p>
            </div>

            <h2 className="editorial-display text-4xl sm:text-5xl text-[#0E2A47] leading-[1.06]">
              Honest everyday nutrition —{' '}
              <span className="italic font-normal text-[#1565C0]">snacks &amp; health drink mixes.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#2B4C6F] leading-[1.78]">
              Most store-bought kids&apos; snacks and health drinks force an unfair trade-off —
              loaded with maida, maltodextrin, and refined sugar, or bland &ldquo;health food&rdquo;
              kids refuse to touch. Two Bengaluru mothers built Nutri Elan Foods to craft both
              wholesome ready-to-eat snacks and nourishing powder-based health drink mixes families
              genuinely love.
            </p>

            {/* Clean Problem vs Nutri Elan Standard Contrast */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="rounded-2xl bg-white/75 border border-[#E5DFD2] p-4 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#5B7694] block">
                  Typical Store Options
                </span>
                <ul className="space-y-1.5 text-xs text-[#4A6583]">
                  <li className="flex items-center gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                    <span>Refined maida, palm oil &amp; fillers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                    <span>Artificial flavors &amp; white sugar spikes</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-[#E6C78B] p-4 shadow-sm space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310] block">
                  The Nutri Elan Way
                </span>
                <ul className="space-y-1.5 text-xs text-[#0E2A47] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E52] flex-shrink-0" />
                    <span>Whole millets, sprouted ragi &amp; grain mixes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E52] flex-shrink-0" />
                    <span>Clean snacks &amp; powder health drink mixes</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quiet 3-Metric Proof Ledger */}
            <div className="grid grid-cols-3 gap-5 py-5 border-y border-[#1565C0]/15">
              <div>
                <span className="font-mono text-2xl font-bold text-[#1565C0] block">0%</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#2B4C6F] mt-1 block">
                  Maida &amp; Junk
                </span>
              </div>
              <div className="border-l border-[#1565C0]/15 pl-5">
                <span className="font-mono text-2xl font-bold text-[#1565C0] block">3–4 Days</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#2B4C6F] mt-1 block">
                  Fresh Dispatch
                </span>
              </div>
              <div className="border-l border-[#1565C0]/15 pl-5">
                <span className="font-mono text-2xl font-bold text-[#2E9E52] block">100%</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#2B4C6F] mt-1 block">
                  Clean Labels
                </span>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-6">
              <Link
                href="/story"
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs sm:text-sm font-bold shadow-md transition-all group"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0E2A47]">
                <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                <span>FSSAI Certified Bengaluru Kitchen</span>
              </span>
            </div>
          </motion.div>

          {/* Right 6 Cols: Framed Motion Craft Card on Light Blue */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-[2.25rem] p-2.5 bg-white/85 backdrop-blur-md border border-[#9CCBF7]/75 shadow-[0_32px_75px_-26px_rgba(21,101,192,0.22)]">
              <div className="relative aspect-[4/3] w-full rounded-[1.75rem] overflow-hidden bg-[#D8ECFD]">
                <video
                  src="/nutrielan/videos/nutri-ragi-mix.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  controlsList="nodownload noplaybackrate nopictureinpicture"
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2A47]/80 via-[#0E2A47]/15 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0] shadow-xs">
                    Small-Batch Craft
                  </span>
                </div>

                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#BEE0FD] font-bold">
                    Two Mothers&apos; Promise
                  </p>
                  <p className="font-serif italic text-xl sm:text-2xl text-white leading-snug">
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
