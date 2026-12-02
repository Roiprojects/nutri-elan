import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const MilestonesSection: React.FC = () => {
  const milestones = [
    {
      stage: '01 · Little Sprout',
      age: '1+ Year Toddlers',
      title: 'First foods & gentle beginnings',
      desc: 'Sprouted ragi, slow-roasted dals, almonds & walnuts cooked into a smooth, 5-minute calcium-rich porridge with 0g added sugar.',
      productSlug: 'nutri-ragi-mix',
      accentBg: 'bg-[#E9F1EB]',
    },
    {
      stage: '02 · Tiny Explorer',
      age: 'School Lunchbox',
      title: 'Steady energy to learn & play',
      desc: 'Little millet, jowar crisp, dates, honey & iron-rich jaggery crafted into a wholesome everyday bar for active school mornings.',
      productSlug: 'millet-nutri-bar',
      accentBg: 'bg-[#FBF3E0]',
    },
    {
      stage: '03 · Little Champion',
      age: 'Sweet Cravings',
      title: 'Real cocoa without the junk',
      desc: 'Velvety cocoa blended with crunchy millets, rolled oats & pumpkin seeds — satisfying chocolate cravings the clean way.',
      productSlug: 'choco-millet-nutri-bar',
      accentBg: 'bg-[#F5EBE4]',
    },
    {
      stage: '04 · Strong Steps',
      age: 'Family Crunch',
      title: 'Happy milestones in every bite',
      desc: 'Crispy ragi murmura tossed with roasted peanuts, fried gram & real coconut slices for guilt-free evening munching.',
      productSlug: 'ragi-bhel',
      accentBg: 'bg-[#FCEEE5]',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
            Nutrition for Every Milestone
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-forest-900 leading-[1.08]">
            Grows with your child,{' '}
            <span className="italic font-normal">spoon to snackbox.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#635B55] leading-relaxed">
            Every stage of childhood asks for real nourishment. We match traditional Indian grains
            to the moments your family reaches for every day.
          </p>
        </motion.div>

        {/* 4 Milestone Cards */}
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
                className="group flex flex-col justify-between bg-white/75 backdrop-blur-md rounded-3xl p-6 border border-forest-900/10 hover:bg-white/95 hover:shadow-[0_20px_50px_rgba(20,51,38,0.1)] transition-all duration-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-terracotta-600">
                      {item.stage}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-oat-200 text-forest-900">
                      {item.age}
                    </span>
                  </div>

                  {/* Tinted Mini Stage with Authentic Pack */}
                  <div
                    className={`relative w-full h-36 rounded-2xl ${item.accentBg} mb-5 flex items-center justify-center p-3 overflow-hidden`}
                  >
                    <div className="relative w-28 h-28 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1">
                      <Image
                        src={product.primaryImage}
                        alt={product.name}
                        fill
                        sizes="112px"
                        className="object-contain drop-shadow-md"
                      />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-forest-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#635B55] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-forest-900/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-forest-900">{product.name}</span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-600 hover:text-forest-900 transition-colors"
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
