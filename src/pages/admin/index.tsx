import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { PRODUCTS } from '../../data/products';
import { Package, ShoppingCart, DollarSign, AlertCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Active Catalogue Products', value: '4 Products', icon: Package, change: '100% In Stock' },
    { label: 'Total Orders (30 Days)', value: '148 Orders', icon: ShoppingCart, change: '+12% from last month' },
    { label: 'Net Revenue (INR)', value: '₹34,850', icon: DollarSign, change: 'Average Order ₹235' },
    { label: 'FSSAI Status', value: 'Active & Verified', icon: ShieldCheck, change: 'Lic 11225334001585' },
  ];

  return (
    <>
      <Head>
        <title>Store Admin Dashboard | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-28 pb-20 bg-ivory-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-300 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-champagne-600 block">
                Internal Management
              </span>
              <h1 className="font-serif text-3xl font-bold text-aubergine-950">
                Nutri Elan Operations Portal
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Monitoring catalog, inventory, and fulfillment across India.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/admin/orders"
                className="px-4 py-2 bg-aubergine-950 text-ivory-50 rounded-full text-xs font-bold hover:bg-champagne-500 hover:text-aubergine-950 transition-colors shadow-sm"
              >
                Manage Orders
              </Link>
              <Link
                href="/admin/inventory"
                className="px-4 py-2 bg-white border border-ivory-300 rounded-full text-xs font-bold text-aubergine-900 hover:bg-ivory-100 transition-colors"
              >
                Inventory & Stock
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">{s.label}</span>
                    <div className="w-8 h-8 rounded-full bg-champagne-100 text-champagne-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="font-serif text-2xl font-bold text-aubergine-950 font-mono">
                    {s.value}
                  </div>
                  <span className="text-[11px] text-elan-green font-semibold block">
                    {s.change}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Product Status Overview */}
          <div className="bg-white rounded-3xl p-8 border border-ivory-300 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-aubergine-950">
                Catalogue Status & Live Pricing
              </h2>
              <span className="text-xs font-mono text-champagne-600 font-bold">
                Catalogue Size: Exactly 4 Products
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-ivory-100 text-aubergine-950 font-bold border-b border-ivory-200">
                  <tr>
                    <th className="p-3">Product Name</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Net Qty</th>
                    <th className="p-3">MRP (INR)</th>
                    <th className="p-3">FSSAI License</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-100 text-aubergine-900">
                  {PRODUCTS.map((p) => (
                    <tr key={p.id}>
                      <td className="p-3 font-semibold text-aubergine-950">
                        {p.name}
                      </td>
                      <td className="p-3">{p.category}</td>
                      <td className="p-3 font-mono">{p.netQty}</td>
                      <td className="p-3 font-mono font-bold">₹{p.mrp}</td>
                      <td className="p-3 font-mono text-[11px] text-gray-500">
                        {p.fssaiNumber}
                      </td>
                      <td className="p-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Active & In Stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
