import React, { useState, useRef, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { useStorefront } from '../context/StorefrontContext';
import { useCart } from '../context/CartContext';
import { formatCouponDiscountLabel, getCouponTypeMeta } from '../lib/coupons';
import { OrderReviewCard } from '../components/reviews/OrderReviewCard';
import { PRODUCTS } from '../data/products';
import {
  GIFT_NOTE_STORAGE_KEY,
  validateFullName,
  validateEmail,
  validateIndianPhone,
  validateAddress,
  validateCityOrState,
  validatePincode,
  validateCouponInput,
} from '../utils/validation';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  Truck,
  ChevronRight,
  MessageCircle,
  Tag,
  Sparkles,
  Check,
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  Home,
  Briefcase,
  Gift,
  Plus,
  Minus,
  Pencil,
  Package,
} from 'lucide-react';

type ConciergeStep = 1 | 2 | 3;

interface QuickCity {
  label: string;
  city: string;
  state: string;
  samplePin: string;
  eta: string;
  fast?: boolean;
}

const QUICK_CITIES: QuickCity[] = [
  { label: 'Bengaluru', city: 'Bengaluru', state: 'Karnataka', samplePin: '560050', eta: 'Dispatched in 3–4 days · 1–2 days transit', fast: true },
  { label: 'Mumbai', city: 'Mumbai', state: 'Maharashtra', samplePin: '400001', eta: 'Dispatched in 3–4 days · 3–4 days transit' },
  { label: 'Hyderabad', city: 'Hyderabad', state: 'Telangana', samplePin: '500001', eta: 'Dispatched in 3–4 days · 2–3 days transit' },
  { label: 'Chennai', city: 'Chennai', state: 'Tamil Nadu', samplePin: '600001', eta: 'Dispatched in 3–4 days · 2–3 days transit' },
  { label: 'Delhi NCR', city: 'New Delhi', state: 'Delhi', samplePin: '110001', eta: 'Dispatched in 3–4 days · 4–5 days transit' },
  { label: 'Pune', city: 'Pune', state: 'Maharashtra', samplePin: '411001', eta: 'Dispatched in 3–4 days · 3–4 days transit' },
];

const PIN_PREFIX_MAP: Record<string, { city: string; state: string }> = {
  '560': { city: 'Bengaluru', state: 'Karnataka' },
  '561': { city: 'Bengaluru Rural', state: 'Karnataka' },
  '570': { city: 'Mysuru', state: 'Karnataka' },
  '400': { city: 'Mumbai', state: 'Maharashtra' },
  '411': { city: 'Pune', state: 'Maharashtra' },
  '500': { city: 'Hyderabad', state: 'Telangana' },
  '600': { city: 'Chennai', state: 'Tamil Nadu' },
  '110': { city: 'New Delhi', state: 'Delhi' },
  '122': { city: 'Gurugram', state: 'Haryana' },
  '201': { city: 'Noida', state: 'Uttar Pradesh' },
  '700': { city: 'Kolkata', state: 'West Bengal' },
  '380': { city: 'Ahmedabad', state: 'Gujarat' },
  '682': { city: 'Kochi', state: 'Kerala' },
  '302': { city: 'Jaipur', state: 'Rajasthan' },
};

const OCCASIONS = [
  { id: 'School Tiffin', label: 'School Tiffin' },
  { id: 'Toddler (1–3 yrs)', label: 'Toddler (1–3 yrs)' },
  { id: 'Family Evening', label: 'Family Evening' },
  { id: 'Gifting', label: 'Gifting' },
];

const UPI_APPS = ['GPay', 'PhonePe', 'Paytm', 'BHIM'];

export default function CheckoutPage() {
  const { user, isAuthenticated, isAuthReady, recordOrder } = useAuth();
  const { settings, coupons: liveCoupons } = useStorefront();
  const {
    items,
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
    clearCart,
    addToCart,
    addBundle,
    updateQuantity,
  } = useCart();

  const [step, setStep] = useState<ConciergeStep>(1);
  const [stepError, setStepError] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCoupon, setConfirmedCoupon] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [occasion, setOccasion] = useState<string>('School Tiffin');
  const [addressType, setAddressType] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiApp, setUpiApp] = useState<string>('GPay');
  const [giftNote, setGiftNote] = useState<string>('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
  });

  const conciergeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const savedNote = sessionStorage.getItem(GIFT_NOTE_STORAGE_KEY);
      if (savedNote) setGiftNote(savedNote);
    } catch {
      // ignore
    }
  }, []);

  // Automatically pre-fill contact fields from signed-in Nutri Elan account
  useEffect(() => {
    if (!user) return;
    setShippingDetails((prev) => ({
      ...prev,
      fullName: prev.fullName || user.name,
      email: prev.email || user.email,
      phone: prev.phone || user.phone,
    }));
  }, [user]);

  // Pre-fill PIN from earlier Cart Shiprocket check if present
  useEffect(() => {
    if (shippingQuote?.pincode && !shippingDetails.pincode) {
      const prefix = shippingQuote.pincode.slice(0, 3);
      const match = PIN_PREFIX_MAP[prefix];
      setShippingDetails((prev) => ({
        ...prev,
        pincode: shippingQuote.pincode,
        ...(match && !prev.city ? { city: match.city, state: match.state } : {}),
      }));
    }
  }, [shippingQuote, shippingDetails.pincode]);

  // Automatically calculate live Shiprocket rate whenever valid 6-digit PIN or paymentMethod (COD) changes
  useEffect(() => {
    const clean = shippingDetails.pincode.replace(/\D/g, '');
    if (clean.length === 6 && /^[1-9][0-9]{5}$/.test(clean) && items.length > 0) {
      const isCod = paymentMethod === 'cod';
      if (
        !shippingQuote ||
        shippingQuote.pincode !== clean ||
        shippingQuote.cod !== isCod
      ) {
        calculateShippingByPincode(clean, isCod);
      }
    }
  }, [shippingDetails.pincode, paymentMethod, items.length, shippingQuote, calculateShippingByPincode]);

  const firstName = shippingDetails.fullName.trim().split(/\s+/)[0] || '';
  const fieldV = {
    fullName: validateFullName(shippingDetails.fullName),
    phone: validateIndianPhone(shippingDetails.phone),
    email: validateEmail(shippingDetails.email),
    address: validateAddress(shippingDetails.address),
    city: validateCityOrState(shippingDetails.city, 'City'),
    state: validateCityOrState(shippingDetails.state, 'State'),
    pincode: validatePincode(shippingDetails.pincode),
  };
  const isStep1Valid = fieldV.fullName.valid && fieldV.phone.valid && fieldV.email.valid;
  const isStep2Valid =
    fieldV.address.valid && fieldV.city.valid && fieldV.state.valid && fieldV.pincode.valid;

  const completionPct =
    step === 1
      ? isStep1Valid
        ? 38
        : 18
      : step === 2
      ? isStep2Valid
        ? 76
        : 55
      : 96;

  const isBengaluru =
    shippingDetails.city.toLowerCase().includes('bengaluru') ||
    shippingDetails.city.toLowerCase().includes('bangalore') ||
    shippingDetails.pincode.startsWith('560');

  const deliveryEta = shippingQuote
    ? shippingQuote.etd
    : isBengaluru
    ? 'Dispatched in 3–4 days · 1–2 days Bengaluru transit'
    : 'Dispatched in 3–4 days · Pan-India via Shiprocket';

  const featuredCoupon = liveCoupons[0] || null;
  const offerThreshold = featuredCoupon ? featuredCoupon.minSubtotal : 0;
  const offerRemaining = Math.max(0, offerThreshold - subtotal);
  const offerProgress =
    offerThreshold > 0 ? Math.min(100, Math.round((subtotal / offerThreshold) * 100)) : 100;

  const quickUpsellProducts = PRODUCTS.filter(
    (p) => !items.some((it) => it.product.id === p.id)
  ).slice(0, 2);

  const handleApplyCoupon = (code?: string) => {
    const target = code ?? couponInput;
    const check = validateCouponInput(target);
    if (!check.valid) {
      setCouponMsg({ ok: false, text: check.error || 'Enter a valid coupon code.' });
      return;
    }
    const res = applyCoupon(target);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
    setTimeout(() => setCouponMsg(null), 4000);
  };

  const handlePincodeChange = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 6);
    const prefix = clean.slice(0, 3);
    const match = PIN_PREFIX_MAP[prefix];
    setShippingDetails((prev) => ({
      ...prev,
      pincode: clean,
      ...(match ? { city: match.city, state: match.state } : {}),
    }));
  };

  const handleSelectQuickCity = (qc: QuickCity) => {
    setShippingDetails((prev) => ({
      ...prev,
      city: qc.city,
      state: qc.state,
      pincode: prev.pincode.length === 6 ? prev.pincode : qc.samplePin,
    }));
    setStepError(null);
  };

  const goToStep = (target: ConciergeStep) => {
    setStepError(null);
    if (target === 2 && !isStep1Valid) {
      setTouched((t) => ({ ...t, fullName: true, phone: true, email: true }));
      setStepError(
        fieldV.fullName.error ||
          fieldV.phone.error ||
          fieldV.email.error ||
          'Please share your name, 10-digit Indian mobile number, and valid email.'
      );
      return;
    }
    if (target === 3) {
      if (!isStep1Valid) {
        setStep(1);
        setTouched((t) => ({ ...t, fullName: true, phone: true, email: true }));
        setStepError(
          fieldV.fullName.error ||
            fieldV.phone.error ||
            fieldV.email.error ||
            'Let’s quickly start with your name, phone, and email first.'
        );
        return;
      }
      if (!isStep2Valid) {
        setStep(2);
        setTouched((t) => ({ ...t, pincode: true, city: true, state: true, address: true }));
        setStepError(
          fieldV.pincode.error ||
            fieldV.city.error ||
            fieldV.state.error ||
            fieldV.address.error ||
            'Please complete your delivery address and 6-digit Indian PIN code.'
        );
        return;
      }
    }
    setStep(target);
  };

  const handleStepKeyDown = (e: React.KeyboardEvent, next: ConciergeStep) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      goToStep(next);
    }
  };

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    if (!isStep1Valid) {
      setStep(1);
      setStepError('Almost there! Let’s fill in your name, phone, and email first.');
      conciergeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!isStep2Valid) {
      setStep(2);
      setStepError('Please complete your delivery address and 6-digit PIN code.');
      conciergeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const generatedId = `NE-${Math.floor(100000 + Math.random() * 900000)}`;
    const summaryText = items
      .map((it) => `${it.product.name} (×${it.quantity})`)
      .join(', ');

    // Persist order to Nutri Elan Foods Backend API (feeds Admin Orders & deducts live stock)
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: generatedId,
          customerName: shippingDetails.fullName,
          customerEmail: shippingDetails.email,
          customerPhone: shippingDetails.phone,
          addressType,
          address: shippingDetails.address,
          city: shippingDetails.city,
          state: shippingDetails.state,
          pincode: shippingDetails.pincode,
          occasion,
          kitchenNote: giftNote || undefined,
          items: items.map((it) => ({
            productId: it.product.id,
            slug: it.product.slug,
            name: it.product.name,
            netQty: it.product.netQty,
            unitPrice: it.product.mrp,
            quantity: it.quantity,
          })),
          couponCode: discountAmount > 0 && appliedCoupon ? appliedCoupon.code : null,
          shippingCharge: shippingCost ?? 0,
          shippingCourier: shippingQuote?.courierName || 'Shiprocket Courier',
          shippingEtd: shippingQuote?.etd || 'Dispatched in 3–4 days',
          parcelWeightKg,
          paymentMethod: paymentSummaryLabel,
        }),
      });
    } catch {
      // Non-blocking fallback so customer checkout never fails on transient network hiccup
    }

    recordOrder({
      id: generatedId,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      itemsSummary: summaryText,
      total: grandTotal,
      paymentMethod: paymentSummaryLabel,
      city: shippingDetails.city,
      occasion,
      status: 'Confirmed · Dispatched in 3–4 Days',
    });
    setOrderId(generatedId);
    setConfirmedTotal(grandTotal);
    setConfirmedCoupon(discountAmount > 0 && appliedCoupon ? appliedCoupon.code : null);
    setOrderPlaced(true);
    clearCart();
  };

  const paymentSummaryLabel =
    paymentMethod === 'upi'
      ? `UPI (${upiApp})`
      : paymentMethod === 'card'
      ? 'Card / Netbanking'
      : 'Cash on Delivery';

  if (orderPlaced) {
    const waUrl = `https://wa.me/919972387879?text=${encodeURIComponent(
      `Hi Nutri Elan Foods! I just placed order ${orderId} for ₹${confirmedTotal}${
        confirmedCoupon ? ` (Coupon: ${confirmedCoupon})` : ''
      } via ${paymentSummaryLabel}. Name: ${shippingDetails.fullName}, Occasion: ${occasion}, Address: ${shippingDetails.address}, ${shippingDetails.city} - ${shippingDetails.pincode}.`
    )}`;

    return (
      <>
        <Head>
          <title>Order Confirmed | Nutri Elan Foods</title>
        </Head>
        <Header />
        <main
          id="main-content"
          className="pt-32 sm:pt-36 pb-28 sm:pb-24 bg-gradient-to-b from-[#EBF5FE] via-[#F7FBFF] to-[#FFFFFF] min-h-screen"
        >
          <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-6 bg-white p-6 sm:p-10 rounded-[2.25rem] border border-[#CBE4FC] shadow-[0_28px_70px_-28px_rgba(21,101,192,0.25)]"
            >
              <div className="w-16 h-16 rounded-full bg-[#E6F6F0] border border-[#BBE5CE] text-[#2E9E52] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EBF5FE] text-[#1565C0] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  Dispatched Within 3–4 Days · Bengaluru
                </span>
                <h1 className="editorial-display text-3xl sm:text-4xl text-[#0E2A47]">
                  Thank you,{' '}
                  <span className="italic font-normal text-[#1565C0]">
                    {firstName || 'Friend'}!
                  </span>
                </h1>
                <p className="text-sm text-[#4A647E] leading-relaxed">
                  Your Nutri Elan Foods box for <strong className="text-[#0E2A47]">{occasion}</strong> is
                  confirmed and scheduled for fresh dispatch via Shiprocket within 3–4 days.
                </p>
              </div>

              <div className="p-5 bg-[#FFFDF7] rounded-2xl border border-[#EFE2C6] text-left space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE2C6]">
                  <span className="font-mono font-extrabold text-[#1565C0] text-sm">
                    {orderId}
                  </span>
                  <span className="font-mono font-bold text-[#2E9E52]">{deliveryEta}</span>
                </div>
                <p className="text-[#2B4C6F]">
                  <strong className="text-[#0E2A47]">Deliver to:</strong> {shippingDetails.fullName}{' '}
                  ({addressType}) — {shippingDetails.address}, {shippingDetails.city},{' '}
                  {shippingDetails.state} {shippingDetails.pincode}
                </p>
                <div className="flex items-center justify-between pt-1 text-[#2B4C6F]">
                  <span>
                    <strong className="text-[#0E2A47]">Payment:</strong> {paymentSummaryLabel}
                  </span>
                  <span className="font-mono font-extrabold text-[#0E2A47] text-sm">
                    ₹{confirmedTotal}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold rounded-full shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm on WhatsApp</span>
                </a>
                <Link
                  href="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold rounded-full shadow-md transition-colors"
                >
                  <span>Continue Shopping</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Post-Order Rate Us & Honest Review Widget */}
              <div className="pt-4 border-t border-[#EBF4FC]">
                <OrderReviewCard
                  orderId={orderId}
                  reviewerName={shippingDetails.fullName || 'Verified Parent'}
                />
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Checkout Concierge | Nutri Elan Foods</title>
      </Head>

      <Header />

      <main
        id="main-content"
        className="bg-gradient-to-b from-[#EBF5FE] via-[#F7FBFF] to-[#FFFFFF] min-h-screen"
      >
        {/* Airy Light-Blue Conversational Checkout Header */}
        <section className="pt-32 sm:pt-36 pb-8 sm:pb-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#557494]"
                >
                  <Link href="/" className="hover:text-[#1565C0] transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-60" />
                  <Link href="/cart" className="hover:text-[#1565C0] transition-colors">
                    Bag
                  </Link>
                  <ChevronRight className="w-3 h-3 opacity-60" />
                  <span className="text-[#1565C0]">Checkout</span>
                </nav>

                <h1 className="editorial-display text-3xl sm:text-5xl text-[#0E2A47] leading-[1.06]">
                  {firstName ? (
                    <>
                      Packing a fresh box for{' '}
                      <span className="italic font-normal text-[#1565C0]">{firstName}.</span>
                    </>
                  ) : (
                    <>
                      Let&apos;s pack your{' '}
                      <span className="italic font-normal text-[#1565C0]">snack box.</span>
                    </>
                  )}
                </h1>
              </div>

              {/* Interactive Clickable 3-Step Concierge Pill Bar */}
              <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-[#CBE4FC] shadow-xs self-start md:self-auto">
                {[
                  { num: 1 as const, label: 'You', done: isStep1Valid },
                  { num: 2 as const, label: 'Delivery', done: isStep2Valid },
                  { num: 3 as const, label: 'Payment', done: false },
                ].map((s) => {
                  const active = step === s.num;
                  return (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => goToStep(s.num)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#1565C0] text-white shadow-xs'
                          : s.done
                          ? 'bg-[#ECF9F2] text-[#1E6B47] hover:bg-[#DCF4E6]'
                          : 'text-[#557494] hover:text-[#1565C0] hover:bg-[#F2F8FE]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] font-mono font-extrabold flex items-center justify-center ${
                          active
                            ? 'bg-white/20 text-white'
                            : s.done
                            ? 'bg-[#2E9E52] text-white'
                            : 'bg-[#E3F1FD] text-[#1565C0]'
                        }`}
                      >
                        {s.done && !active ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : s.num}
                      </span>
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Conversational Concierge + Sticky Snack Box Summary */}
        <section className="pb-28 sm:pb-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile Compact Live Order Strip (Always Visible Above the Form on Phones) */}
            {items.length > 0 && (
              <div className="lg:hidden mb-5 rounded-2xl bg-white border border-[#CBE4FC] px-4 py-3.5 shadow-xs flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#1565C0] block">
                    Your Box · {totalItems} {totalItems === 1 ? 'Pack' : 'Packs'}
                  </span>
                  <span className="text-xs text-[#4A647E] truncate block">
                    {shippingQuote
                      ? `Shiprocket PIN ${shippingQuote.pincode}: ₹${shippingQuote.charge}`
                      : 'Delivery calculated on Step 2 PIN'}
                  </span>
                </div>
                <span className="font-mono text-xl font-extrabold text-[#1565C0] flex-shrink-0">
                  ₹{grandTotal}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT 7 COLS: CONVERSATIONAL CHECKOUT CONCIERGE */}
              <div ref={conciergeRef} className="lg:col-span-7 space-y-5">
                <div className="bg-white rounded-[2.25rem] border border-[#CBE4FC] shadow-[0_26px_68px_-28px_rgba(21,101,192,0.2)] overflow-hidden">
                  {/* Concierge Top Header + Smooth Progress Hairline */}
                  <div className="px-6 sm:px-8 pt-6 pb-5 bg-gradient-to-r from-[#F4FAFF] via-[#FFFFFF] to-[#FFFDF8] border-b border-[#E6F2FC] space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#1662C4] to-[#3894F0] text-white flex items-center justify-center shadow-sm flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-[#FEF4DF]" />
                          <span
                            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#2E9E52] ring-2 ring-white"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="font-sans text-sm font-extrabold text-[#0E2A47] block leading-tight">
                            Nutri Elan Kitchen Concierge
                          </span>
                          <span className="text-[11px] text-[#557494] block">
                            Step {step} of 3 · Takes under 30 seconds
                          </span>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] font-bold text-[#1565C0] bg-[#EBF5FE] border border-[#CBE4FC] px-3 py-1 rounded-full">
                        {completionPct}% ready
                      </span>
                    </div>

                    <div className="h-1.5 w-full rounded-full bg-[#E6F2FC] overflow-hidden">
                      <motion.div
                        animate={{ width: `${completionPct}%` }}
                        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#2B82E5] via-[#1565C0] to-[#2E9E52]"
                      />
                    </div>
                  </div>

                  {/* Completed Conversation Memory Trail (Click Any Chip to Edit!) */}
                  {(step > 1 || (step === 1 && isStep2Valid)) && (
                    <div className="px-6 sm:px-8 pt-5 flex flex-wrap gap-2">
                      {step > 1 && isStep1Valid && (
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] border border-[#CBE4FC] text-xs text-[#0E2A47] transition-colors group"
                        >
                          <Check className="w-3.5 h-3.5 text-[#2E9E52]" />
                          <span className="font-semibold">
                            For <strong>{shippingDetails.fullName}</strong> · {shippingDetails.phone}
                          </span>
                          <Pencil className="w-3 h-3 text-[#1565C0] opacity-60 group-hover:opacity-100" />
                        </button>
                      )}
                      {step > 2 && isStep2Valid && (
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] border border-[#CBE4FC] text-xs text-[#0E2A47] transition-colors group"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#1565C0]" />
                          <span className="font-semibold">
                            {addressType}: {shippingDetails.city} {shippingDetails.pincode}
                          </span>
                          <Pencil className="w-3 h-3 text-[#1565C0] opacity-60 group-hover:opacity-100" />
                        </button>
                      )}
                    </div>
                  )}

                  {/* Active Conversational Stage */}
                  <div className="p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                      {/* STAGE 1 — CONVERSATIONAL "WHO ARE WE PACKING FOR?" */}
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-7"
                        >
                          {/* Concierge Chat Bubble */}
                          <div className="rounded-2xl rounded-tl-md bg-[#F4FAFF] border border-[#DCEEFB] px-5 py-4 text-sm text-[#1E3B5A] leading-relaxed">
                            <span className="font-serif italic text-base sm:text-lg text-[#0E2A47] block mb-0.5">
                              &ldquo;Hi there! Who are we packing this wholesome box for today?&rdquo;
                            </span>
                            <span className="text-xs text-[#557494]">
                              Just fill in the blanks below — we&apos;ll text your Bengaluru
                              dispatch updates right away.
                            </span>
                          </div>

                          {/* Conversational Fill-in-the-Sentence Mad-Libs Inputs with Live Validation */}
                          <div className="space-y-5 text-base sm:text-[17px] text-[#2B4C6F] leading-[2.1]">
                            <div>
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2">
                                <span className="font-serif text-lg sm:text-xl text-[#0E2A47]">
                                  My name is
                                </span>
                                <input
                                  type="text"
                                  autoFocus
                                  value={shippingDetails.fullName}
                                  onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                                  onChange={(e) => {
                                    setShippingDetails({
                                      ...shippingDetails,
                                      fullName: e.target.value,
                                    });
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 2)}
                                  placeholder="e.g. Priya Sharma"
                                  aria-label="Full Name"
                                  className={`flex-1 min-w-[200px] px-3.5 py-1.5 rounded-xl bg-[#F7FBFF] border-b-2 focus:bg-white text-[#0E2A47] font-sans font-bold text-base placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                                    touched.fullName && !fieldV.fullName.valid
                                      ? 'border-[#F97316]'
                                      : fieldV.fullName.valid
                                      ? 'border-[#2E9E52]'
                                      : 'border-[#9CCBF7] focus:border-[#1565C0]'
                                  }`}
                                />
                                <span className="font-serif text-lg sm:text-xl text-[#0E2A47]">.</span>
                              </div>
                              {touched.fullName && !fieldV.fullName.valid && (
                                <p className="text-[11px] font-semibold text-[#C2410C] mt-1 leading-snug">
                                  {fieldV.fullName.error}
                                </p>
                              )}
                            </div>

                            <div>
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2">
                                <span className="font-serif text-lg sm:text-xl text-[#0E2A47]">
                                  Send WhatsApp updates to
                                </span>
                                <input
                                  type="tel"
                                  inputMode="tel"
                                  value={shippingDetails.phone}
                                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                                  onChange={(e) => {
                                    setShippingDetails({
                                      ...shippingDetails,
                                      phone: e.target.value,
                                    });
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 2)}
                                  placeholder="+91 98765 43210"
                                  aria-label="Phone Number"
                                  className={`flex-1 min-w-[190px] px-3.5 py-1.5 rounded-xl bg-[#F7FBFF] border-b-2 focus:bg-white text-[#0E2A47] font-mono font-bold text-sm sm:text-base placeholder:font-sans placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                                    touched.phone && !fieldV.phone.valid
                                      ? 'border-[#F97316]'
                                      : fieldV.phone.valid
                                      ? 'border-[#2E9E52]'
                                      : 'border-[#9CCBF7] focus:border-[#1565C0]'
                                  }`}
                                />
                              </div>
                              {touched.phone && !fieldV.phone.valid && (
                                <p className="text-[11px] font-semibold text-[#C2410C] mt-1 leading-snug">
                                  {fieldV.phone.error}
                                </p>
                              )}
                            </div>

                            <div>
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2">
                                <span className="font-serif text-lg sm:text-xl text-[#0E2A47]">
                                  and email my receipt to
                                </span>
                                <input
                                  type="email"
                                  value={shippingDetails.email}
                                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                                  onChange={(e) => {
                                    setShippingDetails({
                                      ...shippingDetails,
                                      email: e.target.value,
                                    });
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 2)}
                                  placeholder="priya@example.com"
                                  aria-label="Email Address"
                                  className={`flex-1 min-w-[220px] px-3.5 py-1.5 rounded-xl bg-[#F7FBFF] border-b-2 focus:bg-white text-[#0E2A47] font-sans font-semibold text-sm sm:text-base placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                                    touched.email && !fieldV.email.valid
                                      ? 'border-[#F97316]'
                                      : fieldV.email.valid
                                      ? 'border-[#2E9E52]'
                                      : 'border-[#9CCBF7] focus:border-[#1565C0]'
                                  }`}
                                />
                              </div>
                              {touched.email && !fieldV.email.valid && (
                                <p className="text-[11px] font-semibold text-[#C2410C] mt-1 leading-snug">
                                  {fieldV.email.error}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Delightful 1-Tap Personalization Chips */}
                          <div className="pt-2 space-y-2.5">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#557494] block">
                              Who&apos;s snacking? (Optional note for our kitchen)
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {OCCASIONS.map((occ) => {
                                const selected = occasion === occ.id;
                                return (
                                  <button
                                    key={occ.id}
                                    type="button"
                                    onClick={() => setOccasion(occ.id)}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                                      selected
                                        ? 'bg-[#EBF5FE] border-[#1565C0] text-[#1565C0] shadow-2xs'
                                        : 'bg-white border-[#DCEEFB] text-[#4A647E] hover:border-[#9CCBF7] hover:text-[#0E2A47]'
                                    }`}
                                  >
                                    {selected && <Check className="w-3.5 h-3.5 text-[#1565C0]" />}
                                    <span>{occ.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {stepError && (
                            <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-4 py-2.5 rounded-xl">
                              {stepError}
                            </p>
                          )}

                          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                            <span className="text-[11px] text-[#6D859E] hidden sm:inline">
                              Press <kbd className="px-1.5 py-0.5 rounded bg-[#F2F8FE] border border-[#CBE4FC] font-mono text-[10px]">Enter</kbd> to continue
                            </span>
                            <button
                              type="button"
                              onClick={() => goToStep(2)}
                              className="btn-shimmer w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs sm:text-sm font-bold shadow-[0_14px_30px_-10px_rgba(21,101,192,0.5)] transition-all active:scale-[0.98]"
                            >
                              <span>Next: Where to Deliver</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STAGE 2 — SMART DELIVERY WITH 1-TAP CITY & PIN AUTO-FILL */}
                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-6"
                        >
                          {/* Personalized Concierge Prompt */}
                          <div className="rounded-2xl rounded-tl-md bg-[#F4FAFF] border border-[#DCEEFB] px-5 py-4 text-sm text-[#1E3B5A] leading-relaxed">
                            <span className="font-serif italic text-base sm:text-lg text-[#0E2A47] block mb-0.5">
                              &ldquo;Lovely, {firstName || 'friend'}! Where should we deliver your
                              snacks?&rdquo;
                            </span>
                            <span className="text-xs text-[#557494]">
                              Tap a city or type your 6-digit PIN code — we&apos;ll auto-fill your
                              city &amp; state for you.
                            </span>
                          </div>

                          {/* 1-Tap Quick Metro Selector Chips */}
                          <div className="space-y-2">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#557494] block">
                              Quick-Tap Popular Cities
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {QUICK_CITIES.map((qc) => {
                                const active =
                                  shippingDetails.city.toLowerCase() === qc.city.toLowerCase();
                                return (
                                  <button
                                    key={qc.label}
                                    type="button"
                                    onClick={() => handleSelectQuickCity(qc)}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                                      active
                                        ? 'bg-[#1565C0] border-[#1565C0] text-white shadow-xs'
                                        : 'bg-[#F7FBFF] border-[#D4E9FC] text-[#1E3B5A] hover:border-[#1565C0] hover:text-[#1565C0]'
                                    }`}
                                  >
                                    <span>{qc.label}</span>
                                    {qc.fast && (
                                      <span
                                        className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full ${
                                          active
                                            ? 'bg-white/20 text-[#FEF4DF]'
                                            : 'bg-[#ECF9F2] text-[#1E6B47]'
                                        }`}
                                      >
                                        Fast
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Address Type Pills (Home / Work / Other) */}
                          <div className="flex items-center gap-2">
                            {(
                              [
                                { id: 'Home', icon: Home },
                                { id: 'Work', icon: Briefcase },
                                { id: 'Other', icon: Gift },
                              ] as const
                            ).map((t) => {
                              const Icon = t.icon;
                              const active = addressType === t.id;
                              return (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={() => setAddressType(t.id)}
                                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                                    active
                                      ? 'bg-[#FFFDF5] border-[#E8C57B] text-[#9A6310]'
                                      : 'bg-white border-[#E3EFFA] text-[#557494] hover:text-[#0E2A47]'
                                  }`}
                                >
                                  <Icon className="w-3.5 h-3.5" />
                                  <span>{t.id}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Smart PIN + Street + Auto-Filled City/State with Live Validation */}
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                              <div className="sm:col-span-4">
                                <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                                  6-Digit PIN Code *
                                </label>
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={6}
                                  value={shippingDetails.pincode}
                                  onBlur={() => setTouched((t) => ({ ...t, pincode: true }))}
                                  onChange={(e) => {
                                    handlePincodeChange(e.target.value);
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 3)}
                                  placeholder="560050"
                                  className={`w-full px-4 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 font-mono font-bold text-sm text-[#0E2A47] focus:outline-none transition-all ${
                                    touched.pincode && !fieldV.pincode.valid
                                      ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                      : fieldV.pincode.valid
                                      ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                      : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                                  }`}
                                />
                                {touched.pincode && !fieldV.pincode.valid && (
                                  <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                                    {fieldV.pincode.error}
                                  </p>
                                )}
                              </div>
                              <div className="sm:col-span-4">
                                <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                                  City *
                                </label>
                                <input
                                  type="text"
                                  value={shippingDetails.city}
                                  onBlur={() => setTouched((t) => ({ ...t, city: true }))}
                                  onChange={(e) => {
                                    setShippingDetails({
                                      ...shippingDetails,
                                      city: e.target.value,
                                    });
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 3)}
                                  placeholder="Bengaluru"
                                  className={`w-full px-4 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-semibold text-[#0E2A47] focus:outline-none transition-all ${
                                    touched.city && !fieldV.city.valid
                                      ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                      : fieldV.city.valid
                                      ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                      : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                                  }`}
                                />
                                {touched.city && !fieldV.city.valid && (
                                  <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                                    {fieldV.city.error}
                                  </p>
                                )}
                              </div>
                              <div className="sm:col-span-4">
                                <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                                  State *
                                </label>
                                <input
                                  type="text"
                                  value={shippingDetails.state}
                                  onBlur={() => setTouched((t) => ({ ...t, state: true }))}
                                  onChange={(e) => {
                                    setShippingDetails({
                                      ...shippingDetails,
                                      state: e.target.value,
                                    });
                                    setStepError(null);
                                  }}
                                  onKeyDown={(e) => handleStepKeyDown(e, 3)}
                                  placeholder="Karnataka"
                                  className={`w-full px-4 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-semibold text-[#0E2A47] focus:outline-none transition-all ${
                                    touched.state && !fieldV.state.valid
                                      ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                      : fieldV.state.valid
                                      ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                      : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                                  }`}
                                />
                                {touched.state && !fieldV.state.valid && (
                                  <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                                    {fieldV.state.error}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                                House / Flat No., Apartment &amp; Street *
                              </label>
                              <input
                                type="text"
                                autoFocus
                                value={shippingDetails.address}
                                onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                                onChange={(e) => {
                                  setShippingDetails({
                                    ...shippingDetails,
                                    address: e.target.value,
                                  });
                                  setStepError(null);
                                }}
                                onKeyDown={(e) => handleStepKeyDown(e, 3)}
                                placeholder="e.g. Flat 4B, Green Meadows, Indiranagar 12th Main"
                                className={`w-full px-4 py-3.5 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] focus:outline-none transition-all ${
                                  touched.address && !fieldV.address.valid
                                    ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                    : fieldV.address.valid
                                    ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                    : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                                }`}
                              />
                              {touched.address && !fieldV.address.valid && (
                                <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                                  {fieldV.address.error}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Live Shiprocket PIN-Code Delivery Rate Card */}
                          {shippingLoading ? (
                            <div className="rounded-2xl bg-[#F4FAFF] border border-[#CBE4FC] p-4 flex items-center gap-3 text-xs text-[#1565C0] font-semibold">
                              <span className="w-4 h-4 rounded-full border-2 border-[#1565C0] border-t-transparent animate-spin flex-shrink-0" />
                              <span>Calculating live Shiprocket delivery charges for PIN {shippingDetails.pincode}...</span>
                            </div>
                          ) : shippingError ? (
                            <div className="rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] p-4 text-xs font-semibold text-[#C2410C]">
                              {shippingError}
                            </div>
                          ) : shippingQuote ? (
                            <div className="rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] p-4 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E6B47]">
                                  <Truck className="w-4 h-4 text-[#2E9E52]" />
                                  <span>{shippingQuote.courierName}</span>
                                </span>
                                <span className="font-mono text-sm font-extrabold text-[#1565C0] bg-white px-3 py-0.5 rounded-full border border-[#BBE5CE]">
                                  {shippingCost === 0 ? 'FREE' : `₹${shippingQuote.charge}`}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#2B5D42]">
                                PIN <strong className="font-mono">{shippingQuote.pincode}</strong> ·{' '}
                                {shippingQuote.etd} · Parcel ~{parcelWeightKg.toFixed(2)} kg
                              </p>
                            </div>
                          ) : (
                            <div className="rounded-2xl bg-[#F4FAFF] border border-[#DCEEFB] px-4 py-3 text-xs text-[#4A647E] flex items-center gap-2">
                              <Truck className="w-4 h-4 text-[#1565C0] flex-shrink-0" />
                              <span>
                                Enter your 6-digit PIN code above to automatically calculate
                                Shiprocket delivery charges.
                              </span>
                            </div>
                          )}

                          {stepError && (
                            <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-4 py-2.5 rounded-xl">
                              {stepError}
                            </p>
                          )}

                          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setStepError(null);
                                setStep(1);
                              }}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[#1565C0] text-xs font-bold transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Back</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => goToStep(3)}
                              className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs sm:text-sm font-bold shadow-[0_14px_30px_-10px_rgba(21,101,192,0.5)] transition-all active:scale-[0.98]"
                            >
                              <span>Next: Payment &amp; Confirm</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STAGE 3 — INTERACTIVE PAYMENT + LIVE PARCEL LABEL PREVIEW */}
                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-6"
                        >
                          <div className="rounded-2xl rounded-tl-md bg-[#F4FAFF] border border-[#DCEEFB] px-5 py-4 text-sm text-[#1E3B5A] leading-relaxed">
                            <span className="font-serif italic text-base sm:text-lg text-[#0E2A47] block mb-0.5">
                              &ldquo;Almost ready, {firstName || 'friend'}! Pick how you&apos;d like
                              to pay.&rdquo;
                            </span>
                            <span className="text-xs text-[#557494]">
                              All transactions are encrypted &amp; backed by our 48-hour freshness
                              promise.
                            </span>
                          </div>

                          {/* Tactile Payment Cards */}
                          <div className="space-y-3">
                            {[
                              {
                                id: 'upi' as const,
                                icon: Smartphone,
                                title: 'UPI Instant Pay',
                                sub: 'GPay, PhonePe, Paytm or BHIM · Instant confirmation',
                                badge: 'Recommended',
                              },
                              {
                                id: 'card' as const,
                                icon: CreditCard,
                                title: 'Credit / Debit Card / Netbanking',
                                sub: 'Visa, Mastercard, RuPay & all Indian banks',
                                badge: null,
                              },
                              ...(settings.codEnabled
                                ? [
                                    {
                                      id: 'cod' as const,
                                      icon: Banknote,
                                      title: 'Cash on Delivery (COD)',
                                      sub:
                                        settings.codExtraFee > 0
                                          ? `Pay at your doorstep (+₹${settings.codExtraFee} courier COD handling)`
                                          : 'Pay conveniently at your doorstep when your box arrives',
                                      badge: null,
                                    },
                                  ]
                                : []),
                            ].map((opt) => {
                              const Icon = opt.icon;
                              const active = paymentMethod === opt.id;
                              return (
                                <div
                                  key={opt.id}
                                  onClick={() => setPaymentMethod(opt.id)}
                                  role="radio"
                                  aria-checked={active}
                                  tabIndex={0}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      setPaymentMethod(opt.id);
                                    }
                                  }}
                                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                                    active
                                      ? 'border-[#1565C0] bg-[#F2F8FE] ring-2 ring-[#1565C0]/15'
                                      : 'border-[#DCEEFB] bg-white hover:border-[#9CCBF7]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3.5">
                                      <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                          active
                                            ? 'bg-[#1565C0] text-white'
                                            : 'bg-[#EBF5FE] text-[#1565C0]'
                                        }`}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </div>
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <span className="font-bold text-sm text-[#0E2A47]">
                                            {opt.title}
                                          </span>
                                          {opt.badge && (
                                            <span className="px-2 py-0.5 rounded-full bg-[#ECF9F2] text-[#1E6B47] font-mono text-[9px] font-bold uppercase tracking-wider">
                                              {opt.badge}
                                            </span>
                                          )}
                                        </div>
                                        <span className="text-xs text-[#4A647E] block mt-0.5">
                                          {opt.sub}
                                        </span>
                                      </div>
                                    </div>

                                    <span
                                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                        active
                                          ? 'border-[#1565C0] bg-[#1565C0]'
                                          : 'border-[#B9DCFA] bg-white'
                                      }`}
                                    >
                                      {active && <Check className="w-3 h-3 text-white stroke-[3]" />}
                                    </span>
                                  </div>

                                  {opt.id === 'upi' && active && (
                                    <div className="mt-3 pt-3 border-t border-[#D4E9FC] flex flex-wrap items-center gap-2 pl-14">
                                      {UPI_APPS.map((app) => (
                                        <button
                                          key={app}
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setUpiApp(app);
                                          }}
                                          className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                                            upiApp === app
                                              ? 'bg-[#1565C0] border-[#1565C0] text-white'
                                              : 'bg-white border-[#CBE4FC] text-[#2B4C6F] hover:border-[#1565C0]'
                                          }`}
                                        >
                                          {app}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Live Miniature Boutique Parcel Label Preview */}
                          <div className="rounded-2xl bg-[#FFFDF7] border border-[#EFE2C6] p-4 sm:p-5 space-y-2.5">
                            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310]">
                              <span className="inline-flex items-center gap-1.5">
                                <Package className="w-3.5 h-3.5" />
                                <span>Live Kitchen Dispatch Label</span>
                              </span>
                              <span>{occasion}</span>
                            </div>
                            <p className="text-xs text-[#0E2A47] leading-relaxed">
                              <strong>{shippingDetails.fullName}</strong> ({addressType}) ·{' '}
                              {shippingDetails.address}, {shippingDetails.city},{' '}
                              {shippingDetails.state} – {shippingDetails.pincode}
                            </p>
                            {giftNote && (
                              <p className="text-[11px] italic text-[#7B5A20] bg-white/80 border border-[#F2DFB4] rounded-xl px-3 py-1.5">
                                Kitchen Note: &ldquo;{giftNote}&rdquo;
                              </p>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#557494] pt-1 border-t border-[#F4EAD4]">
                              <span>{deliveryEta}</span>
                              <span className="font-bold text-[#1565C0]">
                                {paymentSummaryLabel} · ₹{grandTotal}
                              </span>
                            </div>
                          </div>

                          <div className="pt-1 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[#1565C0] text-xs font-bold transition-colors"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Back</span>
                            </button>

                            <button
                              type="button"
                              disabled={items.length === 0}
                              onClick={handlePlaceOrder}
                              className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_18px_38px_-12px_rgba(21,101,192,0.55)] transition-all active:scale-[0.98] disabled:opacity-45"
                            >
                              <Lock className="w-4 h-4" />
                              <span>Confirm &amp; Place Order · ₹{grandTotal}</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: ELEVATED STICKY SNACK BOX SUMMARY */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
                <div className="bg-white rounded-[2.25rem] p-6 sm:p-7 border border-[#CBE4FC] shadow-[0_24px_56px_-28px_rgba(21,101,192,0.22)] space-y-5">
                  <div className="flex items-center justify-between border-b border-[#EBF4FC] pb-3.5">
                    <h2 className="font-sans text-lg font-extrabold text-[#0E2A47]">
                      Your Snack Box ({totalItems})
                    </h2>
                    <Link
                      href="/shop"
                      className="text-[11px] font-bold text-[#1565C0] hover:underline"
                    >
                      + Add more
                    </Link>
                  </div>

                  {/* Empty Bag Warm Recovery */}
                  {items.length === 0 ? (
                    <div className="py-6 text-center space-y-4">
                      {isAuthReady && !isAuthenticated ? (
                        <>
                          <p className="text-sm text-[#4A647E]">
                            Sign in to your Nutri Elan account to load your saved snack box and
                            check out in 30 seconds.
                          </p>
                          <Link
                            href="/login?next=/checkout"
                            className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs font-bold shadow-sm transition-colors"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>Sign In / Create Account</span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-[#4A647E]">
                            Your snack box is empty right now. Try our 4-pack starter box in one tap!
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              addBundle(PRODUCTS, 1, { label: '4-Pack Family Taster Box' })
                            }
                            className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-sm transition-colors"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#FEF4DF]" />
                            <span>Add All 4 Packs · ₹230</span>
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    <>
                      {/* Live Coupon Reward Progress Meter */}
                      {featuredCoupon && (
                        <div className="rounded-2xl bg-[#F4FAFF] border border-[#DCEEFB] p-3.5 space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            {offerRemaining === 0 ? (
                              <span className="text-[#1E6B47] inline-flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E52]" />
                                <span>
                                  {formatCouponDiscountLabel(featuredCoupon)} Ready (Code{' '}
                                  {featuredCoupon.code})
                                </span>
                              </span>
                            ) : (
                              <span className="text-[#1E3B5A]">
                                Add <strong className="text-[#1565C0]">₹{offerRemaining}</strong>{' '}
                                more for {formatCouponDiscountLabel(featuredCoupon)} (
                                {featuredCoupon.code})
                              </span>
                            )}
                            <span className="font-mono text-[#1565C0]">{offerProgress}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#DCEEFB] overflow-hidden">
                            <motion.div
                              animate={{ width: `${offerProgress}%` }}
                              transition={{ duration: 0.4 }}
                              className={`h-full rounded-full ${
                                offerRemaining === 0 ? 'bg-[#2E9E52]' : 'bg-[#2B82E5]'
                              }`}
                            />
                          </div>
                        </div>
                      )}

                      {/* Cart Items with Inline +/- Controls */}
                      <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-[#EFF6FC] text-xs pr-0.5">
                        {items.map((item) => (
                          <div
                            key={item.product.id}
                            className="pt-3 first:pt-0 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F2F8FD] border border-[#E3F1FD] flex-shrink-0">
                                <Image
                                  src={item.product.primaryImage}
                                  alt={item.product.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <span className="font-bold text-[#0E2A47] block truncate">
                                  {item.product.name}
                                </span>
                                <span className="text-[11px] text-[#557494]">
                                  ₹{item.product.mrp} · {item.product.netQty}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 flex-shrink-0">
                              <div className="inline-flex items-center rounded-full bg-[#F2F8FE] border border-[#CBE4FC] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  aria-label={`Decrease ${item.product.name}`}
                                  className="w-6 h-6 rounded-full hover:bg-white text-[#1565C0] flex items-center justify-center transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-6 text-center font-mono text-[11px] font-extrabold text-[#0E2A47]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  aria-label={`Increase ${item.product.name}`}
                                  className="w-6 h-6 rounded-full hover:bg-white text-[#1565C0] flex items-center justify-center transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="font-mono font-bold text-[#0E2A47] min-w-[42px] text-right">
                                ₹{item.product.mrp * item.quantity}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick 1-Tap Add Missing Packs */}
                      {quickUpsellProducts.length > 0 && (
                        <div className="pt-3 border-t border-[#EFF6FC] space-y-2">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#557494] block">
                            Quickly complete your box
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {quickUpsellProducts.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => addToCart(p, 1, { silent: true })}
                                className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#F7FBFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] text-left transition-colors group"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="relative w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
                                    <Image
                                      src={p.primaryImage}
                                      alt={p.name}
                                      fill
                                      sizes="32px"
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="block text-[11px] font-bold text-[#0E2A47] truncate">
                                      {p.name}
                                    </span>
                                    <span className="block font-mono text-[10px] text-[#1565C0] font-bold">
                                      ₹{p.mrp}
                                    </span>
                                  </div>
                                </div>
                                <span className="w-6 h-6 rounded-full bg-white group-hover:bg-[#1565C0] text-[#1565C0] group-hover:text-white border border-[#CBE4FC] flex items-center justify-center flex-shrink-0 transition-colors">
                                  <Plus className="w-3 h-3" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Coupon & Totals */}
                      <div className="pt-4 border-t border-[#EBF4FC] space-y-2.5 text-xs">
                        {appliedCoupon ? (
                          <div className="space-y-1.5">
                            <div
                              className={`flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border ${
                                discountAmount > 0
                                  ? 'bg-[#ECF9F2] border-[#BBE5CE]'
                                  : 'bg-[#FFFBEB] border-[#FDE68A]'
                              }`}
                            >
                              <span
                                className={`inline-flex items-center gap-1.5 font-mono font-bold ${
                                  discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                                }`}
                              >
                                <Tag className="w-3.5 h-3.5" />
                                <span>{appliedCoupon.code}</span>
                                <span className="px-1.5 py-0.5 rounded-full bg-white/80 font-sans text-[9px] font-bold text-[#1565C0]">
                                  {getCouponTypeMeta(appliedCoupon.couponType).shortLabel}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={removeCoupon}
                                className={`text-[11px] font-bold hover:underline ${
                                  discountAmount > 0 ? 'text-[#1E6B47]' : 'text-[#9A6310]'
                                }`}
                              >
                                Remove
                              </button>
                            </div>
                            {discountAmount > 0 ? (
                              <p className="text-[11px] text-[#1E6B47] font-semibold px-1">
                                Saving ₹{discountAmount} ({formatCouponDiscountLabel(appliedCoupon)})
                              </p>
                            ) : (
                              couponStatusMessage && (
                                <p className="text-[11px] text-[#9A6310] font-medium px-1">
                                  {couponStatusMessage}
                                </p>
                              )
                            )}
                          </div>
                        ) : (
                          <div className="space-y-1.5 pb-1">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={couponInput}
                                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                                placeholder="Enter promo code"
                                className="flex-1 px-3.5 py-2 rounded-full bg-[#F7FBFF] border border-[#CBE4FC] text-[11px] font-mono uppercase text-[#0E2A47] focus:outline-none focus:border-[#1565C0]"
                              />
                              <button
                                type="button"
                                onClick={() => handleApplyCoupon()}
                                className="px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-[11px] font-bold transition-colors"
                              >
                                Apply
                              </button>
                            </div>
                            {liveCoupons.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {liveCoupons.slice(0, 3).map((cpn) => (
                                  <button
                                    key={cpn.id}
                                    type="button"
                                    onClick={() => handleApplyCoupon(cpn.code)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] border border-[#CBE4FC] text-[10px] font-semibold text-[#1565C0] transition-colors"
                                  >
                                    <Tag className="w-3 h-3" />
                                    <span className="font-mono font-extrabold">{cpn.code}</span>
                                    <span className="text-[#557494]">
                                      · {formatCouponDiscountLabel(cpn)}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                        {couponMsg && (
                          <p
                            className={`text-[11px] font-semibold ${
                              couponMsg.ok ? 'text-[#1E6B47]' : 'text-red-600'
                            }`}
                          >
                            {couponMsg.text}
                          </p>
                        )}

                        <div className="flex justify-between text-[#4A647E] pt-1">
                          <span>Subtotal</span>
                          <span className="font-mono font-bold text-[#0E2A47]">₹{subtotal}</span>
                        </div>
                        {discountAmount > 0 && appliedCoupon && (
                          <div className="flex justify-between text-[#1E6B47] font-bold">
                            <span>Coupon ({appliedCoupon.code})</span>
                            <span className="font-mono">−₹{discountAmount}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center gap-2 text-[#4A647E]">
                          <span>Shiprocket Delivery</span>
                          <span className="font-mono font-bold text-[#1565C0] text-right">
                            {shippingLoading
                              ? 'Calculating...'
                              : shippingCost !== null && shippingQuote
                              ? `₹${shippingCost} (PIN ${shippingQuote.pincode})`
                              : 'Calculated by PIN'}
                          </span>
                        </div>
                        <div className="pt-3 border-t border-[#EBF4FC] flex justify-between items-baseline font-extrabold text-sm text-[#0E2A47]">
                          <div>
                            <span className="block">
                              {shippingCost !== null ? 'Total Payable' : 'Items Total'}
                            </span>
                            {shippingCost === null && (
                              <span className="text-[10px] font-normal text-[#557494]">
                                + Shiprocket delivery on Step 2 PIN
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-2xl text-[#1565C0]">₹{grandTotal}</span>
                        </div>
                      </div>

                      {step < 3 && (
                        <button
                          type="button"
                          onClick={handlePlaceOrder}
                          className="btn-shimmer w-full py-3.5 px-6 bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all flex items-center justify-center gap-2"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>
                            {isStep1Valid && isStep2Valid
                              ? `Place Order · ₹${grandTotal}`
                              : `Continue Checkout · ₹${grandTotal}`}
                          </span>
                        </button>
                      )}

                      <div className="text-center text-[11px] text-[#557494] flex items-center justify-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                        <span>FSSAI Certified · Dispatched in 3–4 Days</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
