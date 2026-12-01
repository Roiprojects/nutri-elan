import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { PRODUCTS } from '../../data/products';
import { ArrowLeft, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function AdminInventoryPage() {
  const [inventory, setInventory] = useState(
    PRODUCTS.map((p, idx) => ({
      id: p.id,
      name: p.name,
      netQty: p.netQty,
      mrp: p.mrp,
      stockUnits: 450 + idx * 80,
      batchNo: `B-${20261100 + idx + 1}`,
      mfgLic: p.fssaiNumber,
      mktLic: p.marketingFssai,
    }))
  );

  const handleUpdateStock = (id: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stockUnits: Math.max(0, item.stockUnits + delta) }
          : item
      )
    );
  };

  return (
    <>
      <Head>
        <title>Inventory & Stock Management | Nutri Elan</title>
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
                Warehouse Stock & Batch Tracking
              </h1>
            </div>

            <span className="text-xs font-mono text-champagne-600 font-bold bg-white px-3 py-1.5 rounded-full border border-ivory-300">
              SEMIS FOODS Facility • Bengaluru
            </span>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ivory-100 text-aubergine-950 font-bold border-b border-ivory-200">
                <tr>
                  <th className="p-3">SKU Name</th>
                  <th className="p-3">Pack Qty</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Batch Number</th>
                  <th className="p-3">FSSAI MFG Lic</th>
                  <th className="p-3">Current Stock</th>
                  <th className="p-3 text-right">Quick Adjust</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-100 text-aubergine-900">
                {inventory.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 font-semibold text-aubergine-950">{item.name}</td>
                    <td className="p-3 font-mono">{item.netQty}</td>
                    <td className="p-3 font-mono font-bold">₹{item.mrp}</td>
                    <td className="p-3 font-mono text-[11px]">{item.batchNo}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-500">{item.mfgLic}</td>
                    <td className="p-3">
                      <span className="font-mono font-bold text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        {item.stockUnits} units
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleUpdateStock(item.id, -50)}
                          className="px-2 py-1 bg-ivory-100 rounded text-aubergine-900 hover:bg-ivory-200 font-mono font-bold"
                          title="Reduce 50"
                        >
                          -50
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateStock(item.id, 50)}
                          className="px-2 py-1 bg-aubergine-950 text-white rounded hover:bg-champagne-500 hover:text-aubergine-950 font-mono font-bold"
                          title="Add 50"
                        >
                          +50
                        </button>
                      </div>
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
