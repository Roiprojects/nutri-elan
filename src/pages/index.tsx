import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { MilestonesSection } from '../components/home/MilestonesSection';
import { StorySection } from '../components/home/StorySection';
import { IngredientSection } from '../components/home/IngredientSection';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { TestimonialsSection } from '../components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Nutri Elan | Wholesome Millet &amp; Ragi Snacks for Growing Kids</title>
        <meta
          name="description"
          content="Wholesome millet nutri bars, sprouted ragi porridge mix, and crunchy ragi bhel crafted by two mothers in Bengaluru. Zero maida, 100% natural, FSSAI certified."
        />
      </Head>

      <Header />

      <main id="main-content" className="relative w-full bg-white text-[#0E2A47]">
        {/* A — ATTENTION: Panoramic Sunlit Banner + Clean 4-Pillar Trust Bar */}
        <HeroSection />

        {/* A -> I BRIDGE: 4 Illustrated Childhood Growth Milestones */}
        <MilestonesSection />

        {/* I — INTEREST: Problem -> Two Mothers' Solution + Clean Label Proof */}
        <StorySection />
        <IngredientSection />

        {/* D — DESIRE: Interactive Sensory 4-Pack Studio Showcase */}
        <ProductShowcase />

        {/* D + A — DESIRE (Parent Proof & 4 Promises), ACTION (Closing Offer), & Full-Bleed Food Strip */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
