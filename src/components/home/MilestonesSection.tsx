import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const MilestonesSection: React.FC = () => {
  const milestones = [
    {
      stage: 'Stage I · Little Sprout',
      age: '1+ Years',
      title: 'First foods & gentle beginnings',
      desc: 'Sprouted ragi, roasted dals, almonds & walnuts cooked into a smooth, 5-minute calcium-rich porridge with 0g added sugar.',
      productSlug: 'nutri-ragi-mix',
    },
    {
      stage: 'Stage II · Tiny Explorer',
      age: 'School Days',
      title: 'Steady energy to learn & play',
      desc: 'Little millet, jowar crisp, dates, honey & iron-rich jaggery crafted into a wholesome everyday bar for active school mornings.',
      productSlug: 'millet-nutri-bar',
    },
    {
      stage: 'Stage III · Little Champion',
      age: 'Sweet Cravings',
      title: 'Real cocoa without the junk',
      desc: 'Velvety cocoa blended with crunchy millets, rolled oats & pumpkin seeds — satisfying chocolate cravings the clean way.',
      productSlug: 'choco-millet-nutri-bar',
    },
    {
      stage: 'Stage IV · Strong Steps',
      age: 'Family Table',
      title: 'Happy milestones in every bite',
      desc: 'Crispy ragi murmura tossed with roasted peanuts, fried gram & real coconut slices for guilt-free evening munching.',
      productSlug: 'ragi-bhel',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
            <span className="text-[11px] font-mono font-medium uppercase tracking-[0.26em] text-[#B56537]">
              Nutrition by Milestone
            </span>
            <span className="w-6 h-px bg-[#C69B56]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-forest-950 leading-[1.06]">
            Grows with your child,{' '}
            <span className="italic text-[#B56537]">spoon to snackbox.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#635B55] leading-relaxed">
            Every stage of childhood asks for real nourishment. We match traditional Indian grains
            to the rituals your family reaches for daily.
          </p>
        </motion.div>

        {/* 4 Refined Parchment Editorial Stage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((item, idx) => {
            const product = PRODUCTS.find((p) => p.slug === item.productSlug) || PRODUCTS[0];
            return (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col justify-between bg-white/80 backdrop-blur-md rounded-[1.75rem] p-6 border border-forest-900/10 hover:bg-white hover:border-[#C69B56]/45 hover:shadow-[0_24px_60px_rgba(11,29,21,0.10)] transition-all duration-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-forest-900/10 mb-5">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-[#B56537]">
                      {item.stage}
                    </span>
                    <span className="text-[10px] font-mono text-forest-900/70">
                      {item.age}
                    </span>
                  </div>

                  {/* Serene Parchment Pedestal */}
                  <div className="relative w-full h-44 rounded-2xl bg-gradient-to-b from-[#F6F0E5] to-[#ECE3D3] mb-6 flex items-center justify-center p-4 overflow-hidden">
                    <div className="absolute bottom-3 w-1/2 h-3 bg-forest-950/15 rounded-full blur-md" />
                    <div className="relative w-32 h-36 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1">
                      <Image
                        src={product.primaryImage}
                        alt={product.name}
                        fill
                        sizes="128px"
                        className="object-contain drop-shadow-[0_14px_18px_rgba(11,29,21,0.18)]"
                      />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-forest-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#635B55] leading-[1.7]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-forest-900/10 flex items-center justify-between">
                  <span className="font-serif text-sm font-medium text-forest-950">
                    {product.name}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#B56537] hover:text-forest-950 transition-colors"
                  >
                    <span>₹{product.mrp}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
