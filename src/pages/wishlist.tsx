import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { PRODUCTS } from '../data/products';
import { Heart, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  // Demo wishlist with first 2 products
  const wishlistProducts = PRODUCTS.slice(0, 2);

  return (
    <>
      <Head>
        <title>My Wishlist | Nutri Elan</title>
        <meta name="description" content="Saved items and favorites on Nutri Elan." />
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Saved For Later
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Your Family Wishlist
            </h1>
            <p className="mt-2 text-sm text-aubergine-800/80">
              Quickly re-order the nutritious snacks and wholesome recipes your children love.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlistProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold text-aubergine-950 hover:text-champagne-600 underline underline-offset-4"
            >
              <span>Explore all four products in the catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
