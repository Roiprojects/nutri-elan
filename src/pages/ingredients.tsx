import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PRODUCTS } from '../data/products';
import { Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';

export default function IngredientsPage() {
  const masterIngredients = [
    {
      name: 'Finger Millet (Ragi)',
      benefit: 'Rich in bio-available calcium, fiber, and bone-building minerals. Used in Nutri Ragi Mix and Ragi Bhel.',
      category: 'Ancient Grains',
    },
    {
      name: 'Little Millet & Jowar',
      benefit: 'High-energy, low-glycemic supergrains packed with micronutrients. Found in Millet Nutri Bar.',
      category: 'Ancient Grains',
    },
    {
      name: 'Sun-Ripened Dates & Syrup',
      benefit: 'Natural source of fructose, potassium, and vitamins without causing sharp blood sugar spikes.',
      category: 'Natural Sweeteners',
    },
    {
      name: 'Jaggery Round',
      benefit: 'Unrefined sugarcane sweetener rich in natural iron, magnesium, and warming digestive benefits.',
      category: 'Natural Sweeteners',
    },
    {
      name: 'California Almonds & Walnuts',
      benefit: 'Plant-based healthy fats (Omega-3 and monounsaturates) essential for rapid brain and cognitive growth.',
      category: 'Nuts & Seeds',
    },
    {
      name: 'Pumpkin Seeds & Flax Seeds',
      benefit: 'Loaded with zinc for strong immunity and lignans for digestive wellness.',
      category: 'Nuts & Seeds',
    },
    {
      name: 'Pure Cocoa Powder & Extract',
      benefit: 'Rich antioxidant polyphenols delivering a smooth, velvety chocolate note kids love.',
      category: 'Cocoa & Flavor',
    },
    {
      name: 'Fresh Coconut Slices',
      benefit: 'Toasted coconut slices in Ragi Bhel providing crunch, natural medium-chain triglycerides and dietary fiber.',
      category: 'Nuts & Seeds',
    },
  ];

  return (
    <>
      <Head>
        <title>Ingredient Transparency | Nutri Elan</title>
        <meta
          name="description"
          content="Explore every single ingredient used across Nutri Elan products. No hidden fillers, zero maida, no artificial preservatives."
        />
      </Head>

      <Header theme="light" />

      <div className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Radical Transparency
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-aubergine-950 leading-tight">
              Every Ingredient Declared. Nothing Hidden.
            </h1>
            <p className="mt-4 text-base text-aubergine-800/80 leading-relaxed">
              We preserve client-approved ingredient lists exactly as formulated. Read what goes into every recipe.
            </p>
          </div>

          {/* Master Ingredients Grid */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-aubergine-950 mb-6">
              Our Primary Super-Ingredients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {masterIngredients.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-600 bg-champagne-100 px-2 py-0.5 rounded-full inline-block mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-aubergine-950 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-aubergine-800/80 leading-relaxed">
                      {item.benefit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product-by-product breakdown */}
          <div className="space-y-8">
            <h2 className="font-serif text-2xl font-bold text-aubergine-950">
              Preserved Packaging Ingredient Declarations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl p-8 border border-ivory-300 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs text-champagne-600 font-bold uppercase tracking-wider">
                        {product.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-aubergine-950 mt-1">
                        {product.name}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-aubergine-900 bg-ivory-100 px-3 py-1 rounded-full border border-ivory-300">
                      ₹{product.mrp} • {product.netQty}
                    </span>
                  </div>

                  <div className="p-4 bg-ivory-50 rounded-2xl border border-ivory-200">
                    <span className="text-xs font-bold text-aubergine-950 block mb-1">
                      Packaging Ingredient Declaration:
                    </span>
                    <p className="text-xs font-mono text-aubergine-800 leading-relaxed">
                      {product.rawIngredientsText}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-bold text-aubergine-950 block">
                      Allergen Information:
                    </span>
                    <p className="text-xs text-gray-600">
                      {product.allergens.join(' ')}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-xs font-bold text-aubergine-950 hover:text-champagne-600 inline-flex items-center gap-1.5"
                    >
                      <span>View Full Product & Nutrition Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
