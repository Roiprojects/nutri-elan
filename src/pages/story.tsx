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
        <title>About Us | Nutri Elan — Nourishing with Love</title>
        <meta
          name="description"
          content="Nutri Elan Foods Pvt Ltd combines traditional Indian millet nutrition with modern food science for safe, wholesome everyday kids and family snacks."
        />
      </Head>

      <Header />

      <main id="main-content" className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#0C458F] block mb-2">
              About Us
            </span>
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F223D] leading-[1.06]">
              Nourishing with{' '}
              <span className="text-[#0C458F] font-serif italic font-semibold">Love.</span>
            </h1>
            <p className="mt-4 text-base text-[#4A5B72] leading-relaxed">
              Built with a parent-first mindset where clarity, safety, and calm design matter more
              than loud visuals or exaggerated claims.
            </p>
          </div>

          {/* Soft Sky-Blue & Sunlit Cream 4-Pack Showcase Banner (Official products/ PNGs) */}
          <div className="relative w-full rounded-[2.25rem] overflow-hidden shadow-xl border border-[#0C458F]/15 bg-gradient-to-br from-[#E3F1FC] via-[#FFFFFF] to-[#FEF4DF] p-8 sm:p-12">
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
                    className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(12,69,143,0.2)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>

            <div className="pt-6 border-t border-[#0C458F]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="font-serif italic text-xl sm:text-2xl text-[#0F223D] max-w-xl font-medium">
                &ldquo;When food is crafted from honest whole grains, you never need artificial
                chemistry to make it delicious.&rdquo;
              </p>
              <Link
                href="/#brand-film"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C458F] text-white text-xs font-bold hover:bg-[#083269] transition-colors flex-shrink-0 self-start sm:self-auto shadow-sm"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Brand Film</span>
              </Link>
            </div>
          </div>

          {/* Story Content */}
          <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-[#0C458F]/15 shadow-xs space-y-8 text-[#2D415B] leading-relaxed text-base">
            <div>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D] mb-3">
                A Parent-First Standard
              </h2>
              <p>
                Nutri Elan Foods Pvt. Ltd. is a baby and early-childhood nutrition company focused
                on creating safe, gentle, and trustworthy nutrition products for babies, toddlers,
                and growing families. We combine traditional Indian nutrition with modern food
                science so every recipe supports daily use, easy digestion, and long-term health
                foundations.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D] mb-3">
                Rooted in Ancient Supergrains
              </h2>
              <p>
                We returned to the dryland grains Indian families have trusted for generations:
                Finger Millet (Ragi), Little Millet, and Jowar. Naturally rich in bioavailable
                calcium, dietary fibre, and iron, these supergrains are gently paired with almonds,
                cashews, walnuts, pumpkin seeds, sun-ripened dates, pure cocoa, and unrefined
                jaggery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
              <div className="p-6 bg-[#FEF5E3] rounded-2xl border border-[#F7D081]/60 space-y-2">
                <Heart className="w-5 h-5 text-[#E59A2E]" />
                <h3 className="font-sans text-base font-bold text-[#0F223D]">
                  Zero Maida &amp; Palm Oil
                </h3>
                <p className="text-xs text-[#4A5B72] leading-relaxed">
                  Clean everyday recipes crafted from whole grains, nuts, seeds, ghee, and natural sweeteners.
                </p>
              </div>

              <div className="p-6 bg-[#E6F6F0] rounded-2xl border border-[#A3D1C2]/60 space-y-2">
                <ShieldCheck className="w-5 h-5 text-[#2E9E52]" />
                <h3 className="font-sans text-base font-bold text-[#0F223D]">
                  FSSAI Certified
                </h3>
                <p className="text-xs text-[#4A5B72] leading-relaxed">
                  Hygienically manufactured and packed in licensed Bengaluru facilities with full traceability.
                </p>
              </div>

              <div className="p-6 bg-[#E8F3FC] rounded-2xl border border-[#0C458F]/15 space-y-2">
                <Sparkles className="w-5 h-5 text-[#0C458F]" />
                <h3 className="font-sans text-base font-bold text-[#0F223D]">
                  Kid-Approved Taste
                </h3>
                <p className="text-xs text-[#4A5B72] leading-relaxed">
                  Balanced recipes that toddlers, school kids, and parents genuinely look forward to eating.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#0C458F]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="font-sans text-xl font-extrabold text-[#0F223D] block">
                  Ready to explore our pantry?
                </span>
                <span className="text-xs text-[#4A5B72]">
                  Discover our four signature millet &amp; ragi recipes.
                </span>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0C458F] text-white text-xs font-bold rounded-full hover:bg-[#083269] transition-colors shadow-sm"
              >
                <span>Order Now</span>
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
