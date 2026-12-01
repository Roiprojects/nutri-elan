import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const IngredientSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'choco' | 'millet' | 'ragi-mix' | 'ragi-bhel'>('choco');

  const tabs = [
    {
      id: 'choco' as const,
      label: 'Choco Millet',
      productName: 'Choco Millet Nutri Bar',
      summary:
        'A rich blend of dates, cocoa extract liquid, cocoa powder, dates syrup, honey, cardamom, almond, pumpkin seeds, ghee, jaggery, jowar millet, crisp rolled oats, guar gum, yellow raisins, and cashewnut.',
    },
    {
      id: 'millet' as const,
      label: 'Millet Bar',
      productName: 'Millet Nutri Bar',
      summary:
        'Whole ancient grains power: dates, dates syrup, honey, little millet, cardamom, almond, pumpkin seed, ghee, jaggery, jowar millet, crisp rolled oats, guar gum, yellow raisins, and cashewnut.',
    },
    {
      id: 'ragi-mix' as const,
      label: 'Ragi Mix',
      productName: 'Nutri Ragi Mix',
      summary:
        'Gentle traditional porridge: sprouted ragi, rice, wheat, toor dal, urad dal, chana dal, jeera, pepper, methi, mustard seed, curry leaves, flax seeds, almonds, cashew, walnuts, and peanuts.',
    },
    {
      id: 'ragi-bhel' as const,
      label: 'Ragi Bhel',
      productName: 'Ragi Bhel',
      summary:
        'Crunchy party mix: crispy ragi murmura, peanut, fried gram, fried curry leaves, cashew, coconut slices, sunflower oil, sugar, and chat masala.',
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section className="relative w-full bg-[#35101D] text-[#F7EEDF] overflow-hidden">
      {/* Organic wave top divider — ivory → plum */}
      <div className="w-full overflow-hidden leading-[0] bg-[#F7EEDF]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-20 block"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#35101D"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="py-16 sm:py-24">
        {/* Faint ambient glow */}
        <div
          className="absolute top-1/3 left-0 w-[500px] h-[500px] pointer-events-none opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #780D26 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            {/* Left Column: Ingredient Photography */}
            <motion.div
              className="lg:col-span-6 relative"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] border border-white/10">
                <Image
                  src="/images/ingredients-still.jpg"
                  alt="Nutri Elan whole ingredients: sun-ripened dates, pumpkin seeds, raw cocoa, roasted almonds"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {/* Warm vignette */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#35101D]/50 via-transparent to-black/15 pointer-events-none" />
              </div>
            </motion.div>

            {/* Right Column: Heading, Tabs, Copy */}
            <motion.div
              className="lg:col-span-6 space-y-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Eyebrow */}
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-semibold text-[#F7EEDF]/50">
                Transparency First
              </p>

              {/* Heading */}
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Know every ingredient.
              </h2>

              {/* Product Tabs */}
              <div className="border-b border-white/15 pb-1">
                <nav aria-label="Ingredient tabs by product" className="flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none">
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative pb-3 text-sm sm:text-base font-serif tracking-wide whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 ${
                          isActive ? 'text-white font-semibold' : 'text-white/50 hover:text-white/90'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="activeIngredientUnderline"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#780D26]"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="min-h-[90px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="space-y-2"
                  >
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
                      {currentTab.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CTA Link */}
              <Link
                href="/ingredients"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-serif font-medium text-white/90 hover:text-white transition-colors duration-200 group border-b border-white/25 hover:border-white pb-0.5"
              >
                <span>Explore ingredients</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Organic wave bottom divider — plum → ivory */}
      <div className="w-full overflow-hidden leading-[0] bg-[#F7EEDF]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-20 block"
          style={{ transform: 'rotate(180deg)' }}
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#35101D"
          />
        </svg>
      </div>
    </section>
  );
};
