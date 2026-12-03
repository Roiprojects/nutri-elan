import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useCart } from '../context/CartContext';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Truck,
  ChevronRight,
  MessageCircle,
  Tag,
} from 'lucide-react';

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    totalItems,
    appliedCoupon,
    discountAmount,
    shippingCost,
    grandTotal,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCoupon, setConfirmedCoupon] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
  });

  const handleApplyCoupon = (code?: string) => {
    const res = applyCoupon(code ?? couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
    setTimeout(() => setCouponMsg(null), 4000);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `NE-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setConfirmedTotal(grandTotal);
    setConfirmedCoupon(discountAmount > 0 && appliedCoupon ? appliedCoupon.code : null);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    const waUrl = `https://wa.me/919972387879?text=${encodeURIComponent(
      `Hi Nutri Elan! I just placed order ${orderId} for ₹${confirmedTotal}${
        confirmedCoupon ? ` (Coupon: ${confirmedCoupon})` : ''
      } (${paymentMethod.toUpperCase()}). Name: ${shippingDetails.fullName}, City: ${shippingDetails.city}.`
    )}`;

    return (
      <>
        <Head>
          <title>Order Confirmed | Nutri Elan Foods</title>
        </Head>
        <Header />
        <main id="main-content" className="pt-36 pb-24 bg-transparent min-h-screen">
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6 bg-white p-8 sm:p-12 rounded-[2rem] border border-[#0C458F]/15 shadow-[0_26px_65px_-28px_rgba(12,69,143,0.28)] mt-6">
            <div className="w-16 h-16 rounded-full bg-[#E6F6F0] text-[#2E9E52] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="font-sans text-3xl font-extrabold text-[#0F223D]">Order Received!</h1>
            <p className="text-sm text-[#4A5B72]">
              Thank you, <strong className="text-[#0F223D]">{shippingDetails.fullName}</strong>.
              Your Nutri Elan order has been registered for fresh Bengaluru dispatch.
            </p>
            <div className="p-5 bg-[#F2F8FD] rounded-2xl border border-[#0C458F]/15 font-mono text-xs text-[#0F223D] space-y-1.5">
              <p className="font-extrabold text-[#0C458F] text-sm">Order ID: {orderId}</p>
              <p>Total Payable: ₹{confirmedTotal}</p>
              <p>Payment Mode: {paymentMethod.toUpperCase()}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold rounded-full shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold rounded-full shadow-sm transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Secure Checkout | Nutri Elan Foods</title>
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* Royal Cobalt Hero Banner with 3-Step Indicator */}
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
              <Link href="/cart" className="hover:text-white transition-colors">
                Bag
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Checkout</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Secure{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">Checkout</span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono">
              <span className="px-3.5 py-1.5 rounded-full bg-white/15 text-[#A3D1C2]">
                01. Bag ✓
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white text-[#0C458F] font-bold shadow-sm">
                02. Shipping &amp; Payment
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white/70">
                03. Confirmation
              </span>
            </div>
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
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left 8 Cols: Shipping & Payment */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-xs space-y-5">
                  <div className="flex items-center gap-3 border-b border-[#0C458F]/10 pb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center">
                      <Truck className="w-4 h-4" />
                    </div>
                    <h2 className="font-sans text-lg font-extrabold text-[#0F223D]">
                      1. Shipping Information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.fullName}
                        onChange={(e) =>
                          setShippingDetails({ ...shippingDetails, fullName: e.target.value })
                        }
                        placeholder="Parent's Name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={shippingDetails.phone}
                        onChange={(e) =>
                          setShippingDetails({ ...shippingDetails, phone: e.target.value })
                        }
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={shippingDetails.email}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, email: e.target.value })
                      }
                      placeholder="order-updates@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.address}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, address: e.target.value })
                      }
                      placeholder="House/Flat No., Apartment, Street"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.city}
                        onChange={(e) =>
                          setShippingDetails({ ...shippingDetails, city: e.target.value })
                        }
                        placeholder="e.g. Bengaluru"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.state}
                        onChange={(e) =>
                          setShippingDetails({ ...shippingDetails, state: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0F223D] mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.pincode}
                        onChange={(e) =>
                          setShippingDetails({ ...shippingDetails, pincode: e.target.value })
                        }
                        placeholder="560050"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border border-[#0C458F]/20 text-sm text-[#0F223D] focus:bg-white focus:border-[#0C458F] focus:ring-2 focus:ring-[#0C458F]/20 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-xs space-y-5">
                  <div className="flex items-center gap-3 border-b border-[#0C458F]/10 pb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#E6F6F0] text-[#176440] flex items-center justify-center">
                      <Lock className="w-4 h-4" />
                    </div>
                    <h2 className="font-sans text-lg font-extrabold text-[#0F223D]">
                      2. Payment Method
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        id: 'upi' as const,
                        title: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                        sub: 'Fast, instant Indian UPI payment',
                      },
                      {
                        id: 'card' as const,
                        title: 'Credit / Debit Card / Netbanking',
                        sub: 'All major Indian and international cards',
                      },
                      {
                        id: 'cod' as const,
                        title: 'Cash on Delivery (COD)',
                        sub: 'Pay conveniently at your doorstep upon arrival',
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                          paymentMethod === opt.id
                            ? 'border-[#0C458F] bg-[#F2F8FD] ring-2 ring-[#0C458F]/15'
                            : 'border-[#0C458F]/15 hover:border-[#0C458F]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === opt.id}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="w-4 h-4 accent-[#0C458F]"
                        />
                        <div>
                          <span className="font-bold text-sm text-[#0F223D] block">
                            {opt.title}
                          </span>
                          <span className="text-xs text-[#4A5B72]">{opt.sub}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Sticky Order Review */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 bg-white rounded-[2rem] p-6 sm:p-8 border border-[#0C458F]/15 shadow-[0_22px_50px_-28px_rgba(12,69,143,0.22)] space-y-6 h-fit">
                <h3 className="font-sans text-lg font-extrabold text-[#0F223D] border-b border-[#0C458F]/10 pb-3">
                  Your Order ({totalItems})
                </h3>

                <div className="space-y-3 max-h-64 overflow-y-auto divide-y divide-[#0C458F]/10 text-xs">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="pt-3 first:pt-0 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-[#F2F8FD] flex-shrink-0">
                          <Image
                            src={item.product.primaryImage}
                            alt={item.product.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-[#0F223D] block truncate">
                            {item.product.name}
                          </span>
                          <span className="text-[#4A5B72]">
                            Qty: {item.quantity} × ₹{item.product.mrp}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-[#0C458F] flex-shrink-0">
                        ₹{item.product.mrp * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#0C458F]/15 space-y-2.5 text-xs">
                  {/* Compact Coupon Pill in Checkout */}
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#E6F6F0] border border-[#A3D1C2]/70">
                      <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#176440]">
                        <Tag className="w-3.5 h-3.5" />
                        <span>{appliedCoupon.code}</span>
                      </span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-[11px] font-bold text-[#176440] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5 pb-1">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Coupon (DASARA10)"
                          className="flex-1 px-3 py-2 rounded-full bg-[#F7FAFE] border border-[#0C458F]/15 text-[11px] font-mono uppercase text-[#0F223D] focus:outline-none focus:border-[#0C458F]"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyCoupon()}
                          className="px-3.5 py-2 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-[11px] font-bold transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyCoupon('DASARA10')}
                        className="text-[11px] font-semibold text-[#0C458F] hover:underline"
                      >
                        Tap to apply DASARA10 (10% OFF ₹399+)
                      </button>
                    </div>
                  )}
                  {couponMsg && (
                    <p
                      className={`text-[11px] font-semibold ${
                        couponMsg.ok ? 'text-[#176440]' : 'text-red-600'
                      }`}
                    >
                      {couponMsg.text}
                    </p>
                  )}

                  <div className="flex justify-between text-[#4A5B72]">
                    <span>Subtotal</span>
                    <span className="font-mono font-bold text-[#0F223D]">₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && appliedCoupon && (
                    <div className="flex justify-between text-[#176440] font-bold">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span className="font-mono">−₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4A5B72]">
                    <span>Delivery</span>
                    <span className="font-mono font-bold text-[#2E9E52]">
                      {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#0C458F]/15 flex justify-between items-baseline font-extrabold text-sm text-[#0F223D]">
                    <span>Total Payable</span>
                    <span className="font-mono text-2xl text-[#0C458F]">₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={items.length === 0}
                  className="btn-shimmer w-full py-4 px-6 bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-45"
                >
                  <Lock className="w-4 h-4" />
                  <span>Place Order · ₹{grandTotal}</span>
                </button>

                <div className="text-center text-[11px] text-[#4A5B72] flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                  <span>FSSAI Certified · Bengaluru Dispatch</span>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
