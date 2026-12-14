import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { useStorefront } from '../context/StorefrontContext';
import { useCart } from '../context/CartContext';
import { formatCouponDiscountLabel, getCouponTypeMeta } from '../lib/coupons';
import {
  MAX_PACK_QTY,
  MAX_GIFT_NOTE_LEN,
  GIFT_NOTE_STORAGE_KEY,
  validateCouponInput,
  validateGiftNote,
} from '../utils/validation';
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
  Lock,
  AlertCircle,
  MessageSquareHeart,
  Check,
  MapPin,
} from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const { products: liveProducts, coupons: liveCoupons } = useStorefront();
  const { user, isAuthenticated, isAuthReady } = useAuth();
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
    parcelWeightKg,
    shippingQuote,
    shippingLoading,
    shippingError,
    shippingCost,
    grandTotal,
    calculateShippingByPincode,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [qtyNotice, setQtyNotice] = useState<string | null>(null);
  const [checkoutGuardMsg, setCheckoutGuardMsg] = useState<string | null>(null);
  const [giftNote, setGiftNote] = useState('');

  useEffect(() => {
    if (shippingQuote?.pincode && !pinInput) {
      setPinInput(shippingQuote.pincode);
    }
  }, [shippingQuote, pinInput]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(GIFT_NOTE_STORAGE_KEY);
      if (saved) setGiftNote(saved);
    } catch {
      // ignore
    }
  }, []);

  const handleGiftNoteChange = (val: string) => {
    setGiftNote(val);
    try {
      if (val.trim()) {
        sessionStorage.setItem(GIFT_NOTE_STORAGE_KEY, val.trim());
      } else {
        sessionStorage.removeItem(GIFT_NOTE_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  };

  const firstName = user?.name.trim().split(/\s+/)[0] || '';
  const giftNoteValidation = validateGiftNote(giftNote);

  const featuredCoupon = liveCoupons[0] || null;
  const offerThreshold = featuredCoupon ? featuredCoupon.minSubtotal : 0;
  const remainingForCoupon = Math.max(0, offerThreshold - subtotal);
  const progressPct =
    offerThreshold > 0 ? Math.min(100, Math.round((subtotal / offerThreshold) * 100)) : 100;

  const inBagIds = new Set(items.map((i) => i.product.id));
  const recommended = liveProducts.filter((p) => p.inStock && !inBagIds.has(p.id));
  const starterBundle = liveProducts.filter((p) => p.inStock).slice(0, 4);
  const allFourPrice = starterBundle.reduce((acc, p) => acc + p.mrp, 0);

  const totalProteinG = items.reduce((sum, it) => {
    const s = it.product.nutritionPerServing || it.product.nutrition;
    return sum + (s.proteinG || 0) * it.quantity;
  }, 0);

  // Conversational kitchen message reacting dynamically to the family's exact bag
  const conciergeMessage = (() => {
    if (items.length === 0) {
      return isAuthenticated
        ? `Ready whenever you are, ${firstName}! Tap a 4-pack starter box below or hand-pick your family's favorite zero-maida recipes.`
        : 'Welcome! Sign in to start packing your family snack box — we save your selections securely for quick checkout.';
    }
    if (discountAmount > 0 && shippingQuote) {
      return `Wonderful choices${firstName ? `, ${firstName}` : ''}! You're saving ₹${discountAmount} with ${appliedCoupon?.code}, and Shiprocket delivery to ${shippingQuote.pincode} is ₹${shippingQuote.charge}.`;
    }
    if (featuredCoupon && remainingForCoupon === 0) {
      return `Awesome${firstName ? `, ${firstName}` : ''}! Try code ${featuredCoupon.code} (${formatCouponDiscountLabel(featuredCoupon)}) on the right, and enter your 6-digit PIN code for exact Shiprocket delivery charges.`;
    }
    if (featuredCoupon) {
      return `Great start${firstName ? `, ${firstName}` : ''}! Add ₹${remainingForCoupon} more to unlock ${formatCouponDiscountLabel(featuredCoupon)} (${featuredCoupon.code}). Enter your PIN code anytime to see live Shiprocket delivery charges.`;
    }
    return `Great choices${firstName ? `, ${firstName}` : ''}! Enter your 6-digit PIN code on the right to see live Shiprocket delivery charges and dispatch timeline.`;
  })();

  const handleQtyChange = (productId: string, productName: string, nextQty: number) => {
    if (nextQty > MAX_PACK_QTY) {
      setQtyNotice(
        `Maximum ${MAX_PACK_QTY} packs per item online. For bulk school or gifting orders, tap WhatsApp on the left!`
      );
      setTimeout(() => setQtyNotice(null), 4000);
      return;
    }
    setQtyNotice(null);
    updateQuantity(productId, nextQty);
  };

  const handleApplyCoupon = (code?: string) => {
    const target = code ?? couponInput;
    const check = validateCouponInput(target);
    if (!check.valid) {
      setCouponFeedback({ ok: false, text: check.error || 'Enter a valid coupon code.' });
      return;
    }
    const res = applyCoupon(target);
    setCouponFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
    setTimeout(() => setCouponFeedback(null), 4500);
  };

  const handleProceedToCheckout = () => {
    setCheckoutGuardMsg(null);
    if (!isAuthenticated) {
      setCheckoutGuardMsg('Please sign in first to proceed to secure checkout.');
      router.push('/login?next=/checkout');
      return;
    }
    if (items.length === 0) {
      setCheckoutGuardMsg('Add at least one Nutri Elan pack before checking out.');
      return;
    }
    if (!giftNoteValidation.valid) {
      setCheckoutGuardMsg(giftNoteValidation.error);
      return;
    }
    router.push('/checkout');
  };

  return (
    <>
      <Head>
        <title>Your Snack Box ({totalItems}) | Nutri Elan Foods</title>
      </Head>

      <Header />

      <main
        id="main-content"
        className="bg-gradient-to-b from-[#EBF5FE] via-[#F7FBFF] to-[#FFFFFF] min-h-screen"
      >
        {/* Airy Light-Blue Editorial Cart Header */}
        <section className="pt-32 sm:pt-36 pb-8 sm:pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="space-y-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#557494]"
                >
                  <Link href="/" className="hover:text-[#1565C0] transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-60" />
                  <span className="text-[#1565C0]">Snack Box</span>
                </nav>

                <h1 className="editorial-display text-3xl sm:text-5xl text-[#0E2A47] leading-[1.06]">
                  {firstName ? (
                    <>
                      {firstName}&apos;s{' '}
                      <span className="italic font-normal text-[#1565C0]">
                        snack box ({totalItems}).
                      </span>
                    </>
                  ) : (
                    <>
                      Your family{' '}
                      <span className="italic font-normal text-[#1565C0]">
                        snack box ({totalItems}).
                      </span>
                    </>
                  )}
                </h1>
              </div>

              {items.length > 0 && (
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-[#CBE4FC] shadow-xs text-xs self-start md:self-auto">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1E6B47]">
                    <Check className="w-3.5 h-3.5 text-[#2E9E52]" />
                    <span>{totalProteinG.toFixed(1)}g natural protein</span>
                  </span>
                  <span className="opacity-30">·</span>
                  <span className="font-mono font-bold text-[#1565C0]">0% Maida</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="pb-28 sm:pb-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Conversational Kitchen Concierge Strip */}
            <div className="rounded-[2rem] bg-white border border-[#CBE4FC] p-5 sm:p-6 shadow-[0_18px_46px_-26px_rgba(21,101,192,0.22)] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#1662C4] to-[#3894F0] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4 text-[#FEF4DF]" />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#2E9E52] ring-2 ring-white"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#1565C0] block">
                      Nutri Elan Kitchen Note
                    </span>
                    <p className="text-sm sm:text-[15px] font-medium text-[#0E2A47] leading-relaxed mt-0.5">
                      &ldquo;{conciergeMessage}&rdquo;
                    </p>
                  </div>
                </div>

                {items.length > 0 && featuredCoupon && remainingForCoupon === 0 && !appliedCoupon && (
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon(featuredCoupon.code)}
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FEF4DF] hover:bg-[#FDE6B8] border border-[#E8C57B] text-[#0E2A47] text-xs font-extrabold transition-colors self-start sm:self-center"
                  >
                    <Tag className="w-3.5 h-3.5 text-[#9A6310]" />
                    <span>Apply {featuredCoupon.code}</span>
                  </button>
                )}
              </div>

              {/* Live Coupon Reward + Shiprocket Dispatch Bar */}
              {items.length > 0 && featuredCoupon && (
                <div className="pt-1 space-y-2">
                  <div className="relative h-2 w-full rounded-full bg-[#E6F2FC] overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2B82E5] via-[#1565C0] to-[#2E9E52]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        remainingForCoupon === 0 ? 'text-[#1E6B47]' : 'text-[#557494]'
                      }`}
                    >
                      {remainingForCoupon === 0 ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E52]" />
                      ) : (
                        <Tag className="w-3 h-3 text-[#1565C0]" />
                      )}
                      <span>
                        {featuredCoupon.minSubtotal > 0 ? `₹${featuredCoupon.minSubtotal} · ` : ''}
                        {formatCouponDiscountLabel(featuredCoupon)} ({featuredCoupon.code})
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#1565C0]">
                      <Truck className="w-3.5 h-3.5 text-[#1565C0]" />
                      <span>Shiprocket PIN Delivery · 3–4 Days Dispatch</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {items.length === 0 ? (
              /* Conversational Empty Bag Studio */
              <div className="bg-white rounded-[2.25rem] p-8 sm:p-12 border border-[#CBE4FC] shadow-[0_26px_65px_-28px_rgba(21,101,192,0.2)] space-y-8">
                <div className="text-center max-w-lg mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#EBF5FE] border border-[#CBE4FC] text-[#1565C0] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h2 className="editorial-display text-3xl sm:text-4xl text-[#0E2A47]">
                    {isAuthReady && !isAuthenticated ? (
                      <>
                        Sign in to build your{' '}
                        <span className="italic font-normal text-[#1565C0]">snack box.</span>
                      </>
                    ) : (
                      <>
                        Your box is waiting for{' '}
                        <span className="italic font-normal text-[#1565C0]">real crunch.</span>
                      </>
                    )}
                  </h2>
                  <p className="text-sm text-[#4A647E] leading-relaxed">
                    {isAuthReady && !isAuthenticated
                      ? 'Create a free family account in 20 seconds to add packs, keep your bag saved, and enjoy 10% OFF ₹399+.'
                      : 'Start with all 4 Bengaluru zero-maida recipes in one tap, or pick individual packs below.'}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {isAuthReady && !isAuthenticated ? (
                      <Link
                        href="/login?next=/cart"
                        className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] text-white text-xs sm:text-sm font-extrabold shadow-md"
                      >
                        <Lock className="w-4 h-4" />
                        <span>Sign In / Create Account</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          addBundle(starterBundle, 1, { label: '4-Pack Family Taster Bundle' })
                        }
                        className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] text-white text-xs sm:text-sm font-extrabold shadow-md"
                      >
                        <Sparkles className="w-4 h-4 text-[#FEF4DF]" />
                        <span>Try All 4 Packs · ₹{allFourPrice}</span>
                      </button>
                    )}

                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] border border-[#CBE4FC] text-[#1565C0] text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Browse All Snacks</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Quick 4-Pack Tasting Strip Right Inside Empty Cart */}
                <div className="pt-6 border-t border-[#EFF6FC]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#557494] block text-center mb-4">
                    Hand-Pick From Our 4 Signature Packs
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {liveProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] p-3.5 flex flex-col justify-between gap-3 hover:border-[#9CCBF7] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#E3F1FD] flex-shrink-0">
                            <Image
                              src={prod.primaryImage}
                              alt={prod.name}
                              fill
                              unoptimized={prod.primaryImage.startsWith('data:')}
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#0E2A47] truncate">
                              {prod.name}
                            </p>
                            <p className="text-[11px] font-mono font-bold text-[#1565C0]">
                              ₹{prod.mrp} · {prod.netQty}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(prod, 1)}
                          className="w-full py-2 rounded-full bg-white hover:bg-[#1565C0] text-[#1565C0] hover:text-white border border-[#CBE4FC] text-xs font-bold transition-colors"
                        >
                          + Add to Box
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* LEFT 7 COLS: INTERACTIVE PACK LIST + KITCHEN NOTE + SMART UPSELLS */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Inline Quantity Validation Notice */}
                  <AnimatePresence>
                    {qtyNotice && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] text-xs font-semibold text-[#C2410C]"
                      >
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{qtyNotice}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Line Items */}
                  <div className="bg-white rounded-[2.25rem] p-6 sm:p-7 border border-[#CBE4FC] shadow-[0_20px_50px_-28px_rgba(21,101,192,0.18)] divide-y divide-[#EFF6FC]">
                    {items.map((item) => {
                      const serving = item.product.nutritionPerServing || item.product.nutrition;
                      return (
                        <div
                          key={item.product.id}
                          className="py-5 first:pt-0 last:pb-0 flex gap-4 sm:gap-5"
                        >
                          <Link
                            href={`/products/${item.product.slug}`}
                            className="relative w-24 h-24 rounded-2xl overflow-hidden border border-[#DCEEFB] bg-[#F7FBFF] flex-shrink-0 group"
                          >
                            <Image
                              src={item.product.primaryImage}
                              alt={item.product.name}
                              fill
                              sizes="96px"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </Link>

                          <div className="flex-1 flex flex-col justify-between min-w-0">
                            <div className="flex justify-between items-start gap-3">
                              <div className="min-w-0">
                                <Link href={`/products/${item.product.slug}`}>
                                  <h3 className="font-sans text-base font-extrabold text-[#0E2A47] hover:text-[#1565C0] transition-colors truncate">
                                    {item.product.name}
                                  </h3>
                                </Link>
                                <p className="text-xs text-[#557494] mt-0.5">
                                  {item.product.netQty} · ₹{item.product.mrp} each ·{' '}
                                  <span className="text-[#1E6B47] font-semibold">
                                    {serving.proteinG}g protein
                                  </span>
                                </p>
                              </div>
                              <span className="font-mono text-base font-extrabold text-[#1565C0] flex-shrink-0">
                                ₹{item.product.mrp * item.quantity}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-4 gap-3">
                              <div className="inline-flex items-center border border-[#CBE4FC] rounded-full bg-[#F4FAFF] p-0.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQtyChange(
                                      item.product.id,
                                      item.product.name,
                                      item.quantity - 1
                                    )
                                  }
                                  aria-label={`Decrease quantity of ${item.product.name}`}
                                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#1565C0] hover:bg-white transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-3.5 font-mono text-xs font-extrabold text-[#0E2A47]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQtyChange(
                                      item.product.id,
                                      item.product.name,
                                      item.quantity + 1
                                    )
                                  }
                                  aria-label={`Increase quantity of ${item.product.name}`}
                                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#1565C0] hover:bg-white transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-[#557494] hover:text-[#B42318] transition-colors text-xs font-semibold inline-flex items-center gap-1.5"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Conversational Optional Kitchen / Gift Note (Validated max 140 chars) */}
                  <div className="bg-white rounded-[2rem] p-6 border border-[#CBE4FC] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="cart-gift-note"
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0E2A47]"
                      >
                        <MessageSquareHeart className="w-4 h-4 text-[#1565C0]" />
                        <span>Add a quick note for our Bengaluru kitchen (Optional)</span>
                      </label>
                      <span
                        className={`font-mono text-[10px] font-bold ${
                          giftNote.length > MAX_GIFT_NOTE_LEN
                            ? 'text-[#C2410C]'
                            : 'text-[#6D859E]'
                        }`}
                      >
                        {giftNote.length}/{MAX_GIFT_NOTE_LEN}
                      </span>
                    </div>
                    <input
                      id="cart-gift-note"
                      type="text"
                      value={giftNote}
                      onChange={(e) => handleGiftNoteChange(e.target.value)}
                      placeholder="e.g. Please pack extra safely for a school picnic or birthday gift!"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#F7FBFF] border text-xs sm:text-sm text-[#0E2A47] placeholder:text-[#8CA3BA] focus:bg-white focus:outline-none transition-all ${
                        !giftNoteValidation.valid
                          ? 'border-[#F97316] ring-2 ring-[#F97316]/15'
                          : 'border-[#CBE4FC] focus:border-[#1565C0]'
                      }`}
                    />
                    {!giftNoteValidation.valid && (
                      <p className="text-[11px] font-semibold text-[#C2410C]">
                        {giftNoteValidation.error}
                      </p>
                    )}
                  </div>

                  {/* Conversational Missing Packs Shelf */}
                  {recommended.length > 0 && (
                    <div className="bg-[#FFFDF6] rounded-[2rem] p-6 border border-[#F2DFB4] space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Complete Your Family Tiffin Box</span>
                        </span>
                        <span className="text-[11px] text-[#7B5A20] font-medium">
                          1-tap add · 0% Maida
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recommended.map((prod) => (
                          <div
                            key={prod.id}
                            className="bg-white rounded-2xl p-3.5 border border-[#EFE2C6] flex items-center justify-between gap-3 hover:border-[#CBE4FC] transition-colors"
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
                                <p className="text-xs font-extrabold text-[#0E2A47] truncate">
                                  {prod.name}
                                </p>
                                <p className="text-[11px] font-mono font-bold text-[#1565C0]">
                                  ₹{prod.mrp} · {prod.netQty}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addToCart(prod, 1)}
                              className="px-3.5 py-1.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-[11px] font-bold flex-shrink-0 transition-colors"
                            >
                              + Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT 5 COLS: VALIDATED ORDER SUMMARY + COUPON STUDIO */}
                <div className="lg:col-span-5 lg:sticky lg:top-28 bg-white rounded-[2.25rem] p-6 sm:p-8 border border-[#CBE4FC] shadow-[0_24px_56px_-28px_rgba(21,101,192,0.22)] space-y-6">
                  <div className="flex items-center justify-between border-b border-[#EFF6FC] pb-4">
                    <h2 className="font-sans text-xl font-extrabold text-[#0E2A47]">
                      Order Summary
                    </h2>
                    <span className="font-mono text-xs font-bold text-[#1565C0] bg-[#EBF5FE] px-3 py-1 rounded-full">
                      {totalItems} {totalItems === 1 ? 'Pack' : 'Packs'}
                    </span>
                  </div>

                  {/* Validated Coupon Input */}
                  <div className="space-y-2.5">
                    {appliedCoupon ? (
                      <div
                        className={`flex items-center justify-between gap-2 p-3.5 rounded-2xl border ${
                          discountAmount > 0
                            ? 'bg-[#ECF9F2] border-[#BBE5CE]'
                            : 'bg-[#FFFBEB] border-[#FDE68A]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Tag
                            className={`w-4 h-4 flex-shrink-0 ${
                              discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`font-mono text-xs font-extrabold ${
                                  discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                                }`}
                              >
                                {appliedCoupon.code}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-white/80 text-[10px] font-bold text-[#1565C0]">
                                {getCouponTypeMeta(appliedCoupon.couponType).shortLabel}
                              </span>
                            </div>
                            <span
                              className={`text-[11px] block mt-0.5 ${
                                discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                              }`}
                            >
                              {discountAmount > 0
                                ? `Saving ₹${discountAmount} (${formatCouponDiscountLabel(appliedCoupon)})`
                                : couponStatusMessage || appliedCoupon.description}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className={`text-xs font-bold hover:underline flex-shrink-0 ${
                            discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                          }`}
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
                            onChange={(e) => {
                              setCouponInput(e.target.value.toUpperCase());
                              setCouponFeedback(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleApplyCoupon();
                              }
                            }}
                            placeholder="Enter promo code"
                            aria-label="Coupon code"
                            className="flex-1 px-4 py-2.5 rounded-full bg-[#F7FBFF] border border-[#CBE4FC] text-xs font-mono uppercase text-[#0E2A47] placeholder:text-[#8CA3BA] focus:bg-white focus:outline-none focus:border-[#1565C0]"
                          />
                          <button
                            type="button"
                            onClick={() => handleApplyCoupon()}
                            className="px-4 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        {liveCoupons.length > 0 && (
                          <div className="space-y-1.5">
                            {liveCoupons.slice(0, 3).map((cpn) => (
                              <button
                                key={cpn.id}
                                type="button"
                                onClick={() => handleApplyCoupon(cpn.code)}
                                className="w-full text-left px-3.5 py-2 rounded-xl bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[11px] text-[#1565C0] font-semibold flex items-center justify-between gap-2 transition-colors"
                              >
                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                  <Tag className="w-3 h-3 flex-shrink-0" />
                                  <span className="font-mono font-extrabold flex-shrink-0">
                                    {cpn.code}
                                  </span>
                                  <span className="px-1.5 py-0.5 rounded-md bg-white text-[9px] font-bold text-[#0E2A47] flex-shrink-0">
                                    {getCouponTypeMeta(cpn.couponType).shortLabel}
                                  </span>
                                  <span className="truncate text-[#4A647E]">{cpn.description}</span>
                                </span>
                                <span className="font-mono font-extrabold flex-shrink-0">APPLY</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {couponFeedback && (
                      <p
                        className={`text-xs font-semibold px-3 py-2 rounded-xl border ${
                          couponFeedback.ok
                            ? 'bg-[#ECF9F2] border-[#BBE5CE] text-[#1E6B47]'
                            : 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]'
                        }`}
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>

                  {/* Shiprocket Live PIN-Code Delivery Calculator */}
                  <div className="rounded-2xl bg-[#F4FAFF] border border-[#CBE4FC] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#1565C0]">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Shiprocket PIN Delivery</span>
                      </span>
                      <span className="text-[10px] font-mono text-[#557494]">
                        Parcel ~{parcelWeightKg.toFixed(2)} kg
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinInput}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/\D/g, '').slice(0, 6);
                          setPinInput(clean);
                          if (clean.length === 6) {
                            calculateShippingByPincode(clean, false);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            calculateShippingByPincode(pinInput, false);
                          }
                        }}
                        placeholder="6-digit PIN (e.g. 560050)"
                        aria-label="Delivery PIN code"
                        className="flex-1 min-w-0 px-3.5 py-2.5 rounded-full bg-white border border-[#CBE4FC] text-xs font-mono font-bold text-[#0E2A47] placeholder:font-sans placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none focus:border-[#1565C0]"
                      />
                      <button
                        type="button"
                        disabled={shippingLoading}
                        onClick={() => calculateShippingByPincode(pinInput, false)}
                        className="px-4 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-bold transition-colors flex-shrink-0"
                      >
                        {shippingLoading ? 'Checking...' : 'Check'}
                      </button>
                    </div>

                    {shippingError && (
                      <p className="text-[11px] font-semibold text-[#C2410C]">{shippingError}</p>
                    )}

                    {shippingQuote && (
                      <div className="rounded-xl bg-white border border-[#BBE5CE] px-3 py-2 text-[11px] space-y-0.5">
                        <div className="flex items-center justify-between font-bold text-[#1E6B47]">
                          <span>
                            {shippingQuote.courierName}
                          </span>
                          <span className="font-mono text-[#1565C0]">₹{shippingQuote.charge}</span>
                        </div>
                        <p className="text-[#4A647E]">{shippingQuote.etd}</p>
                      </div>
                    )}
                  </div>

                  {/* Line-by-Line Totals */}
                  <div className="space-y-3 text-sm text-[#2B4C6F]">
                    <div className="flex justify-between">
                      <span>Items Subtotal</span>
                      <span className="font-mono font-bold text-[#0E2A47]">₹{subtotal}</span>
                    </div>
                    {discountAmount > 0 && appliedCoupon && (
                      <div className="flex justify-between text-[#1E6B47] font-bold">
                        <span>Coupon ({appliedCoupon.code})</span>
                        <span className="font-mono">−₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center gap-2">
                      <span>Shiprocket Delivery</span>
                      <span className="font-mono font-bold text-right">
                        {shippingCost !== null && shippingQuote ? (
                          <span className="text-[#1565C0]">
                            ₹{shippingCost}{' '}
                            <span className="text-[10px] font-normal text-[#557494]">
                              ({shippingQuote.pincode})
                            </span>
                          </span>
                        ) : (
                          <span className="text-xs font-sans text-[#557494]">
                            Enter PIN above
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[#557494]">
                      <span>Estimated GST (included)</span>
                      <span className="font-mono">
                        ₹{((subtotal - discountAmount) * 0.05).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EFF6FC] flex justify-between items-baseline">
                    <div>
                      <span className="font-sans text-base font-extrabold text-[#0E2A47] block">
                        {shippingCost !== null ? 'Grand Total' : 'Items Total'}
                      </span>
                      {shippingCost === null && (
                        <span className="text-[10px] text-[#557494]">
                          + Shiprocket PIN delivery at checkout
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-2xl font-extrabold text-[#1565C0]">
                      ₹{grandTotal}
                    </span>
                  </div>

                  {checkoutGuardMsg && (
                    <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3.5 py-2.5 rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{checkoutGuardMsg}</span>
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleProceedToCheckout}
                    className="btn-shimmer w-full py-4 px-6 bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-center text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-full shadow-[0_16px_36px_-10px_rgba(21,101,192,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <div className="pt-1 text-center text-xs text-[#557494] flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                    <span>Secure Checkout · FSSAI Certified · Bengaluru</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Sticky One-Thumb Mobile Checkout Bar Above MobileBottomNav */}
      {items.length > 0 && (
        <div className="lg:hidden fixed bottom-[58px] inset-x-0 z-20 px-3 pb-2 pointer-events-none">
          <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-[#0A254D]/95 backdrop-blur-xl text-white px-4 py-3 shadow-[0_14px_34px_-8px_rgba(10,37,77,0.55)] border border-white/15 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#A8D4FC]">
                {totalItems} {totalItems === 1 ? 'Pack' : 'Packs'}
                {shippingCost !== null ? ' · Incl. Delivery' : ''}
              </span>
              <span className="font-mono text-lg font-extrabold text-white leading-tight">
                ₹{grandTotal}
              </span>
            </div>
            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="btn-shimmer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2580E6] to-[#3B95F0] text-white text-xs font-extrabold shadow-md active:scale-95 flex-shrink-0"
            >
              <span>Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
