import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What age group is Nutri Ragi Mix suitable for?',
      a: 'Nutri Ragi Mix is formulated specifically for infants and toddlers aged 1 year and older. It features sprouted finger millet (ragi), whole grains, roasted lentils, and ground nuts to provide easily digestible calcium and iron.',
    },
    {
      q: 'Are your Nutri Bars sweetened with white sugar?',
      a: 'Absolutely not. We do not use refined white sugar, high-fructose corn syrup, or artificial chemical sweeteners. Sweetness comes naturally from dates, dates syrup, pure honey, and iron-rich jaggery round.',
    },
    {
      q: 'Does Nutri Elan contain any Maida or refined palm oil?',
      a: 'Zero maida and zero palm oil. Our products are made using ancient whole grains (ragi, little millet, jowar, crisp rolled oats) and quality cooking media like pure ghee and refined sunflower oil.',
    },
    {
      q: 'How long do Nutri Elan products stay fresh?',
      a: 'Our nutri bars have a shelf life of 6 to 9 months from manufacture when stored in a cool, dry place away from direct sunlight. The Nutri Ragi Mix pouch remains fresh for 6 months.',
    },
    {
      q: 'What are your delivery timelines across India?',
      a: 'We ship orders within 24 to 48 business hours from Bengaluru. Standard delivery arrives within 3 to 5 business days for major metro cities and 5 to 7 days for regional locations.',
    },
    {
      q: 'Is Nutri Elan certified by FSSAI?',
      a: 'Yes. All products are manufactured under strict FSSAI certified conditions (Manufacturer Lic No: 11224999000111) and marketed by Nutri Elan Foods Private Limited (Lic No: 11225334001585).',
    },
  ];

  return (
    <>
      <Head>
        <title>Frequently Asked Questions | Nutri Elan</title>
        <meta
          name="description"
          content="Answers to common questions regarding Nutri Elan products, age suitability, allergens, preparation, and shipping."
        />
      </Head>

      <Header theme="light" />

      <div className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Help Center
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-aubergine-950">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-base text-aubergine-800/80">
              Clear, transparent answers about our wholesome recipes and orders.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-ivory-300 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-base font-bold text-aubergine-950 hover:text-elan-blue transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-champagne-600' : 'text-gray-400'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-aubergine-800/85 leading-relaxed border-t border-ivory-200">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
