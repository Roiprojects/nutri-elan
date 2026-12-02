import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { StorySection } from '../components/home/StorySection';
import { IngredientSection } from '../components/home/IngredientSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Nutri Elan | Healthy Beginnings, Happy Growing Little Ones</title>
        <meta
          name="description"
          content="Wholesome millet nutri bars, sprouted ragi porridge mix, and crunchy ragi bhel crafted by two mothers in Bengaluru. Zero maida, 100% natural, FSSAI certified."
        />
      </Head>

      <Header transparentOnTop />

      <main id="main-content" className="relative w-full bg-white text-[#0F223D]">
        {/* 1. Full-Bleed 100vh Edge-to-Edge Cinema Hero + Brand Film Modal */}
        <HeroSection />

        {/* 2. Full-Bleed Color-World Interactive 4-Pack Showcase (Zero Repetition!) */}
        <ProductShowcase />

        {/* 3. Serene Pastel Sky-Ice Two-Mothers Story & Craft Motion Spread */}
        <StorySection />

        {/* 4. Deep Royal Navy Actual Back-of-Pack Label & Clean Ingredients Proof */}
        <IngredientSection />

        {/* 5. Minimal Editorial Parent Reviews, 4 Trust Pillars & Royal Cobalt Closing CTA */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
