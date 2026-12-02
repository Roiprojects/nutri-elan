import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const StorySection: React.FC = () => {
  const principles = [
    'Built with a parent-first mindset where clarity, safety, and calm design come first.',
    'Combines traditional Indian supergrains with modern food science & FSSAI hygiene.',
    'Crafted for daily use, easy digestion, and long-term childhood health foundations.',
  ];

  const cardTints = [
    'bg-[#FEF5E3] border-[#F7D081]/60',
    'bg-[#E6F6F0] border-[#A3D1C2]/60',
    'bg-[#FFFFFF] border-[#0C458F]/15',
    'bg-[#F4F9FE] border-[#0C458F]/15',
  ];

  return (
    <section className="relative bg-[#E3F1FC] text-[#0F223D] overflow-hidden">
      {/* Iconic Scalloped / Wavy Top Divider echoing nutrielan.com's About Us band */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,0 L1440,0 L1440,24 C1240,64 1020,4 780,34 C540,64 260,8 0,34 Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic nutrielan.com About Us Copy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] border border-[#0C458F]/15 shadow-xs">
              About Us
            </span>

            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F223D] leading-[1.08]">
              Nourishing with{' '}
              <span className="text-[#0C458F] font-serif italic font-semibold">Love</span>
            </h2>

            <p className="text-base text-[#2D415B] leading-[1.8]">
              Nutri Elan Foods Pvt. Ltd. is a baby and early-childhood nutrition company focused on
              creating safe, gentle, and trustworthy nutrition products for babies, toddlers, and
              growing families.
            </p>

            <p className="text-sm text-[#4A5B72] leading-[1.8]">
              The brand is built with a parent-first mindset, where clarity, safety, and calm
              design matter more than loud visuals or exaggerated claims. We combine traditional
              Indian nutrition with modern food science so every product supports daily use, easy
              digestion, and long-term health foundations.
            </p>

            <ul className="space-y-3 pt-1">
              {principles.map((p) => (
                <li key={p} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-[#0F223D]">
                  <CheckCircle2 className="w-4 h-4 text-[#2E9E52] flex-shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/story"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0C458F] text-white text-sm font-bold hover:bg-[#083269] transition-colors shadow-md group"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Crisp White-Framed 4-Pack Bento Showcase (Official products/ PNGs) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative w-full rounded-[2.25rem] bg-white/95 backdrop-blur-md border border-[#0C458F]/15 shadow-[0_28px_70px_rgba(12,69,143,0.12)] p-6 sm:p-8">
              <div className="flex items-center justify-between text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0C458F] mb-6">
                <span>Bengaluru Kitchen</span>
                <span className="text-[#2E9E52]">4 Clean Recipes</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {PRODUCTS.map((prod, idx) => (
                  <Link
                    key={prod.id}
                    href={`/products/${prod.slug}`}
                    className={`group relative rounded-2xl p-4 sm:p-5 border flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${cardTints[idx % cardTints.length]}`}
                  >
                    <div className="relative w-full h-36 sm:h-44">
                      <Image
                        src={prod.primaryImage}
                        alt={prod.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 240px"
                        className="object-contain p-1 drop-shadow-[0_14px_18px_rgba(12,69,143,0.16)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-2 font-sans text-xs sm:text-sm font-bold text-[#0F223D] text-center group-hover:text-[#0C458F]">
                      {prod.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Floating Philosophy Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white rounded-2xl p-5 shadow-xl border border-[#0C458F]/15 max-w-xs z-20">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0C458F] block">
                Parent-First Promise
              </span>
              <p className="font-serif italic text-base text-[#0F223D] mt-1 leading-snug">
                &ldquo;Real ingredients never need artificial chemistry to taste wonderful.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Organic Wave Transition */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,26 C280,66 560,2 860,36 C1120,64 1300,14 1440,30 L1440,60 L0,60 Z"
            fill="#0A2652"
          />
        </svg>
      </div>
    </section>
  );
};
