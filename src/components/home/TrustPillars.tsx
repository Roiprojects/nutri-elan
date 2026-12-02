import React from 'react';
import { motion } from 'framer-motion';

export const TrustPillars: React.FC = () => {
  const marqueeItems = [
    'Sprouted Finger Millet',
    'Zero Maida & Palm Oil',
    'Bengaluru Small-Batch Kitchen',
    'Sun-Ripened Arabian Dates',
    'Parent-First Clean Labels',
    'FSSAI Certified Purity',
  ];

  const ledger = [
    {
      numeral: 'I.',
      title: 'Ancient Indian Supergrains',
      desc: 'Sprouted ragi, little millet, and jowar — naturally abundant in bioavailable calcium, iron, and dietary fibre.',
    },
    {
      numeral: 'II.',
      title: 'Zero Maida & Preservatives',
      desc: 'Never refined flour, never palm oil, and never artificial flavourings — only honest pantry ingredients.',
    },
    {
      numeral: 'III.',
      title: 'Radical Label Clarity',
      desc: 'Every single ingredient and lab-verified nutritional value is printed transparently on the back of each pack.',
    },
    {
      numeral: 'IV.',
      title: 'Fresh from Bengaluru',
      desc: 'Small-batch crafted in FSSAI-licensed kitchens and dispatched nationwide within 24–48 hours.',
    },
  ];

  return (
    <section className="relative bg-white/60 backdrop-blur-md border-y border-forest-900/10 overflow-hidden">
      {/* Upper Kinetic Editorial Ticker Ribbon */}
      <div className="border-b border-forest-900/10 py-3.5 bg-[#0C1F17] text-oat-100 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((phrase, idx) => (
            <div key={`${phrase}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif italic text-sm sm:text-base tracking-wide text-[#E6CE9F]">
                {phrase}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C69B56]/70" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Lower 4-Column Roman Numeral Editorial Ledger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-forest-900/10">
          {ledger.map((item, idx) => (
            <motion.div
              key={item.numeral}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="py-5 sm:py-4 lg:py-0 lg:px-7 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="font-serif italic text-xl text-[#B56537] block mb-2.5">
                {item.numeral}
              </span>
              <h3 className="font-serif text-lg font-medium text-forest-950 leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-[#635B55] leading-[1.7]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
