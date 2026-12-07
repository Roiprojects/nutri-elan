import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
  BarChart3,
  Users,
  Sparkles,
  TrendingUp,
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
}

const STATUS_BADGE: Record<string, { pill: string; dot: string }> = {
  confirmed: { pill: 'bg-[#EBF5FE] text-[#1565C0] border-[#CBE4FC]', dot: 'bg-[#1565C0]' },
  preparing: { pill: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]', dot: 'bg-[#D97706]' },
  packed: { pill: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]', dot: 'bg-[#7C3AED]' },
  shipped: { pill: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]', dot: 'bg-[#0284C7]' },
  delivered: { pill: 'bg-[#ECF9F2] text-[#1E6B47] border-[#BBE5CE]', dot: 'bg-[#2E9E52]' },
  cancelled: { pill: 'bg-[#FFF1F2] text-[#B42318] border-[#FECACA]', dot: 'bg-[#DC2626]' },
};

function getGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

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

  const maxDayRev = Math.max(100, ...(data?.dailyTrend.map((d) => d.revenue) || [100]));
  const maxTopProdRev = Math.max(1, ...(data?.topProducts.map((p) => p.revenue) || [1]));
  const totalOrdersSafe = Math.max(1, data?.kpis.totalOrders || 1);
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <AdminLayout
      title="Operations Overview"
      subtitle="Real-time orders, Shiprocket fulfillment, stock health, and customer feedback"
      actions={
        <>
          <button
            type="button"
            onClick={fetchOverview}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0] shadow-sm transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <Link
            href="/admin/inventory?new=1"
            className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#0E3F8A] to-[#1D74D6] hover:from-[#0A2E66] hover:to-[#1565C0] text-white text-xs font-extrabold shadow-[0_10px_22px_-8px_rgba(21,101,192,0.55)] transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product / Mix</span>
          </Link>
        </>
      }
    >
      {!data ? (
        <div className="space-y-6">
          <div className="h-40 rounded-[2rem] bg-white border border-[#DCEEFB] animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-36 rounded-3xl bg-white border border-[#DCEEFB] animate-pulse"
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Executive Founder Welcome Hero Banner */}
          <div className="relative rounded-[2rem] bg-gradient-to-br from-[#092145] via-[#114285] to-[#1C71D4] text-white p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(10,37,77,0.55)] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-12 w-72 h-72 rounded-full blur-3xl opacity-35 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #82C1FA 0%, transparent 70%)' }}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#FEF4DF]">
                  <Sparkles className="w-3 h-3" />
                  <span>{todayLabel} · Bengaluru Kitchen</span>
                </div>
                <h2 className="editorial-display text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                  {getGreeting()},{' '}
                  <span className="italic font-normal text-[#FEF4DF]">Nutri Elan Founders.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#D6EBFE] leading-relaxed">
                  You have{' '}
                  <strong className="text-white">{data.kpis.pendingDispatch} orders</strong> queued
                  for Shiprocket dispatch,{' '}
                  <strong className="text-white">
                    {data.kpis.totalStockUnits} fresh packs
                  </strong>{' '}
                  ready across {data.kpis.totalProducts} SKUs
                  {data.kpis.lowStockCount > 0 ? (
                    <>
                      , and{' '}
                      <strong className="text-[#FDE68A]">
                        {data.kpis.lowStockCount} low-stock alert
                      </strong>{' '}
                      requiring attention.
                    </>
                  ) : (
                    '. All inventory levels look healthy!'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                <Link
                  href="/admin/orders"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#FEF4DF] text-[#0E2A47] text-xs font-extrabold shadow-md transition-colors"
                >
                  <Truck className="w-3.5 h-3.5 text-[#1565C0]" />
                  <span>Dispatch Desk</span>
                </Link>
                <Link
                  href="/admin/reports"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold backdrop-blur-sm transition-colors"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#FEF4DF]" />
                  <span>GST Reports</span>
                </Link>
                <Link
                  href="/admin/customers"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold backdrop-blur-sm transition-colors"
                >
                  <Users className="w-3.5 h-3.5 text-[#FEF4DF]" />
                  <span>Customers</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Elevated Accent-Trimmed KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link
              href="/admin/reports"
              className="group relative bg-white rounded-3xl p-6 border border-[#D9E8F7] hover:border-[#7CB8F5] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(21,101,192,0.25)] hover:-translate-y-0.5 transition-all overflow-hidden block"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Net Revenue
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <IndianRupee className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{data.kpis.totalRevenue.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#1E6B47] font-bold mt-2 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>
                  Avg ₹{data.kpis.avgOrderValue} · {data.kpis.activeCoupons} active coupons
                </span>
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="group relative bg-white rounded-3xl p-6 border border-[#D9E8F7] hover:border-[#F59E0B] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(217,119,6,0.2)] hover:-translate-y-0.5 transition-all overflow-hidden block"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] to-[#FBBF24]" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Orders &amp; Dispatch
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] text-[#B45309] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.totalOrders}
              </div>
              <p className="text-[11px] text-[#B45309] font-bold mt-2">
                {data.kpis.pendingDispatch} awaiting Shiprocket dispatch
              </p>
            </Link>

            <Link
              href="/admin/inventory"
              className="group relative bg-white rounded-3xl p-6 border border-[#D9E8F7] hover:border-[#2E9E52] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(46,158,82,0.2)] hover:-translate-y-0.5 transition-all overflow-hidden block"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Catalog &amp; Stock
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ECF9F2] to-[#D1F2E0] text-[#1E6B47] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Package className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.totalProducts} SKUs
              </div>
              <p
                className={`text-[11px] font-bold mt-2 ${
                  data.kpis.lowStockCount > 0 ? 'text-[#C2410C]' : 'text-[#1E6B47]'
                }`}
              >
                {data.kpis.totalStockUnits} packs ready · {data.kpis.lowStockCount} low-stock
              </p>
            </Link>

            <Link
              href="/admin/reviews"
              className="group relative bg-white rounded-3xl p-6 border border-[#D9E8F7] hover:border-[#8B5CF6] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(124,58,237,0.2)] hover:-translate-y-0.5 transition-all overflow-hidden block"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Reviews &amp; Inbox
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] text-[#6D28D9] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Star className="w-4 h-4 fill-current" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                {data.kpis.avgRating} / 5.0
              </div>
              <p className="text-[11px] text-[#557494] font-bold mt-2">
                {data.kpis.totalReviews} reviews ·{' '}
                <span className="text-[#1565C0]">{data.kpis.unreadInquiries} new inquiries</span>
              </p>
            </Link>
          </div>

          {/* Fulfillment Pipeline Strip with Visual Share Bars */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
                  <Truck className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                    Fulfillment Pipeline
                  </h2>
                  <p className="text-[11px] text-[#557494]">
                    3–4 Days Dispatch SLA · Click any stage to filter orders
                  </p>
                </div>
              </div>
              <Link
                href="/admin/orders"
                className="text-xs font-bold text-[#1565C0] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Dispatch Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {(
                [
                  ['confirmed', 'Confirmed', 'bg-[#1565C0]'],
                  ['preparing', 'Preparing', 'bg-[#D97706]'],
                  ['packed', 'Packed', 'bg-[#7C3AED]'],
                  ['shipped', 'Shipped', 'bg-[#0284C7]'],
                  ['delivered', 'Delivered', 'bg-[#2E9E52]'],
                  ['cancelled', 'Cancelled', 'bg-[#DC2626]'],
                ] as const
              ).map(([key, label, barColor]) => {
                const count = data.statusCounts[key] || 0;
                const pct = Math.round((count / totalOrdersSafe) * 100);
                return (
                  <Link
                    key={key}
                    href={`/admin/orders?status=${key}`}
                    className="group rounded-2xl bg-[#F7FAFE] hover:bg-[#EBF5FE] border border-[#DCEEFB] hover:border-[#9CCBF7] p-3.5 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#4A647E] group-hover:text-[#0E2A47]">
                        {label}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${barColor}`} />
                    </div>
                    <span className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47] block">
                      {count}
                    </span>
                    <div className="h-1.5 w-full rounded-full bg-[#E3EFFB] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor}`}
                        style={{ width: `${Math.max(count > 0 ? 12 : 0, pct)}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 7-Day Revenue Chart + Top Selling SKUs & Low-Stock */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] flex flex-col justify-between space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    7-Day Revenue Trend
                  </h2>
                  <p className="text-xs text-[#557494]">
                    Daily confirmed storefront revenue (INR)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#EBF5FE] text-[#1565C0] font-mono text-[11px] font-bold">
                  Peak ₹{maxDayRev.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="relative pt-6 pb-1">
                {/* Horizontal Reference Gridlines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between pointer-events-none"
                >
                  {[0, 1, 2].map((line) => (
                    <div key={line} className="w-full border-t border-dashed border-[#E3EFFB]" />
                  ))}
                </div>

                <div className="relative z-10 h-52 flex items-end justify-between gap-2 sm:gap-3.5">
                  {data.dailyTrend.map((day, idx) => {
                    const pct = Math.max(10, Math.round((day.revenue / maxDayRev) * 100));
                    return (
                      <div
                        key={day.dateKey}
                        className="group flex-1 flex flex-col items-center gap-2 h-full justify-end"
                      >
                        <span
                          className={`font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded-md transition-colors ${
                            day.revenue > 0
                              ? 'text-[#1565C0] bg-[#EBF5FE] group-hover:bg-[#1565C0] group-hover:text-white'
                              : 'text-[#9CB0C4]'
                          }`}
                        >
                          {day.revenue > 0 ? `₹${day.revenue}` : '—'}
                        </span>
                        <div className="w-full max-w-[46px] flex-1 flex items-end">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${day.revenue > 0 ? pct : 8}%` }}
                            transition={{ duration: 0.55, delay: idx * 0.05, ease: 'easeOut' }}
                            className={`w-full rounded-t-2xl transition-all ${
                              day.revenue > 0
                                ? 'bg-gradient-to-t from-[#0E3F8A] via-[#1565C0] to-[#4AA3F7] shadow-[0_10px_20px_-8px_rgba(21,101,192,0.5)] group-hover:brightness-110'
                                : 'bg-[#EAF3FC]'
                            }`}
                            title={`${day.dateKey}: ₹${day.revenue} (${day.orders} orders)`}
                          />
                        </div>
                        <div className="text-center leading-tight">
                          <span className="block text-[11px] font-bold text-[#4A647E]">
                            {day.label}
                          </span>
                          <span className="block font-mono text-[9px] text-[#8CA3BA]">
                            {day.orders > 0 ? `${day.orders} ord` : ''}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] space-y-4">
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
                  data.topProducts.slice(0, 4).map((item, idx) => {
                    const share = Math.max(12, Math.round((item.revenue / maxTopProdRev) * 100));
                    return (
                      <div
                        key={item.productId}
                        className="p-3.5 rounded-2xl bg-[#F7FAFE] border border-[#E2EFFC] space-y-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-lg bg-[#EBF5FE] text-[#1565C0] font-mono text-[11px] font-extrabold flex items-center justify-center flex-shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-xs font-extrabold text-[#0E2A47] truncate">
                                {item.name}
                              </span>
                              <span className="block text-[10px] text-[#557494]">
                                {item.units} packs ordered
                              </span>
                            </div>
                          </div>
                          <span className="font-mono tabular-nums text-sm font-extrabold text-[#1565C0] flex-shrink-0">
                            ₹{item.revenue.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#E3EFFB] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]"
                            style={{ width: `${share}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {data.lowStockProducts.length > 0 && (
                <div className="pt-3 border-t border-[#EFF6FC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#C2410C]">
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
                      className="flex items-center justify-between gap-2 text-xs px-3.5 py-2.5 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA]"
                    >
                      <div className="min-w-0">
                        <span className="font-extrabold text-[#0E2A47] block truncate">
                          {p.name}
                        </span>
                        <span className="font-mono text-[11px] font-extrabold text-[#C2410C]">
                          {p.stockUnits} left (Min {p.lowStockThreshold})
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={restockingId === p.id}
                        onClick={() => handleQuickRestock(p.id)}
                        className="px-3 py-1.5 rounded-xl bg-[#2E9E52] hover:bg-[#1E7E3D] disabled:opacity-60 text-white text-[11px] font-extrabold flex-shrink-0 shadow-sm"
                      >
                        {restockingId === p.id ? '...' : '+50'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Orders + Recent Reviews & Inquiries */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Recent Orders
                  </h2>
                  <p className="text-[11px] text-[#557494]">Latest incoming storefront shipments</p>
                </div>
                <Link
                  href="/admin/orders"
                  className="px-3.5 py-1.5 rounded-full bg-[#F2F8FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-xs font-bold transition-colors"
                >
                  View all →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6F2FC] text-[#557494] text-[11px] uppercase tracking-wider font-mono">
                      <th className="py-2.5 pr-3 font-bold">Order</th>
                      <th className="py-2.5 pr-3 font-bold">Customer</th>
                      <th className="py-2.5 pr-3 font-bold">Destination</th>
                      <th className="py-2.5 pr-3 font-bold">Total</th>
                      <th className="py-2.5 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0F6FC]">
                    {data.recentOrders.map((ord) => {
                      const badge = STATUS_BADGE[ord.status] || {
                        pill: 'bg-slate-100 text-slate-700 border-slate-200',
                        dot: 'bg-slate-400',
                      };
                      return (
                        <tr key={ord.id} className="hover:bg-[#F7FAFE] transition-colors">
                          <td className="py-3.5 pr-3 font-mono font-extrabold text-[#1565C0]">
                            <Link href="/admin/orders" className="hover:underline">
                              {ord.id}
                            </Link>
                          </td>
                          <td className="py-3.5 pr-3 font-bold text-[#0E2A47]">
                            {ord.customerName}
                          </td>
                          <td className="py-3.5 pr-3 text-[#557494]">
                            {ord.city} · <span className="font-mono">{ord.pincode}</span>
                          </td>
                          <td className="py-3.5 pr-3 font-mono tabular-nums font-extrabold text-[#0E2A47]">
                            ₹{ord.grandTotal}
                          </td>
                          <td className="py-3.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold capitalize ${badge.pill}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                              <span>{ord.status}</span>
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Latest Customer Inquiries */}
              <div className="bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
                      <MessageSquare className="w-4 h-4" />
                    </span>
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
                      className="p-3.5 rounded-2xl bg-[#F7FAFE] border border-[#E2EFFC] border-l-4 border-l-[#1565C0] space-y-1"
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
              <div className="bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center">
                      <Star className="w-4 h-4 fill-current" />
                    </span>
                    <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                      Recent Customer Reviews
                    </h2>
                  </div>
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
                      className="p-3.5 rounded-2xl bg-[#FFFDF6] border border-[#F1DDA8] space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#0E2A47]">
                          {rev.reviewerName}
                        </span>
                        <span className="font-mono text-[11px] font-extrabold text-[#B47010]">
                          {'★'.repeat(rev.rating)} ({rev.rating}/5)
                        </span>
                      </div>
                      <p className="text-[11px] text-[#4A647E] line-clamp-2 italic">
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
