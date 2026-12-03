import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useCart, FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  ChevronRight,
  Truck,
  CheckCircle2,
  Sparkles,
  Tag,
} from 'lucide-react';

export default function CartPage() {
  const {
    items,
    addToCart,
    addBundle,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    appliedCoupon,
    discountAmount,
    shippingCost,
    grandTotal,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const inBagIds = new Set(items.map((i) => i.product.id));
  const recommended = PRODUCTS.filter((p) => !inBagIds.has(p.id));
  const allFourPrice = PRODUCTS.reduce((acc, p) => acc + p.mrp, 0);

  const handleApplyCoupon = (code?: string) => {
    const res = applyCoupon(code ?? couponInput);
    setCouponFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
    setTimeout(() => setCouponFeedback(null), 4500);
  };

  return (
    <>
      <Head>
        <title>Shopping Bag | Nutri Elan Foods</title>
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* Royal Cobalt Hero Banner */}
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
              <span className="text-white font-bold">Shopping Bag</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Shopping{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">
                Bag ({totalItems})
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#DCEBFA] max-w-xl mx-auto">
              Review your wholesome millet &amp; ragi packs before secure Bengaluru dispatch.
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
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {items.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-10 sm:p-14 border border-[#0C458F]/15 text-center max-w-xl mx-auto shadow-sm space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                  Your Bag is Currently Empty
                </h2>
                <p className="text-sm text-[#4A5B72]">
                  Explore our 4 zero-maida millet &amp; ragi packs crafted by two mothers in
                  Bengaluru, or add all 4 in one tap.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Bundle' })
                    }
                    className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold rounded-full shadow-md transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-[#FEF4DF]" />
                    <span>Add All 4 Packs · ₹{allFourPrice}</span>
                  </button>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F2F8FD] hover:bg-[#E3F1FC] text-[#0C458F] text-xs font-bold rounded-full transition-colors"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Items & Free Shipping Progress */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Free Shipping Progress Card */}
                  <div
                    className={`rounded-2xl p-5 border ${
                      remaining === 0
                        ? 'bg-[#E6F6F0] border-[#A3D1C2]'
                        : 'bg-[#F2F8FD] border-[#0C458F]/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold mb-2.5">
                      <span className="inline-flex items-center gap-2">
                        {remaining === 0 ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-[#2E9E52]" />
                            <span className="text-[#176440]">
                              FREE Pan-India Shipping Unlocked!
                            </span>
                          </>
                        ) : (
                          <>
                            <Truck className="w-4 h-4 text-[#0C458F]" />
                            <span className="text-[#0F223D]">
                              Add <strong className="font-mono text-[#0C458F]">₹{remaining}</strong>{' '}
                              more for Free Shipping across India
                            </span>
                          </>
                        )}
                      </span>
                      <span className="font-mono text-xs text-[#0C458F]">
                        {Math.round(progressPct)}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ width: `${progressPct}%` }}
                        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0C458F] to-[#2E9E52]"
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-xs divide-y divide-[#0C458F]/10">
                    {items.map((item) => (
                      <div key={item.product.id} className="py-5 first:pt-0 last:pb-0 flex gap-5">
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-[#0C458F]/10 flex-shrink-0">
                          <Image
                            src={item.product.primaryImage}
                            alt={item.product.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex justify-between items-start gap-3">
                            <div className="min-w-0">
                              <Link href={`/products/${item.product.slug}`}>
                                <h3 className="font-sans text-base font-extrabold text-[#0F223D] hover:text-[#0C458F] transition-colors">
                                  {item.product.name}
                                </h3>
                              </Link>
                              <span className="text-xs text-[#4A5B72] block mt-0.5">
                                {item.product.netQty} · ₹{item.product.mrp} each
                              </span>
                            </div>
                            <span className="font-mono text-base font-extrabold text-[#0C458F] flex-shrink-0">
                              ₹{item.product.mrp * item.quantity}
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center border border-[#0C458F]/20 rounded-full bg-[#F7FAFD] p-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-3 font-mono text-xs font-extrabold text-[#0F223D]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 rounded-full flex items-center justify-center text-[#0C458F] hover:bg-[#E3F1FC] transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#4A5B72] hover:text-red-600 transition-colors text-xs font-semibold flex items-center gap-1.5"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick-Add Suggestions */}
                  {recommended.length > 0 && (
                    <div className="bg-[#FEF9ED] rounded-[2rem] p-6 border border-[#F7D081]/70 space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Add More Packs to Your Pantry</span>
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recommended.map((prod) => (
                          <div
                            key={prod.id}
                            className="bg-white rounded-2xl p-3.5 border border-[#0C458F]/10 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                                <Image
                                  src={prod.primaryImage}
                                  alt={prod.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#0F223D] truncate">
                                  {prod.name}
                                </p>
                                <p className="text-[11px] font-mono font-bold text-[#0C458F]">
                                  ₹{prod.mrp} · {prod.netQty}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addToCart(prod, 1)}
                              className="px-3.5 py-1.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-[11px] font-bold flex-shrink-0 transition-colors"
                            >
                              + Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Order Summary + Live Coupon Box */}
                <div className="lg:col-span-4 lg:sticky lg:top-28 bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-[0_22px_50px_-28px_rgba(12,69,143,0.22)] space-y-6">
                  <h2 className="font-sans text-xl font-extrabold text-[#0F223D] border-b border-[#0C458F]/10 pb-4">
                    Order Summary
                  </h2>

                  {/* Coupon Input */}
                  <div className="space-y-2.5">
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/70">
                        <div className="flex items-center gap-2 min-w-0">
                          <Tag className="w-4 h-4 text-[#176440] flex-shrink-0" />
                          <div className="min-w-0">
                            <span className="font-mono text-xs font-extrabold text-[#176440] block">
                              {appliedCoupon.code}
                            </span>
                            <span className="text-[11px] text-[#176440]/85 block">
                              {discountAmount > 0
                                ? `Saving ₹${discountAmount} (10% OFF)`
                                : `Add ₹${appliedCoupon.minSubtotal - subtotal} more to unlock`}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="text-xs font-bold text-[#176440] hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleApplyCoupon();
                              }
                            }}
                            placeholder="Coupon code (DASARA10)"
                            className="flex-1 px-3.5 py-2.5 rounded-full bg-[#F7FAFE] border border-[#0C458F]/15 text-xs font-mono uppercase text-[#0F223D] focus:outline-none focus:border-[#0C458F]"
                          />
                          <button
                            type="button"
                            onClick={() => handleApplyCoupon()}
                            className="px-4 py-2.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleApplyCoupon('DASARA10')}
                          className="w-full text-left px-3.5 py-2 rounded-xl bg-[#F2F8FD] hover:bg-[#E3F1FC] text-[11px] text-[#0C458F] font-semibold flex items-center justify-between transition-colors"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Tag className="w-3 h-3" />
                            <span>Use DASARA10 for 10% OFF ₹399+</span>
                          </span>
                          <span className="font-mono font-extrabold">APPLY</span>
                        </button>
                      </div>
                    )}

                    {couponFeedback && (
                      <p
                        className={`text-xs font-semibold ${
                          couponFeedback.ok ? 'text-[#176440]' : 'text-red-600'
                        }`}
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3 text-sm text-[#2D415B]">
                    <div className="flex justify-between">
                      <span>Items Subtotal</span>
                      <span className="font-mono font-bold text-[#0F223D]">₹{subtotal}</span>
                    </div>
                    {discountAmount > 0 && appliedCoupon && (
                      <div className="flex justify-between text-[#176440] font-bold">
                        <span>Coupon ({appliedCoupon.code})</span>
                        <span className="font-mono">−₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Pan-India Shipping</span>
                      <span className="font-mono font-bold">
                        {shippingCost === 0 ? (
                          <span className="text-[#2E9E52]">FREE</span>
                        ) : (
                          <span className="text-[#0C458F]">₹{shippingCost}</span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[#4A5B72]">
                      <span>Estimated GST (included)</span>
                      <span className="font-mono">₹{((subtotal - discountAmount) * 0.05).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0C458F]/15 flex justify-between items-baseline">
                    <span className="font-sans text-base font-extrabold text-[#0F223D]">
                      Grand Total
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-[#0C458F]">
                      ₹{grandTotal}
                    </span>
                  </div>

                  <Link
                    href="/checkout"
                    className="btn-shimmer w-full py-4 px-6 bg-[#0C458F] hover:bg-[#083269] text-white text-center text-xs font-bold uppercase tracking-wider rounded-full shadow-lg transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <div className="pt-1 text-center text-xs text-[#4A5B72] flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                    <span>Secure Checkout · FSSAI Certified</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
