import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { TrustPillars } from '../components/home/TrustPillars';
import { ProductCollection } from '../components/home/ProductCollection';
import { BrandFilmSection } from '../components/home/BrandFilmSection';
import { MilestonesSection } from '../components/home/MilestonesSection';
import { IngredientSection } from '../components/home/IngredientSection';
import { StorySection } from '../components/home/StorySection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  return (
    <>
      <Head>
        <title>Nutri Elan | Wholesome Millet &amp; Ragi Nutrition for Kids &amp; Families</title>
        <meta
          name="description"
          content="Parent-first millet bars, sprouted ragi porridge mix, and crunchy ragi snacks crafted in Bengaluru. Zero maida, zero preservatives, FSSAI certified."
        />
      </Head>

      <Header />

      <main id="main-content" className="relative w-full bg-transparent text-[#231F1D]">
        {/* 1. Editorial Split Hero with Interactive 4-Pack Pantry Stage */}
        <HeroSection />

        {/* 2. Clean-Label Trust & Quality Strip */}
        <TrustPillars />

        {/* 3. Shop The Collection with Interactive Category Filters & Label Flip */}
        <ProductCollection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* 4. Cinema Brand Film Video Showcase with Interactive Product Chapters */}
        <BrandFilmSection />

        {/* 5. Growing Milestones Guide (1+ Years to Family Pantry) */}
        <MilestonesSection />

        {/* 6. Deep Forest Interactive Ingredient Transparency Section */}
        <IngredientSection />

        {/* 7. Parent-First Brand Story & Bengaluru Craft */}
        <StorySection />

        {/* 8. Real Parent Testimonials & Final CTA */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
