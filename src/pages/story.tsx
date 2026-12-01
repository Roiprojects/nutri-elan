import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ShieldCheck, Heart, Sparkles, Award, ArrowRight } from 'lucide-react';

export default function StoryPage() {
  return (
    <>
      <Head>
        <title>Our Story | Nutri Elan Clean Food Philosophy</title>
        <meta
          name="description"
          content="Learn why we founded Nutri Elan in Bangalore: to create clean, wholesome, ancient grain nutrition that children truly love."
        />
      </Head>

      <Header theme="light" />

      <div className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              From Our Kitchen to Yours
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-aubergine-950 leading-tight">
              Rooted in Tradition, Crafted for Modern Kids.
            </h1>
            <p className="mt-4 text-base text-aubergine-800/80 leading-relaxed">
              Nutri Elan began with a mother’s search for honest children’s snacks that didn't compromise on real nourishment.
            </p>
          </div>

          {/* Hero Banner */}
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl border border-ivory-300">
            <Image
              src="/nutrielan/poster.webp"
              alt="Harvest grains and seeds"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aubergine-950/80 via-transparent to-transparent flex items-end p-8">
              <p className="font-serif text-xl sm:text-2xl text-ivory-50 max-w-xl font-medium">
                “When food is made from real ingredients, you don’t need artificial chemistry to make it delicious.”
              </p>
            </div>
          </div>

          {/* Story Content */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-sm space-y-8 text-aubergine-800 leading-relaxed text-base">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-aubergine-950 mb-4">
                The Dilemma Every Parent Faces
              </h2>
              <p>
                Walking down the supermarket snack aisle today can feel discouraging. Colorful packaging designed for children often masks high fructose corn syrup, palm oil, refined maida, and chemical flavour enhancers. Even foods marketed as "healthy" frequently list refined sugar as their first or second ingredient.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-aubergine-950 mb-4">
                Rediscovering Ancient Super-Grains
              </h2>
              <p>
                We turned to what generations of Indian families have thrived upon: millets like Ragi (Finger Millet), Little Millet (Samai), and Jowar (Sorghum). These dryland crops are naturally rich in bioavailable calcium, dietary fiber, iron, and micronutrients.
              </p>
              <p className="mt-4">
                We paired these super-grains with wholesome kitchen staples: California almonds, slow-roasted cashews, pumpkin seeds, luscious Arabian dates, and pure golden jaggery.
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              <div className="p-6 bg-ivory-50 rounded-2xl border border-ivory-200 space-y-2">
                <Heart className="w-6 h-6 text-elan-orange" />
                <h3 className="font-serif text-base font-bold text-aubergine-950">
                  Zero Refined Sugar
                </h3>
                <p className="text-xs text-aubergine-700">
                  Sweetened solely with sun-dried dates, natural syrups, and iron-rich jaggery round.
                </p>
              </div>

              <div className="p-6 bg-ivory-50 rounded-2xl border border-ivory-200 space-y-2">
                <ShieldCheck className="w-6 h-6 text-elan-green" />
                <h3 className="font-serif text-base font-bold text-aubergine-950">
                  FSSAI Certified
                </h3>
                <p className="text-xs text-aubergine-700">
                  Manufactured and packaged in state-of-the-art licensed facilities in Bengaluru.
                </p>
              </div>

              <div className="p-6 bg-ivory-50 rounded-2xl border border-ivory-200 space-y-2">
                <Sparkles className="w-6 h-6 text-champagne-500" />
                <h3 className="font-serif text-base font-bold text-aubergine-950">
                  Kid-Approved Taste
                </h3>
                <p className="text-xs text-aubergine-700">
                  Tested and loved by toddlers, school kids, and discerning parents alike.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-ivory-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="font-serif text-lg font-bold text-aubergine-950 block">
                  Experience the Goodness
                </span>
                <span className="text-xs text-gray-500">
                  Explore our four handcrafted signature creations.
                </span>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 bg-aubergine-950 text-ivory-50 text-xs font-bold rounded-full hover:bg-champagne-500 hover:text-aubergine-950 transition-colors"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
