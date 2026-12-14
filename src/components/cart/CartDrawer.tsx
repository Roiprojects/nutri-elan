import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useStorefront } from '../../context/StorefrontContext';
import { formatCouponDiscountLabel } from '../../lib/coupons';
import { PRODUCTS } from '../../data/products';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck,
  Sparkles,
  CheckCircle2,
  Tag,
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { coupons: liveCoupons } = useStorefront();
  const featuredCoupon = liveCoupons[0] || null;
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
    couponStatusMessage,
    shippingQuote,
    shippingCost,
    grandTotal,
    applyCoupon,
    removeCoupon,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const offerThreshold = featuredCoupon ? featuredCoupon.minSubtotal : 0;
  const remainingForOffer = Math.max(0, offerThreshold - subtotal);
  const progressPct =
    offerThreshold > 0 ? Math.min(100, (subtotal / offerThreshold) * 100) : 100;

  const inCartIds = new Set(items.map((i) => i.product.id));
  const suggestions = PRODUCTS.filter((p) => !inCartIds.has(p.id));
  const allFourPrice = PRODUCTS.reduce((acc, p) => acc + p.mrp, 0);

  const handleApplyCoupon = (codeToApply?: string) => {
    const res = applyCoupon(codeToApply ?? couponInput);
    setCouponFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
    setTimeout(() => setCouponFeedback(null), 4000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          aria-labelledby="slide-over-title"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#0A2652]/55 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 pointer-events-none">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="pointer-events-auto w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#0C458F]/15"
            >
              {/* Header */}
              <div className="px-6 py-5 bg-[#F2F8FD] border-b border-[#0C458F]/15 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#0C458F] text-white flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h2
                      id="slide-over-title"
                      className="font-sans text-base font-extrabold text-[#0F223D] leading-tight"
                    >
                      Your Shopping Bag
                    </h2>
                    <span className="text-[11px] font-mono text-[#4A5B72]">
                      {totalItems} {totalItems === 1 ? 'pack' : 'packs'} selected
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close shopping bag"
                  className="p-2 text-[#4A5B72] hover:text-[#0C458F] rounded-full hover:bg-[#E3F1FC] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Animated Live Coupon Offer Progress Bar */}
              {items.length > 0 && featuredCoupon && (
                <div
                  className={`px-6 py-3.5 border-b border-[#0C458F]/10 space-y-2 transition-colors ${
                    remainingForOffer === 0 ? 'bg-[#E6F6F0]' : 'bg-[#E3F1FC]/60'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F223D]">
                    {remainingForOffer === 0 ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#2E9E52] flex-shrink-0" />
                        <span className="text-[#176440] font-bold">
                          {formatCouponDiscountLabel(featuredCoupon)} Ready! Use code{' '}
                          {featuredCoupon.code}
                        </span>
                      </>
                    ) : (
                      <>
                        <Truck className="w-4 h-4 text-[#0C458F] flex-shrink-0" />
                        <span>
                          Add <strong className="font-mono text-[#0C458F]">₹{remainingForOffer}</strong>{' '}
                          more for{' '}
                          <strong>
                            {formatCouponDiscountLabel(featuredCoupon)} ({featuredCoupon.code})
                          </strong>
                        </span>
                      </>
                    )}
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#0C458F]/15 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#0C458F] via-[#276AC2] to-[#2E9E52]"
                    />
                  </div>
                </div>
              )}

              {/* Scrollable Items + Smart Upsells */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-6">
                    <div className="w-14 h-14 rounded-full bg-[#EEF6FC] flex items-center justify-center text-[#0C458F] mb-3">
                      <ShoppingBag className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <h3 className="font-sans text-xl font-extrabold text-[#0F223D]">
                      {isAuthenticated ? 'Your bag is empty' : 'Sign in to start your bag'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A5B72] mt-1 max-w-xs mb-5">
                      {isAuthenticated
                        ? 'Start with our 1-click Family Taster Bundle or pick individual millet & ragi packs below.'
                        : 'Sign in or create a free family account to add Nutri Elan snacks to your bag and save them across visits.'}
                    </p>

                    {!isAuthenticated && (
                      <Link
                        href="/login"
                        onClick={() => setIsCartOpen(false)}
                        className="btn-shimmer w-full mb-4 py-3 px-5 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] text-white text-xs font-extrabold text-center shadow-md"
                      >
                        Sign In / Create Account →
                      </Link>
                    )}

                    {/* 1-Click All 4 Packs Taster Banner */}
                    <button
                      type="button"
                      onClick={() =>
                        addBundle(PRODUCTS, 1, {
                          openDrawer: true,
                          label: '4-Pack Family Taster',
                        })
                      }
                      className="w-full mb-5 p-3.5 rounded-2xl bg-gradient-to-r from-[#0C458F] to-[#0A2652] hover:from-[#083269] hover:to-[#071D42] text-white text-left flex items-center justify-between gap-3 shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-14 h-10 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-white/25">
                          <Image
                            src="/products/studio/nutri-elan-lineup.webp"
                            alt="All 4 Nutri Elan packs"
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#FEF4DF] block">
                            1-Tap Taster Box
                          </span>
                          <span className="font-sans text-xs font-extrabold text-white block truncate">
                            Try All 4 Packs · ₹{allFourPrice}
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-white text-[#0C458F] text-[11px] font-extrabold flex-shrink-0 group-hover:bg-[#FEF4DF] transition-colors">
                        + Add All
                      </span>
                    </button>

                    {/* Instant Quick-Add Shelf inside Empty Bag */}
                    <div className="w-full space-y-2.5 text-left mb-5">
                      {PRODUCTS.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#F5F9FD] border border-[#0C458F]/10"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white flex-shrink-0">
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
                              <p className="text-[11px] font-mono text-[#0C458F] font-bold">
                                ₹{prod.mrp} · {prod.netQty}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(prod, 1, { openDrawer: true })}
                            className="px-3 py-1.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-[11px] font-bold flex-shrink-0 transition-colors"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="text-xs font-bold text-[#0C458F] hover:underline"
                    >
                      Explore Full Catalogue →
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-[#0C458F]/10">
                      {items.map((item) => (
                        <div key={item.product.id} className="py-4 first:pt-0 flex gap-4">
                          <div className="relative w-20 h-20 bg-[#F4F9FD] rounded-2xl overflow-hidden border border-[#0C458F]/10 flex-shrink-0">
                            <Image
                              src={item.product.primaryImage}
                              alt={item.product.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 flex flex-col justify-between min-w-0">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/products/${item.product.slug}`}
                                  onClick={() => setIsCartOpen(false)}
                                  className="font-sans text-sm font-extrabold text-[#0F223D] hover:text-[#0C458F] leading-tight truncate"
                                >
                                  {item.product.name}
                                </Link>
                                <span className="font-mono text-sm font-bold text-[#0C458F] flex-shrink-0">
                                  ₹{item.product.mrp * item.quantity}
                                </span>
                              </div>
                              <span className="text-xs text-[#4A5B72]">
                                {item.product.netQty} · ₹{item.product.mrp} each
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center border border-[#0C458F]/15 rounded-full overflow-hidden bg-[#F7FAFD]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.product.id, item.quantity - 1)
                                  }
                                  aria-label="Decrease quantity"
                                  className="p-1.5 hover:bg-[#E3F1FC] text-[#0C458F] transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-3 text-xs font-mono font-bold text-[#0F223D]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.product.id, item.quantity + 1)
                                  }
                                  aria-label="Increase quantity"
                                  className="p-1.5 hover:bg-[#E3F1FC] text-[#0C458F] transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-[#6D7D92] hover:text-red-600 transition-colors p-1.5 rounded-full hover:bg-red-50"
                                aria-label={`Remove ${item.product.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Smart "Complete Your Family Box" Upsell Shelf */}
                    {suggestions.length > 0 && (
                      <div className="pt-5 border-t border-[#0C458F]/15 space-y-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F]">
                          <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                          <span>Complete Your Family Box</span>
                        </div>
                        <div className="space-y-2">
                          {suggestions.slice(0, 2).map((prod) => (
                            <div
                              key={prod.id}
                              className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#FEF9ED] border border-[#F7D081]/60"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-white flex-shrink-0">
                                  <Image
                                    src={prod.primaryImage}
                                    alt={prod.name}
                                    fill
                                    sizes="44px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-[#0F223D] truncate">
                                    {prod.name}
                                  </p>
                                  <p className="text-[11px] font-mono text-[#0C458F] font-semibold">
                                    ₹{prod.mrp} · {prod.netQty}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => addToCart(prod, 1, { openDrawer: true })}
                                className="px-3 py-1.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-[11px] font-bold flex-shrink-0 transition-colors"
                              >
                                + Add
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Compact Coupon Pill Bar */}
                    <div className="pt-5 border-t border-[#0C458F]/15 space-y-2.5">
                      {appliedCoupon ? (
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/70">
                          <div className="flex items-center gap-2 min-w-0">
                            <Tag className="w-3.5 h-3.5 text-[#176440] flex-shrink-0" />
                            <div className="min-w-0">
                              <span className="font-mono text-xs font-extrabold text-[#176440] block">
                                {appliedCoupon.code}
                              </span>
                              <span className="text-[11px] text-[#176440]/85 block truncate">
                                {discountAmount > 0
                                  ? `Saving ₹${discountAmount} (${formatCouponDiscountLabel(appliedCoupon)})`
                                  : couponStatusMessage || appliedCoupon.description}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeCoupon}
                            aria-label="Remove coupon"
                            className="text-xs font-bold text-[#176440] hover:underline flex-shrink-0"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-[#4A5B72] inline-flex items-center gap-1">
                              <Tag className="w-3 h-3 text-[#0C458F]" />
                              Have a coupon?
                            </span>
                            {featuredCoupon && (
                              <button
                                type="button"
                                onClick={() => handleApplyCoupon(featuredCoupon.code)}
                                className="font-mono font-bold text-[#0C458F] bg-[#E3F1FC] hover:bg-[#0C458F] hover:text-white px-2.5 py-0.5 rounded-full transition-colors"
                              >
                                Tap: {featuredCoupon.code} ({formatCouponDiscountLabel(featuredCoupon)})
                              </button>
                            )}
                          </div>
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
                              placeholder={
                                featuredCoupon
                                  ? `Enter code (${featuredCoupon.code})`
                                  : 'Enter coupon code'
                              }
                              className="flex-1 px-3.5 py-2 rounded-full bg-[#F7FAFE] border border-[#0C458F]/15 text-xs font-mono uppercase text-[#0F223D] focus:outline-none focus:border-[#0C458F]"
                            />
                            <button
                              type="button"
                              onClick={() => handleApplyCoupon()}
                              className="px-4 py-2 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-colors"
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      )}

                      {couponFeedback && (
                        <p
                          className={`text-[11px] font-semibold ${
                            couponFeedback.ok ? 'text-[#176440]' : 'text-red-600'
                          }`}
                        >
                          {couponFeedback.text}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Footer Checkout */}
              {items.length > 0 && (
                <div className="p-6 bg-[#F2F8FD] border-t border-[#0C458F]/15 space-y-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#4A5B72]">
                      <span>Subtotal</span>
                      <span className="font-mono font-semibold text-[#0F223D]">₹{subtotal}</span>
                    </div>
                    {discountAmount > 0 && appliedCoupon && (
                      <div className="flex justify-between text-xs text-[#176440] font-bold">
                        <span>Coupon ({appliedCoupon.code})</span>
                        <span className="font-mono">−₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-[#4A5B72]">
                      <span>Shiprocket Delivery</span>
                      <span className="font-semibold text-[#0C458F]">
                        {shippingCost !== null && shippingQuote
                          ? `₹${shippingCost} (PIN ${shippingQuote.pincode})`
                          : 'Calculated by PIN code'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#0C458F]/15 flex justify-between items-baseline">
                    <div>
                      <span className="font-sans text-base font-bold text-[#0F223D] block">
                        {shippingCost !== null ? 'Estimated Total' : 'Items Total'}
                      </span>
                      {shippingCost === null && (
                        <span className="text-[10px] text-[#557494]">
                          + Shiprocket PIN delivery at checkout
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-[#0C458F]">
                      ₹{grandTotal}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <Link
                      href="/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="btn-shimmer w-full py-3.5 px-6 bg-[#0C458F] text-white text-center text-sm font-bold rounded-full shadow-md hover:bg-[#083269] transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-2.5 px-6 bg-white text-[#0C458F] border border-[#0C458F]/20 text-center text-xs font-bold rounded-full hover:bg-[#E3F1FC] transition-colors"
                    >
                      View Full Bag
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
