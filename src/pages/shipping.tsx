import React from 'react';
import Head from 'next/head';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Truck, RotateCcw, ShieldCheck, Clock } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <>
      <Head>
        <title>Shipping & Returns Policy | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block mb-2">
              Customer Care
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Shipping & Delivery Policy
            </h1>
            <p className="text-xs text-gray-500 mt-2">
              Last updated: November 2026 • Nutri Elan Foods Pvt Ltd
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-sm space-y-8 text-sm text-aubergine-800 leading-relaxed">
            <div>
              <h2 className="font-serif text-lg font-bold text-aubergine-950 mb-2">
                1. Order Processing & Dispatch
              </h2>
              <p>
                All orders are dispatched from our Bengaluru warehouse within 24 to 48 business hours of receipt. We operate dispatch Monday through Saturday, excluding national and state holidays.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-aubergine-950 mb-2">
                2. Shipping Timelines & Charges
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Bengaluru Metro:</strong> 1-2 business days.
                </li>
                <li>
                  <strong>South India Tier 1 & 2 Cities:</strong> 2-3 business days.
                </li>
                <li>
                  <strong>Rest of India:</strong> 3-6 business days via trusted express courier partners (Delhivery, BlueDart, Xpressbees).
                </li>
                <li>
                  <strong>Standard Delivery Fee:</strong> Flat ₹50 for orders below ₹499. Orders of ₹499 and above qualify for <strong>FREE Delivery</strong> across India.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-aubergine-950 mb-2">
                3. Perishable & Food Safety Returns
              </h2>
              <p>
                As our products are edible food products with strict freshness guarantees, we do not accept returns once opened. However, if your order arrives damaged, defective, or with an unsealed packaging box, please notify our customer care within 48 hours of receipt at <span className="font-mono font-semibold">care@nutrielan.com</span> or <span className="font-mono font-semibold">+91-96069 66558</span> with photographic proof. We will arrange a free immediate replacement or full refund.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
