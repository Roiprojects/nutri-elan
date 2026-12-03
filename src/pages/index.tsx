import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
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

      <main id="main-content" className="relative w-full bg-[#F4FAFF] text-[#0E2A47]">
        {/* A — ATTENTION: Light-Blue Split Hero Hook + Framed Brand Film */}
        <HeroSection />

        {/* I — INTEREST: Problem -> Two Mothers' Solution + Clean Label Proof */}
        <StorySection />
        <IngredientSection />

        {/* D — DESIRE: Interactive Sensory 4-Pack Studio Showcase */}
        <ProductShowcase />

        {/* D + A — DESIRE (Parent Proof) & ACTION (Irresistible Dual-Offer Closing Box) */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
