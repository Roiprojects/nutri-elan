import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { StorySection } from '../components/home/StorySection';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { TestimonialsSection } from '../components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Nutri Elan Foods | Wholesome Millet Snacks &amp; Health Drink Mixes</title>
        <meta
          name="description"
          content="Wholesome millet nutri bars, sprouted ragi health drink & porridge mixes, and crunchy ragi bhel crafted by two mothers in Bengaluru. Zero maida, 100% natural, FSSAI certified."
        />
      </Head>

      <Header />

      <main id="main-content" className="relative w-full bg-white text-[#0E2A47]">
        {/* ATTENTION: Official Brand Film with Live Product Spotlight -> Sunlit 4-Pack Banner */}
        <HeroSection />

        {/* INTEREST: Two Mothers' Everyday Nutrition Story (Snacks + Health Drink Mixes) */}
        <StorySection />

        {/* DESIRE: Interactive Auto-Sliding 4-Pack Real Product Studio Showcase */}
        <ProductShowcase />

        {/* PROOF & ACTION: Parent Reviews, 4-Pack & Family Box Offer, and Trust Promises */}
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}
