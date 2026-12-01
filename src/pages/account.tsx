import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { User, Package, MapPin, Heart, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AccountPage() {
  const recentOrders = [
    {
      id: 'NE-492019',
      date: '2026-11-20',
      items: 'Choco Millet Nutri Bar (x2), Ragi Bhel (x1)',
      total: 185,
      status: 'Delivered',
    },
    {
      id: 'NE-481022',
      date: '2026-10-14',
      items: 'Nutri Ragi Mix 75g (x3)',
      total: 165,
      status: 'Delivered',
    },
  ];

  return (
    <>
      <Head>
        <title>Customer Account | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-300 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block">
                Welcome back
              </span>
              <h1 className="font-serif text-3xl font-bold text-aubergine-950">
                Priya Sharma
              </h1>
              <p className="text-xs text-gray-500 font-mono mt-0.5">
                priya.sharma@example.com • Bengaluru, Karnataka
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/wishlist"
                className="px-4 py-2 bg-white border border-ivory-300 rounded-full text-xs font-bold text-aubergine-900 hover:bg-ivory-100 flex items-center gap-1.5"
              >
                <Heart className="w-3.5 h-3.5 text-elan-orange" />
                <span>My Wishlist</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 & 2: Recent Orders */}
            <div className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-champagne-600" />
                  <h2 className="font-serif text-lg font-bold text-aubergine-950">
                    Order History
                  </h2>
                </div>
                <span className="text-xs text-gray-400">2 Past Orders</span>
              </div>

              <div className="space-y-4">
                {recentOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 rounded-2xl bg-ivory-50 border border-ivory-200 flex flex-col sm:flex-row justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-aubergine-950">
                          {ord.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-aubergine-800 mt-1 font-medium">
                        {ord.items}
                      </p>
                      <span className="text-[11px] text-gray-500 font-mono">
                        Placed on {ord.date}
                      </span>
                    </div>

                    <div className="sm:text-right">
                      <span className="font-serif text-base font-bold text-aubergine-950 block">
                        ₹{ord.total}
                      </span>
                      <button
                        type="button"
                        className="text-xs font-semibold text-elan-blue hover:underline mt-1"
                      >
                        Download Invoice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Saved Address & Account Security */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-champagne-600" />
                  <h3 className="font-serif text-base font-bold text-aubergine-950">
                    Default Address
                  </h3>
                </div>
                <div className="text-xs text-aubergine-800 leading-relaxed bg-ivory-50 p-4 rounded-xl border border-ivory-200">
                  <p className="font-bold text-aubergine-950">Home</p>
                  <p>#42, Palm Meadows, 4th Cross</p>
                  <p>Indiranagar, Bengaluru - 560038</p>
                  <p className="font-mono text-gray-500 mt-1">+91 98450 XXXXX</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-sm space-y-2">
                <h3 className="font-serif text-sm font-bold text-aubergine-950">
                  Need Help?
                </h3>
                <p className="text-xs text-aubergine-800/80 leading-relaxed">
                  Call our customer care team at{' '}
                  <span className="font-mono font-semibold">+91-96069 66558</span> or email{' '}
                  <span className="font-mono font-semibold">care@nutrielan.com</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
