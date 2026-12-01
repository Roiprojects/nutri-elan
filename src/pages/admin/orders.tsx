import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ArrowLeft, Package, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

export default function AdminOrdersPage() {
  const mockOrders = [
    {
      id: 'NE-492019',
      customer: 'Priya Sharma',
      city: 'Bengaluru, KA',
      items: 'Choco Millet Nutri Bar (x2), Ragi Bhel (x1)',
      amount: 185,
      mode: 'UPI',
      date: '2026-11-20 14:32',
      status: 'Shipped',
    },
    {
      id: 'NE-481022',
      customer: 'Anand Kulkarni',
      city: 'Mysuru, KA',
      items: 'Nutri Ragi Mix 75g (x3)',
      amount: 165,
      mode: 'Cards',
      date: '2026-11-19 11:15',
      status: 'Delivered',
    },
    {
      id: 'NE-473911',
      customer: 'Deepa Hegde',
      city: 'Mangaluru, KA',
      items: 'Millet Nutri Bar (x4), Choco Millet (x2)',
      amount: 350,
      mode: 'UPI',
      date: '2026-11-18 16:40',
      status: 'Delivered',
    },
    {
      id: 'NE-468201',
      customer: 'Rajesh Nair',
      city: 'Kochi, KL',
      items: 'Ragi Bhel (x5)',
      amount: 275,
      mode: 'COD',
      date: '2026-11-18 09:20',
      status: 'Delivered',
    },
  ];

  return (
    <>
      <Head>
        <title>Order Management | Nutri Elan Operations</title>
      </Head>

      <Header theme="light" />

      <main className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between border-b border-ivory-300 pb-4">
            <div>
              <Link
                href="/admin"
                className="text-xs text-gray-500 hover:text-aubergine-950 flex items-center gap-1 mb-1 font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
              </Link>
              <h1 className="font-serif text-3xl font-bold text-aubergine-950">
                Customer Orders
              </h1>
            </div>

            <span className="text-xs font-mono text-champagne-600 font-bold bg-white px-3 py-1.5 rounded-full border border-ivory-300">
              {mockOrders.length} Recent Logged Dispatches
            </span>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ivory-100 text-aubergine-950 font-bold border-b border-ivory-200">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Items Summary</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-100 text-aubergine-900">
                {mockOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="p-3 font-mono font-bold text-aubergine-950">{ord.id}</td>
                    <td className="p-3 font-semibold">{ord.customer}</td>
                    <td className="p-3">{ord.city}</td>
                    <td className="p-3 max-w-xs">{ord.items}</td>
                    <td className="p-3 font-mono font-bold">₹{ord.amount}</td>
                    <td className="p-3 font-mono text-[11px]">{ord.mode}</td>
                    <td className="p-3 text-gray-500 font-mono text-[11px]">{ord.date}</td>
                    <td className="p-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
