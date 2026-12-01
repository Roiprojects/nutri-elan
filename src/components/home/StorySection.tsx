import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#F7EEDF] relative overflow-hidden">
      {/* Soft ambient glow */}
      <div
        className="absolute top-1/2 right-0 w-[500px] h-[500px] pointer-events-none opacity-20 blur-3xl -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, #E8DCB9 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left Column: Editorial Text */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Eyebrow */}
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-burgundy/70">
              Our story
            </p>

            {/* Main heading */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-plum leading-[1.08]">
              Thoughtfully made.
              <br />
              Simply enjoyed.
            </h2>

            {/* Fine divider */}
            <div className="w-16 h-px bg-brand-burgundy/40" />

            <p className="text-base sm:text-lg text-brand-body/90 leading-relaxed max-w-lg font-sans">
              From carefully chosen ingredients to kid-friendly favourites, Nutri Elan brings
              wholesome, delicious options to your everyday table.
            </p>

            <p className="text-sm text-brand-body/70 leading-relaxed max-w-lg font-sans">
              Rooted in Karnataka's rich tradition of supergrains — finger millet (ragi), little millet,
              and jowar — combined with sun-dried dates, raw cocoa, and roasted nuts.
            </p>

            <div className="pt-2">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 text-base font-serif font-medium text-brand-plum hover:text-brand-burgundy transition-colors duration-200 group border-b border-brand-plum/25 hover:border-brand-burgundy/60 pb-0.5"
              >
                <span>Our story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(53,16,29,0.18)] border border-[rgba(53,16,29,0.1)]">
              <Image
                src="/images/story-still.jpg"
                alt="Nutri Elan wholesome grains: finger millet in ceramic bowl, rolled oats, almonds on rustic wood"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Warm overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                  background:
                    'radial-gradient(circle at 10% 20%, rgba(247,238,223,0.7) 0%, transparent 55%)',
                }}
              />
            </div>

            {/* Decorative floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-brand-burgundy/8 blur-xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
