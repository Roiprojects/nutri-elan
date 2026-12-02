import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';

export const TrustPillars: React.FC = () => {
  const pillars = [
    {
      icon: Wheat,
      title: 'Ancient Indian Millets',
      desc: 'Sprouted ragi, little millet, and jowar — naturally rich in calcium, iron, and dietary fibre.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Maida & Preservatives',
      desc: 'No refined flour, no palm oil, and no hidden chemical flavour enhancers in any pack.',
    },
    {
      icon: HeartHandshake,
      title: 'Parent-First Transparency',
      desc: 'Every single ingredient and lab-verified nutrition value is printed openly on front and back.',
    },
    {
      icon: Sparkles,
      title: 'Fresh from Bengaluru',
      desc: 'Small-batch manufactured in FSSAI-licensed kitchens and dispatched within 24–48 hours.',
    },
  ];

  return (
    <section className="bg-white/55 backdrop-blur-md border-y border-forest-900/10 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-forest-900 text-harvest-300 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-forest-900 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#635B55] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
