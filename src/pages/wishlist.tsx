import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ProductCard } from '../components/products/ProductCard';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, ArrowRight, ChevronRight, ShoppingBag, Check } from 'lucide-react';

export default function WishlistPage() {
  const { addBundle, setIsCartOpen } = useCart();
  const { savedIds, toggleWishlist } = useWishlist();
  const [addedAll, setAddedAll] = useState(false);

  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id));

  const handleAddAll = () => {
    if (savedProducts.length === 0) return;
    const ok = addBundle(savedProducts, 1, { label: `${savedProducts.length} Saved Favorites` });
    if (!ok) return;
    setAddedAll(true);
    setTimeout(() => {
      setAddedAll(false);
      setIsCartOpen(true);
    }, 350);
  };

  return (
    <>
      <Head>
        <title>Family Wishlist | Nutri Elan Foods</title>
        <meta
          name="description"
          content="Saved Nutri Elan millet and ragi snack favorites for effortless family re-ordering."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* Signature Royal Cobalt Hero */}
        <section className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Wishlist</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Your Family{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">Wishlist</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#DCEBFA] max-w-xl mx-auto">
              Heart any pack across the store to save your family&apos;s go-to snacks here for
              one-tap reordering.
            </p>
          </div>

          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 48"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-12 block"
            >
              <path
                d="M0,18 C320,56 700,0 1080,28 C1260,40 1360,18 1440,22 L1440,48 L0,48 Z"
                fill="#FFFFFF"
                fillOpacity="0.95"
              />
            </svg>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Quick Toggle Bar + Add All CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F2F8FD] rounded-2xl border border-[#0C458F]/15 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                {PRODUCTS.map((p) => {
                  const isSaved = savedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                        isSaved
                          ? 'bg-[#0C458F] text-white shadow-xs'
                          : 'bg-white text-[#4A5B72] border border-[#0C458F]/15 hover:text-[#0C458F]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isSaved ? 'fill-[#FEF4DF] text-[#FEF4DF]' : ''
                        }`}
                      />
                      <span>{p.name}</span>
                    </button>
                  );
                })}
              </div>

              {savedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={handleAddAll}
                  className={`btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-colors ${
                    addedAll
                      ? 'bg-[#2E9E52] text-white'
                      : 'bg-[#0C458F] hover:bg-[#083269] text-white shadow-sm'
                  }`}
                >
                  {addedAll ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <ShoppingBag className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {addedAll ? 'Added All to Bag!' : `Add All ${savedProducts.length} to Bag`}
                  </span>
                </button>
              )}
            </div>

            {savedProducts.length === 0 ? (
              <div className="bg-white rounded-[2rem] border border-[#0C458F]/15 p-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#EEF6FC] text-[#0C458F] flex items-center justify-center mx-auto">
                  <Heart className="w-6 h-6" />
                </div>
                <h2 className="font-sans text-xl font-extrabold text-[#0F223D]">
                  No favorites saved yet
                </h2>
                <p className="text-sm text-[#4A5B72] max-w-md mx-auto">
                  Tap any pack pill above or click the heart icon on any product card to save your
                  family&apos;s favorites.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {savedProducts.map((p, idx) => (
                  <ProductCard key={p.id} product={p} index={idx} />
                ))}
              </div>
            )}

            <div className="text-center pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0C458F] hover:text-[#083269] underline underline-offset-4"
              >
                <span>Explore all four products in the catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
