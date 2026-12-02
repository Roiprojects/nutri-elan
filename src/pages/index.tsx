import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { ShopByCategorySection } from '../components/home/ShopByCategorySection';
import { ProductCollection } from '../components/home/ProductCollection';
import { TiffinBoxBuilder } from '../components/home/TiffinBoxBuilder';
import { BrandFilmSection } from '../components/home/BrandFilmSection';
import { MilestonesSection } from '../components/home/MilestonesSection';
import { StorySection } from '../components/home/StorySection';
import { IngredientSection } from '../components/home/IngredientSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  return (
    <>
      <Head>
        <title>Nutri Elan | Healthy Beginnings, Happy Growing Little Ones</title>
        <meta
          name="description"
          content="Wholesome millet nutri bars, sprouted ragi porridge mix, and crunchy ragi bhel crafted in Bengaluru. Zero maida, 100% natural, FSSAI certified."
        />
      </Head>

      <Header />

      <main id="main-content" className="relative w-full bg-transparent text-[#0F223D]">
        {/* 1. Sunlit Morning Split Hero with Interactive 4-Pack Stage */}
        <HeroSection />

        {/* 2. Shop By Category (Nutri Bars, Porridge & Mix, Crunchy Snacks) */}
        <ShopByCategorySection
          activeCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* 3. Our Most Loved Products with Live Hover Video Preview & Label Flip */}
        <ProductCollection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* 4. Interactive Build Your Family Tiffin Box Studio */}
        <TiffinBoxBuilder />

        {/* 5. Mint-Sage Botanical "Crunchy · Tasty · Nutritious" Brand Film Theatre */}
        <BrandFilmSection />

        {/* 5. Growing Milestones in Motion — 4 Dedicated Studio Product Video Reels */}
        <MilestonesSection />

        {/* 6. Wavy Pastel Sky-Blue "About Us · Nourishing with Love" */}
        <StorySection />

        {/* 7. Deep Royal Navy Ingredient Transparency & Real Back-of-Pack Label Viewer */}
        <IngredientSection />

        {/* 8. "Happy Parents, Healthy Kids" Reviews, Trust Pillars & Royal Blue CTA */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
