import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StoreOrder, StoreReview, ContactInquiry, ManagedProduct } from '../../types/admin';
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Star,
  AlertTriangle,
  ArrowRight,
  Truck,
  MessageSquare,
  Plus,
  RefreshCw,
} from 'lucide-react';

interface OverviewPayload {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    avgOrderValue: number;
    pendingDispatch: number;
    totalProducts: number;
    totalStockUnits: number;
    lowStockCount: number;
    avgRating: number;
    totalReviews: number;
    pendingReviews: number;
    unreadInquiries: number;
    totalInquiries: number;
    activeCoupons: number;
  };
  statusCounts: Record<string, number>;
  dailyTrend: Array<{ label: string; dateKey: string; revenue: number; orders: number }>;
  topProducts: Array<{ productId: string; name: string; units: number; revenue: number }>;
  lowStockProducts: ManagedProduct[];
  recentOrders: StoreOrder[];
  recentReviews: StoreReview[];
  recentInquiries: ContactInquiry[];
  shiprocketConfigured: boolean;
}

const STATUS_BADGE: Record<string, string> = {
  confirmed: 'bg-[#EBF5FE] text-[#1565C0]',
  preparing: 'bg-[#FEF4DF] text-[#9A6310]',
  packed: 'bg-[#F3E8FF] text-[#6B21A8]',
  shipped: 'bg-[#E0F2FE] text-[#0369A1]',
  delivered: 'bg-[#ECF9F2] text-[#1E6B47]',
  cancelled: 'bg-[#FFF1F2] text-[#B42318]',
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [restockingId, setRestockingId] = useState<string | null>(null);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview');
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleQuickRestock = async (productId: string) => {
    setRestockingId(productId);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stockDelta: 50 }),
      });
      if (res.ok) {
        await fetchOverview();
        window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
      }
    } finally {
      setRestockingId(null);
    }
  };

  const maxDayRev = Math.max(1, ...(data?.dailyTrend.map((d) => d.revenue) || [1]));

  return (
    <AdminLayout
      title="Operations Overview"
      subtitle="Real-time orders, Shiprocket fulfillment, stock health, and customer feedback"
      actions={
        <>
          <button
            type="button"
            onClick={fetchOverview}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0] transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <Link
            href="/admin/inventory?new=1"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product / Mix</span>
          </Link>
        </>
      }
    >
      {!data ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-32 rounded-3xl bg-white border border-[#DCEEFB] animate-pulse"
            />
          ))}
        </div>
      ) : (
        <>
          {/* 4 Live KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#557494]">Net Revenue</span>
                <span className="w-9 h-9 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
                  <IndianRupee className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{data.kpis.totalRevenue.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#1E6B47] font-semibold">
                Avg order ₹{data.kpis.avgOrderValue} · {data.kpis.activeCoupons} active coupons
              </p>
            </div>

            <Link
              href="/admin/orders"
              className="bg-white rounded-3xl p-6 border border-[#DCEEFB] hover:border-[#9CCBF7] shadow-2xs space-y-2.5 transition-colors block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#557494]">Orders &amp; Dispatch</span>
                <span className="w-9 h-9 rounded-xl bg-[#FEF4DF] text-[#9A6310] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.totalOrders}
              </div>
              <p className="text-[11px] text-[#1565C0] font-semibold">
                {data.kpis.pendingDispatch} awaiting Shiprocket dispatch
              </p>
            </Link>

            <Link
              href="/admin/inventory"
              className="bg-white rounded-3xl p-6 border border-[#DCEEFB] hover:border-[#9CCBF7] shadow-2xs space-y-2.5 transition-colors block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#557494]">Catalog &amp; Stock</span>
                <span className="w-9 h-9 rounded-xl bg-[#ECF9F2] text-[#1E6B47] flex items-center justify-center">
                  <Package className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.totalProducts} SKUs
              </div>
              <p
                className={`text-[11px] font-semibold ${
                  data.kpis.lowStockCount > 0 ? 'text-[#C2410C]' : 'text-[#1E6B47]'
                }`}
              >
                {data.kpis.totalStockUnits} packs ready · {data.kpis.lowStockCount} low-stock
              </p>
            </Link>

            <Link
              href="/admin/reviews"
              className="bg-white rounded-3xl p-6 border border-[#DCEEFB] hover:border-[#9CCBF7] shadow-2xs space-y-2.5 transition-colors block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#557494]">Reviews &amp; Inbox</span>
                <span className="w-9 h-9 rounded-xl bg-[#FEF4DF] text-[#E59A2E] flex items-center justify-center">
                  <Star className="w-4 h-4 fill-current" />
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.avgRating} / 5.0
              </div>
              <p className="text-[11px] text-[#557494] font-semibold">
                {data.kpis.totalReviews} reviews ·{' '}
                <span className="text-[#1565C0]">{data.kpis.unreadInquiries} new inquiries</span>
              </p>
            </Link>
          </div>

          {/* Fulfillment Pipeline Strip */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#DCEEFB] shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1565C0]" />
                <h2 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                  Fulfillment Pipeline (3–4 Days Dispatch SLA)
                </h2>
              </div>
              <Link
                href="/admin/orders"
                className="text-xs font-bold text-[#1565C0] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Dispatch Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {(
                [
                  ['confirmed', 'Confirmed'],
                  ['preparing', 'Preparing'],
                  ['packed', 'Packed'],
                  ['shipped', 'Shipped'],
                  ['delivered', 'Delivered'],
                  ['cancelled', 'Cancelled'],
                ] as const
              ).map(([key, label]) => (
                <Link
                  key={key}
                  href={`/admin/orders?status=${key}`}
                  className="rounded-2xl bg-[#F7FBFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] p-3.5 transition-colors"
                >
                  <span className="block text-[11px] font-semibold text-[#557494]">{label}</span>
                  <span className="font-mono text-xl font-extrabold text-[#0E2A47] mt-1 block">
                    {data.statusCounts[key] || 0}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* 7-Day Revenue Chart + Top Selling SKUs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    7-Day Revenue Trend
                  </h2>
                  <p className="text-xs text-[#557494]">Daily confirmed storefront sales (INR)</p>
                </div>
              </div>

              <div className="h-44 flex items-end justify-between gap-2 sm:gap-3 pt-4">
                {data.dailyTrend.map((day) => {
                  const pct = Math.max(8, Math.round((day.revenue / maxDayRev) * 100));
                  return (
                    <div
                      key={day.dateKey}
                      className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <span className="font-mono text-[10px] font-bold text-[#1565C0]">
                        {day.revenue > 0 ? `₹${day.revenue}` : '—'}
                      </span>
                      <div className="w-full max-w-[44px] flex-1 flex items-end">
                        <div
                          className={`w-full rounded-t-xl transition-all ${
                            day.revenue > 0
                              ? 'bg-gradient-to-t from-[#1565C0] to-[#4AA3F7]'
                              : 'bg-[#EBF5FE]'
                          }`}
                          style={{ height: `${day.revenue > 0 ? pct : 10}%` }}
                          title={`${day.dateKey}: ₹${day.revenue} (${day.orders} orders)`}
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#557494]">{day.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                  Top Selling Packs
                </h2>
                <Link
                  href="/admin/inventory"
                  className="text-xs font-bold text-[#1565C0] hover:underline"
                >
                  Inventory →
                </Link>
              </div>

              <div className="space-y-3">
                {data.topProducts.length === 0 ? (
                  <p className="text-xs text-[#557494]">No sales recorded yet.</p>
                ) : (
                  data.topProducts.slice(0, 5).map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F7FBFF] border border-[#E6F2FC]"
                    >
                      <div className="min-w-0">
                        <span className="block text-xs font-extrabold text-[#0E2A47] truncate">
                          {item.name}
                        </span>
                        <span className="block text-[11px] text-[#557494]">
                          {item.units} packs ordered
                        </span>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-[#1565C0] flex-shrink-0">
                        ₹{item.revenue.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {data.lowStockProducts.length > 0 && (
                <div className="pt-2 border-t border-[#EFF6FC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C2410C]">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Low-Stock Alerts ({data.lowStockProducts.length})</span>
                    </span>
                    <Link
                      href="/admin/inventory"
                      className="text-[11px] font-bold text-[#1565C0] hover:underline"
                    >
                      Restock Desk →
                    </Link>
                  </div>
                  {data.lowStockProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl bg-[#FFF7ED] border border-[#FED7AA]"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[#0E2A47] block truncate">{p.name}</span>
                        <span className="font-mono text-[11px] font-extrabold text-[#C2410C]">
                          {p.stockUnits} left (Min {p.lowStockThreshold})
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={restockingId === p.id}
                        onClick={() => handleQuickRestock(p.id)}
                        className="px-2.5 py-1 rounded-lg bg-[#2E9E52] hover:bg-[#1E7E3D] disabled:opacity-60 text-white text-[11px] font-extrabold flex-shrink-0"
                      >
                        {restockingId === p.id ? '...' : '+50'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-[#EFF6FC] grid grid-cols-2 gap-2">
                <Link
                  href="/admin/customers"
                  className="px-3 py-2.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] text-center text-xs font-bold text-[#1565C0] transition-colors"
                >
                  Customers CRM →
                </Link>
                <Link
                  href="/admin/reports"
                  className="px-3 py-2.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] text-center text-xs font-bold text-[#1565C0] transition-colors"
                >
                  Monthly GST Report →
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Orders + Recent Reviews & Inquiries */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">Recent Orders</h2>
                <Link
                  href="/admin/orders"
                  className="text-xs font-bold text-[#1565C0] hover:underline"
                >
                  View all →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EBF4FC] text-[#557494]">
                      <th className="py-2.5 pr-3 font-bold">Order</th>
                      <th className="py-2.5 pr-3 font-bold">Customer</th>
                      <th className="py-2.5 pr-3 font-bold">PIN / City</th>
                      <th className="py-2.5 pr-3 font-bold">Total</th>
                      <th className="py-2.5 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2F8FE]">
                    {data.recentOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-[#F7FBFF]">
                        <td className="py-3 pr-3 font-mono font-extrabold text-[#1565C0]">
                          {ord.id}
                        </td>
                        <td className="py-3 pr-3 font-bold text-[#0E2A47]">{ord.customerName}</td>
                        <td className="py-3 pr-3 text-[#557494]">
                          {ord.city} · <span className="font-mono">{ord.pincode}</span>
                        </td>
                        <td className="py-3 pr-3 font-mono font-bold text-[#0E2A47]">
                          ₹{ord.grandTotal}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                              STATUS_BADGE[ord.status] || 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Latest Customer Inquiries */}
              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#1565C0]" />
                    <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                      Latest Inquiries
                    </h2>
                  </div>
                  <Link
                    href="/admin/inquiries"
                    className="text-xs font-bold text-[#1565C0] hover:underline"
                  >
                    Inbox →
                  </Link>
                </div>
                <div className="space-y-2.5">
                  {data.recentInquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.id}
                      className="p-3 rounded-2xl bg-[#F7FBFF] border border-[#E6F2FC] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#0E2A47]">{inq.name}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF5FE] text-[#1565C0]">
                          {inq.subject}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#557494] line-clamp-2">{inq.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Latest Honest Reviews */}
              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Recent Customer Reviews
                  </h2>
                  <Link
                    href="/admin/reviews"
                    className="text-xs font-bold text-[#1565C0] hover:underline"
                  >
                    Moderate →
                  </Link>
                </div>
                <div className="space-y-2.5">
                  {data.recentReviews.slice(0, 2).map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3 rounded-2xl bg-[#FFFDF7] border border-[#EFE2C6] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#0E2A47]">
                          {rev.reviewerName}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#B47010]">
                          {'★'.repeat(rev.rating)} ({rev.rating}/5)
                        </span>
                      </div>
                      <p className="text-[11px] text-[#4A647E] line-clamp-2">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
