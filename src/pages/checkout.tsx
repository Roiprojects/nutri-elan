import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useCart } from '../context/CartContext';
import { ShieldCheck, CheckCircle2, Lock, ArrowRight, Truck } from 'lucide-react';

export default function CheckoutPage() {
  const { items, subtotal, totalItems, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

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

  const shippingCost = subtotal >= 499 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `NE-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <>
        <Head>
          <title>Order Confirmed | Nutri Elan</title>
        </Head>
        <Header theme="light" />
        <main className="pt-36 pb-24 bg-transparent min-h-screen">
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-ivory-300 shadow-sm mt-8">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-aubergine-950">
              Order Received!
            </h1>
            <p className="text-sm text-aubergine-800">
              Thank you, <span className="font-semibold">{shippingDetails.fullName}</span>. Your order has been registered in the system.
            </p>
            <div className="p-4 bg-ivory-100 rounded-2xl border border-ivory-300 font-mono text-xs text-aubergine-900 space-y-1">
              <p className="font-bold">Order ID: {orderId}</p>
              <p>Amount: ₹{grandTotal}</p>
              <p>Payment Mode: {paymentMethod.toUpperCase()}</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 text-left space-y-1">
              <span className="font-bold block">Integration Status Note:</span>
              <p>
                This order is recorded in the current active session. To connect live Razorpay or Cashfree payment webhooks, configure credentials in the store environment variables.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 bg-aubergine-950 text-ivory-50 text-xs font-bold rounded-full hover:bg-champagne-500 hover:text-aubergine-950 transition-colors"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Checkout | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-xl mx-auto">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Secure Checkout
            </h1>
            <p className="text-xs text-aubergine-800/80 mt-1">
              Direct dispatch from Bengaluru, Karnataka.
            </p>
          </div>

          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left 2 Cols: Shipping & Payment Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Address */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-ivory-200 pb-3">
                  <Truck className="w-5 h-5 text-champagne-600" />
                  <h2 className="font-serif text-lg font-bold text-aubergine-950">
                    1. Shipping Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.state}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, state: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-aubergine-950 mb-1">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-ivory-300 text-xs focus:ring-2 focus:ring-champagne-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Selection */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm space-y-4">
                <div className="flex items-center gap-2 border-b border-ivory-200 pb-3">
                  <Lock className="w-5 h-5 text-champagne-600" />
                  <h2 className="font-serif text-lg font-bold text-aubergine-950">
                    2. Payment Method
                  </h2>
                </div>

                <div className="space-y-3">
                  <label className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-aubergine-950 bg-ivory-50 ring-1 ring-aubergine-950' : 'border-ivory-300'}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="w-4 h-4 text-aubergine-950"
                    />
                    <div>
                      <span className="font-bold text-xs text-aubergine-950 block">UPI (GPay, PhonePe, Paytm, BHIM)</span>
                      <span className="text-[11px] text-gray-500">Fast, instant Indian UPI payment</span>
                    </div>
                  </label>

                  <label className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-aubergine-950 bg-ivory-50 ring-1 ring-aubergine-950' : 'border-ivory-300'}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="w-4 h-4 text-aubergine-950"
                    />
                    <div>
                      <span className="font-bold text-xs text-aubergine-950 block">Credit / Debit Card / Netbanking</span>
                      <span className="text-[11px] text-gray-500">All major Indian and international cards</span>
                    </div>
                  </label>

                  <label className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-aubergine-950 bg-ivory-50 ring-1 ring-aubergine-950' : 'border-ivory-300'}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="w-4 h-4 text-aubergine-950"
                    />
                    <div>
                      <span className="font-bold text-xs text-aubergine-950 block">Cash on Delivery (COD)</span>
                      <span className="text-[11px] text-gray-500">Pay at your doorstep upon arrival</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Order Summary Review */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm space-y-6 h-fit">
              <h3 className="font-serif text-lg font-bold text-aubergine-950 border-b border-ivory-200 pb-3">
                Items ({totalItems})
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-ivory-100 text-xs">
                {items.map((item) => (
                  <div key={item.product.id} className="pt-2 first:pt-0 flex justify-between">
                    <div>
                      <span className="font-semibold text-aubergine-950 block">{item.product.name}</span>
                      <span className="text-gray-500">Qty: {item.quantity} × ₹{item.product.mrp}</span>
                    </div>
                    <span className="font-mono font-bold text-aubergine-950">
                      ₹{item.product.mrp * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-ivory-200 space-y-2 text-xs">
                <div className="flex justify-between text-aubergine-800">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-aubergine-800">
                  <span>Delivery</span>
                  <span className="font-mono font-semibold">
                    {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-ivory-200 flex justify-between items-baseline font-bold text-sm text-aubergine-950">
                  <span>Total Payable</span>
                  <span className="font-mono text-xl">₹{grandTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={items.length === 0}
                className="w-full py-3.5 px-6 bg-aubergine-950 text-ivory-50 text-xs font-bold rounded-full shadow-lg hover:bg-champagne-500 hover:text-aubergine-950 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>Place Order • ₹{grandTotal}</span>
              </button>

              <div className="text-center text-[10px] text-gray-400">
                FSSAI Lic Verified • Direct Manufacturer Dispatch
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
