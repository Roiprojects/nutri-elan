import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PRODUCTS } from '../data/products';
import { ShieldCheck, Heart, Sparkles, ArrowRight, Play } from 'lucide-react';

export default function StoryPage() {
  return (
    <>
      <Head>
        <title>Our Story | Nutri Elan Parent-First Nutrition</title>
        <meta
          name="description"
          content="Nutri Elan Foods Pvt Ltd combines traditional Indian millet nutrition with modern food science for safe, wholesome everyday kids and family snacks."
        />
      </Head>

      <Header />

      <main id="main-content" className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-terracotta-600 block mb-3">
              Nourishing with Love
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest-900 leading-[1.06]">
              Traditional Indian wisdom,{' '}
              <span className="italic font-normal text-terracotta-500">modern food science.</span>
            </h1>
            <p className="mt-4 text-base text-[#635B55] leading-relaxed">
              Built with a parent-first mindset where clarity, safety, and calm design matter more
              than loud visuals or exaggerated claims.
            </p>
          </div>

          {/* Editorial 4-Pack Studio Showcase Banner (exclusively from products/) */}
          <div className="relative w-full rounded-[2rem] overflow-hidden shadow-xl border border-forest-900/15 bg-forest-900 bg-forest-mesh p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-end mb-8">
              {PRODUCTS.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="group relative h-44 sm:h-56 flex items-end justify-center"
                >
                  <Image
                    src={prod.primaryImage}
                    alt={prod.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 45vw, 22vw"
                    className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>

            <div className="pt-6 border-t border-oat-100/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="font-serif text-xl sm:text-2xl text-oat-50 max-w-xl font-medium">
                &ldquo;When food is crafted from honest whole grains, you never need artificial
                chemistry to make it delicious.&rdquo;
              </p>
              <Link
                href="/#brand-film"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-oat-100 text-forest-900 text-xs font-semibold hover:bg-harvest-300 transition-colors flex-shrink-0 self-start sm:self-auto"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Brand Film</span>
              </Link>
            </div>
          </div>

          {/* Story Content */}
          <div className="bg-white/80 backdrop-blur-md rounded-[2rem] p-8 sm:p-12 border border-forest-900/10 shadow-xs space-y-8 text-[#4B4540] leading-relaxed text-base">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900 mb-3">
                A Parent-First Standard
              </h2>
              <p>
                Nutri Elan Foods Pvt. Ltd. is a Bengaluru-based early-childhood and family
                nutrition company dedicated to creating safe, gentle, and trustworthy foods. Walking
                down supermarket snack aisles, parents are often forced to decode hidden refined
                sugar, palm oil, maida, and artificial flavours masked behind bright cartons.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-900 mb-3">
                Rooted in Ancient Supergrains
              </h2>
              <p>
                We returned to the dryland grains Indian families have trusted for generations:
                Finger Millet (Ragi), Little Millet, and Jowar. Naturally rich in bioavailable
                calcium, dietary fibre, and iron, these supergrains are gently paired with almonds,
                cashews, walnuts, pumpkin seeds, sun-ripened dates, pure cocoa, and unrefined
                jaggery for daily use, easy digestion, and long-term health foundations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
              <div className="p-6 bg-oat-100 rounded-2xl border border-forest-900/10 space-y-2">
                <Heart className="w-5 h-5 text-terracotta-500" />
                <h3 className="font-serif text-lg font-semibold text-forest-900">
                  Zero Maida &amp; Palm Oil
                </h3>
                <p className="text-xs text-[#635B55] leading-relaxed">
                  Clean everyday recipes crafted from whole grains, nuts, seeds, ghee, and natural sweeteners.
                </p>
              </div>

              <div className="p-6 bg-oat-100 rounded-2xl border border-forest-900/10 space-y-2">
                <ShieldCheck className="w-5 h-5 text-elan-green" />
                <h3 className="font-serif text-lg font-semibold text-forest-900">
                  FSSAI Certified
                </h3>
                <p className="text-xs text-[#635B55] leading-relaxed">
                  Hygienically manufactured and packed in licensed Bengaluru facilities with full traceability.
                </p>
              </div>

              <div className="p-6 bg-oat-100 rounded-2xl border border-forest-900/10 space-y-2">
                <Sparkles className="w-5 h-5 text-harvest-500" />
                <h3 className="font-serif text-lg font-semibold text-forest-900">
                  Kid-Approved Taste
                </h3>
                <p className="text-xs text-[#635B55] leading-relaxed">
                  Balanced recipes that toddlers, school kids, and parents genuinely look forward to eating.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-forest-900/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="font-serif text-xl font-semibold text-forest-900 block">
                  Ready to explore the pantry?
                </span>
                <span className="text-xs text-[#635B55]">
                  Discover our four signature millet &amp; ragi recipes.
                </span>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest-900 text-oat-100 text-xs font-semibold rounded-full hover:bg-terracotta-500 transition-colors"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
