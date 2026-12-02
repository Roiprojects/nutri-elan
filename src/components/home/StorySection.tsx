import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section className="relative bg-[#EAF4FD] text-[#0F223D] overflow-hidden py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 6 Cols: Calm, Emotionally Authentic Two-Mothers Story (Zero Fluff) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#0C458F]">
              Our Story · Bengaluru
            </p>

            <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#0F223D] leading-[1.06]">
              Nourishing with{' '}
              <span className="text-[#0C458F] font-serif italic font-semibold">love.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#1E3552] leading-[1.8] font-medium">
              At Nutri Elan, we are not just business owners — we are two mothers who refused to
              choose between snacks children genuinely enjoy and nutrition parents can trust.
            </p>

            <p className="text-sm sm:text-base text-[#4A5B72] leading-[1.8]">
              Every batch starts with whole ancient millets, sprouted ragi, roasted nuts, and
              natural dates — prepared under strict FSSAI hygiene so healthy eating never feels
              like a compromise.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/story"
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-sm font-bold shadow-md transition-all group"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F223D]">
                <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                <span>FSSAI Certified Kitchen</span>
              </span>
            </div>
          </motion.div>

          {/* Right 6 Cols: Clean Full-Bleed Motion Craft Frame (No Repeated 4-Pack Grid!) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] w-full rounded-[2.25rem] overflow-hidden bg-[#0A2652] shadow-[0_30px_70px_-22px_rgba(12,69,143,0.28)]">
              <video
                src="/nutrielan/videos/nutri-ragi-mix.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2652]/80 via-[#0A2652]/10 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A3D1C2] font-bold">
                  Two Mothers&apos; Promise
                </p>
                <p className="font-serif italic text-xl sm:text-2xl text-white leading-snug">
                  &ldquo;Real ingredients never need artificial chemistry to taste wonderful.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
