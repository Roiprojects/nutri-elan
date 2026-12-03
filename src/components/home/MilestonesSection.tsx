import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface MilestoneStage {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  productName: string;
  productSlug: string;
  price: number;
  haloBg: string;
  pillClass: string;
}

const MILESTONE_STAGES: MilestoneStage[] = [
  {
    id: 'little-sprout',
    title: 'Little Sprout',
    subtitle: 'First Foods & Beginnings.',
    image: '/milestones/little-sprout.webp',
    productName: 'Nutri Ragi Mix',
    productSlug: 'nutri-ragi-mix',
    price: 55,
    haloBg: 'from-[#FFF0F4] via-[#FFF6F8] to-[#FFFFFF]',
    pillClass: 'bg-[#FFF0F5] text-[#A23B61] border-[#F7CFE0] group-hover:bg-[#1565C0] group-hover:text-white group-hover:border-[#1565C0]',
  },
  {
    id: 'tiny-explorer',
    title: 'Tiny Explorer',
    subtitle: 'Discovering New Tastes',
    image: '/milestones/tiny-explorer.webp',
    productName: 'Millet Nutri Bar',
    productSlug: 'millet-nutri-bar',
    price: 55,
    haloBg: 'from-[#EBF6FF] via-[#F4FAFF] to-[#FFFFFF]',
    pillClass: 'bg-[#EBF5FE] text-[#1565C0] border-[#C5E2FC] group-hover:bg-[#1565C0] group-hover:text-white group-hover:border-[#1565C0]',
  },
  {
    id: 'little-champion',
    title: 'Little Champion',
    subtitle: 'Growing with Confidence',
    image: '/milestones/little-champion.webp',
    productName: 'Choco Millet Nutri Bar',
    productSlug: 'choco-millet-nutri-bar',
    price: 65,
    haloBg: 'from-[#FFF6E8] via-[#FFFBF3] to-[#FFFFFF]',
    pillClass: 'bg-[#FEF4DF] text-[#9A6310] border-[#F4D9A2] group-hover:bg-[#1565C0] group-hover:text-white group-hover:border-[#1565C0]',
  },
  {
    id: 'strong-steps',
    title: 'Strong Steps',
    subtitle: 'Happy milestones in every bite',
    image: '/milestones/strong-steps.webp',
    productName: 'Ragi Bhel',
    productSlug: 'ragi-bhel',
    price: 55,
    haloBg: 'from-[#ECF9F2] via-[#F4FBF7] to-[#FFFFFF]',
    pillClass: 'bg-[#ECF9F2] text-[#1E6B47] border-[#BBE5CE] group-hover:bg-[#1565C0] group-hover:text-white group-hover:border-[#1565C0]',
  },
];

export const MilestonesSection: React.FC = () => {
  return (
    <section
      id="milestones"
      className="relative bg-white text-[#0E2A47] py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-2.5"
        >
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.26em] text-[#1565C0]">
              Nutrition for Every Stage
            </p>
            <span className="w-6 h-[1.5px] bg-[#3B95EC]" aria-hidden="true" />
          </div>
          <h2 className="editorial-display text-3xl sm:text-5xl text-[#0E2A47] leading-[1.06]">
            Growing{' '}
            <span className="italic font-normal text-[#1565C0]">milestones</span> in every bite.
          </h2>
        </motion.div>

        {/* Airy 4-Column Illustrated Growth Milestones Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8">
          {MILESTONE_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <Link
                href={`/products/${stage.productSlug}`}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                {/* Illustrated Character Medallion — Zero Boxy Borders, Soft Pastel Radial Glow */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-4">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-2 rounded-full bg-gradient-to-b ${stage.haloBg} transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                  <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <Image
                      src={stage.image}
                      alt={`${stage.title} — ${stage.subtitle}`}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-contain drop-shadow-[0_10px_18px_rgba(14,42,71,0.08)]"
                    />
                  </div>
                </div>

                {/* Exact Title & Subtitle From Brand Guidelines */}
                <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#0E2A47] tracking-tight group-hover:text-[#1565C0] transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5A728B] mt-1 leading-snug max-w-[210px]">
                  {stage.subtitle}
                </p>

                {/* Subtle Recommended Pack Pill */}
                <span
                  className={`mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold transition-colors ${stage.pillClass}`}
                >
                  <span>{stage.productName}</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
