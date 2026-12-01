import React, { useState } from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { CinematicSequence } from '../components/cinematic/CinematicSequence';
import { CategoryStrip } from '../components/home/CategoryStrip';
import { ProductCollection } from '../components/home/ProductCollection';
import { IngredientSection } from '../components/home/IngredientSection';
import { StorySection } from '../components/home/StorySection';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  return (
    <>
      <Head>
        <title>Nutri Elan | Little rituals. Extraordinary flavour.</title>
        <meta
          name="description"
          content="Wholesome snacks and mixes crafted with thoughtful ingredients, for everyday moments that feel special. Handcrafted in Bengaluru."
        />
      </Head>

      {/* 1. Header: Opaque Ivory, Logo left, Nav centered, Search & Bag (0) right */}
      <Header />

      {/* Main Flow */}
      <main id="main-content" className="relative w-full bg-[#F7EEDF] text-brand-body">
        {/* 2. Cinematic Hero: Flowing Ivory Curve, Editorial Serif, Scroll-driven Frames */}
        <CinematicSequence />

        {/* 3. Category Strip: NUTRI BARS / RAGI MIX / CRUNCHY SNACKS */}
        <CategoryStrip
          activeCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* 4. Product Collection: Find your favourite. */}
        <ProductCollection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
        />

        {/* 5. Ingredient Section: Know every ingredient. Deep Plum Full-Width */}
        <IngredientSection />

        {/* 6. Story Section: Thoughtfully made. Simply enjoyed. */}
        <StorySection />
      </main>

      {/* 7. Compact Ivory Footer */}
      <Footer />
    </>
  );
}

