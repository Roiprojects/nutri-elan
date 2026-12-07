import React, { useCallback, useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  IndianRupee,
  Receipt,
  Percent,
  Truck,
  Download,
  RefreshCw,
  MapPin,
  Tag,
  Package,
  CreditCard,
} from 'lucide-react';

interface ReportsPayload {
  range: string;
  summary: {
    orderCount: number;
    grossRevenue: number;
    itemsNetTotal: number;
    taxableValue: number;
    gstCollected: number;
    cgst: number;
    sgst: number;
    totalDiscounts: number;
    totalShipping: number;
    avgOrderValue: number;
    prepaidCount: number;
    prepaidRevenue: number;
    codCount: number;
    codRevenue: number;
  };
  topCities: Array<{ city: string; state: string; orders: number; revenue: number }>;
  couponStats: Array<{ code: string; orders: number; discountGiven: number; revenue: number }>;
  skuStats: Array<{ name: string; units: number; revenue: number }>;
  gstRows: Array<{
    orderId: string;
    date: string;
    customerName: string;
    state: string;
    pincode: string;
    paymentMethod: string;
    taxableValue: number;
    cgst: number;
    sgst: number;
    totalGst: number;
    shippingCharge: number;
    grandTotal: number;
  }>;
}

const RANGE_TABS = [
  { key: '7d', label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: 'month', label: 'This Month' },
  { key: 'all', label: 'All Time' },
  { key: 'custom', label: 'Custom Dates' },
] as const;

export default function AdminReportsPage() {
  const [range, setRange] = useState<string>('30d');
  const [fromDate, setFromDate] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().slice(0, 10);
  });
  const [toDate, setToDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [data, setData] = useState<ReportsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchReport = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ range });
      if (range === 'custom') {
        if (fromDate) qs.set('from', fromDate);
        if (toDate) qs.set('to', toDate);
      }
      const res = await fetch(`/api/admin/reports?${qs.toString()}`);
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, [range, fromDate, toDate]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handleExportGstCsv = () => {
    if (!data || data.gstRows.length === 0) return;
    const header = [
      'Invoice No',
      'Order ID',
      'Date',
      'Customer Name',
      'Place of Supply (State)',
      'PIN Code',
      'Payment Mode',
      'Taxable Value (INR)',
      'CGST 2.5% (INR)',
      'SGST 2.5% (INR)',
      'Total GST 5% (INR)',
      'Shipping Charge (INR)',
      'Invoice Grand Total (INR)',
    ];
    const rows = data.gstRows.map((r) => [
      `INV-${r.orderId}`,
      r.orderId,
      r.date,
      r.customerName,
      r.state,
      r.pincode,
      r.paymentMethod,
      r.taxableValue.toFixed(2),
      r.cgst.toFixed(2),
      r.sgst.toFixed(2),
      r.totalGst.toFixed(2),
      r.shippingCharge.toFixed(2),
      r.grandTotal.toFixed(2),
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutri-elan-gst-sales-report-${range}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const s = data?.summary;
  const totalPaymentCount = (s?.prepaidCount || 0) + (s?.codCount || 0);
  const prepaidPct =
    totalPaymentCount > 0 ? Math.round(((s?.prepaidCount || 0) / totalPaymentCount) * 100) : 100;

  return (
    <AdminLayout
      title="Sales & Monthly GST Reports"
      subtitle="5% GST breakup (CGST/SGST), COD vs Prepaid split, Coupon ROI, Top Cities, and CA-ready CSV export"
      actions={
        <>
          <button
            type="button"
            onClick={fetchReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportGstCsv}
            disabled={!data || data.gstRows.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-50 text-white text-xs font-bold shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download GST Sales CSV</span>
          </button>
        </>
      }
    >
      {/* Date Range Filter Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#DCEEFB] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {RANGE_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setRange(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                range === tab.key
                  ? 'bg-[#1565C0] text-white'
                  : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {range === 'custom' && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
            />
            <span className="text-[#557494] font-bold">to</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
            />
          </div>
        )}
      </div>

      {/* 4 Financial & GST KPI Cards */}
      {s && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Gross Sales
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0] flex items-center justify-center">
                  <IndianRupee className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{s.grossRevenue.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#557494] font-semibold">
                {s.orderCount} orders · Avg ₹{s.avgOrderValue}
              </p>
            </div>

            <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Taxable Goods
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ECF9F2] to-[#D1F2E0] text-[#1E6B47] flex items-center justify-center">
                  <Receipt className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{s.taxableValue.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#1E6B47] font-bold">
                Net product value ex-5% GST
              </p>
            </div>

            <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] to-[#FBBF24]" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  5% GST Collected
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] text-[#B45309] flex items-center justify-center">
                  <Percent className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{s.gstCollected.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] font-mono text-[#557494] font-semibold">
                CGST ₹{s.cgst} + SGST ₹{s.sgst}
              </p>
            </div>

            <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
                  Shipping &amp; Promos
                </span>
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] text-[#6D28D9] flex items-center justify-center">
                  <Truck className="w-4 h-4" />
                </span>
              </div>
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
                ₹{s.totalShipping.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-[#557494] font-semibold">
                Shipping collected · ₹{s.totalDiscounts} promo off
              </p>
            </div>
          </div>

          {/* COD vs Prepaid Split + Top Cities + Coupon ROI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 6: Payment Mix + SKU Revenue */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#1565C0]" />
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Prepaid vs Cash on Delivery Split
                  </h2>
                </div>

                <div className="w-full h-3.5 rounded-full bg-[#FEF4DF] overflow-hidden flex">
                  <div
                    className="h-full bg-[#1565C0] transition-all"
                    style={{ width: `${prepaidPct}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-[#F4FAFF] border border-[#DCEEFB]">
                    <span className="block text-[11px] text-[#557494] font-semibold">
                      Prepaid (UPI / Card)
                    </span>
                    <span className="font-mono text-lg font-extrabold text-[#1565C0]">
                      ₹{s.prepaidRevenue.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[11px] text-[#557494] mt-0.5">
                      {s.prepaidCount} orders ({prepaidPct}%)
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
                    <span className="block text-[11px] text-[#92400E] font-semibold">
                      Cash on Delivery (COD)
                    </span>
                    <span className="font-mono text-lg font-extrabold text-[#B45309]">
                      ₹{s.codRevenue.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[11px] text-[#92400E] mt-0.5">
                      {s.codCount} orders ({100 - prepaidPct}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-sm space-y-3.5">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#1565C0]" />
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    SKU Revenue Performance
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {data.skuStats.length === 0 ? (
                    <p className="text-xs text-[#557494]">No SKU sales in this period.</p>
                  ) : (
                    data.skuStats.map((sku) => (
                      <div
                        key={sku.name}
                        className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F7FBFF] border border-[#E6F2FC] text-xs"
                      >
                        <div>
                          <span className="font-extrabold text-[#0E2A47] block">{sku.name}</span>
                          <span className="text-[11px] text-[#557494]">{sku.units} packs sold</span>
                        </div>
                        <span className="font-mono font-extrabold text-[#1565C0]">
                          ₹{sku.revenue.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right 6: Top Cities & Coupon ROI */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-sm space-y-3.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#1565C0]" />
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Top Ordering Cities &amp; States
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {data.topCities.length === 0 ? (
                    <p className="text-xs text-[#557494]">No orders in this date range.</p>
                  ) : (
                    data.topCities.slice(0, 6).map((c) => (
                      <div
                        key={`${c.city}-${c.state}`}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#F7FBFF] border border-[#E6F2FC] text-xs"
                      >
                        <div>
                          <span className="font-extrabold text-[#0E2A47] block">{c.city}</span>
                          <span className="text-[11px] text-[#557494]">
                            {c.state} · {c.orders} {c.orders === 1 ? 'order' : 'orders'}
                          </span>
                        </div>
                        <span className="font-mono font-extrabold text-[#0E2A47]">
                          ₹{c.revenue.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-sm space-y-3.5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#2E9E52]" />
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Coupon Campaign ROI
                  </h2>
                </div>
                {data.couponStats.length === 0 ? (
                  <p className="text-xs text-[#557494]">No coupon codes used in this period.</p>
                ) : (
                  <div className="space-y-2.5">
                    {data.couponStats.map((cp) => (
                      <div
                        key={cp.code}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs"
                      >
                        <div>
                          <span className="font-mono font-extrabold text-[#1E6B47] block">
                            {cp.code}
                          </span>
                          <span className="text-[11px] text-[#3B6D52]">
                            {cp.orders} orders · Discount given ₹{cp.discountGiven}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-extrabold text-[#0E2A47] block">
                            ₹{cp.revenue.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[10px] text-[#1E6B47]">Gross revenue</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Itemized GST Sales Ledger */}
          <div className="bg-white rounded-3xl border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DCEEFB] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                  GST Sales Ledger (5% Packaged Foods)
                </h2>
                <p className="text-xs text-[#557494]">
                  Ready to share with your CA for monthly GST filing
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportGstCsv}
                disabled={data.gstRows.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EBF5FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-xs font-bold transition-colors disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Ledger CSV</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4F9FE] border-b border-[#DCEEFB] text-[#4A647E] text-[11px] font-mono uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 font-bold">Invoice</th>
                    <th className="py-3 px-4 font-bold">Date</th>
                    <th className="py-3 px-4 font-bold">Customer &amp; State</th>
                    <th className="py-3 px-4 font-bold text-right">Taxable</th>
                    <th className="py-3 px-4 font-bold text-right">CGST 2.5%</th>
                    <th className="py-3 px-4 font-bold text-right">SGST 2.5%</th>
                    <th className="py-3 px-4 font-bold text-right">Shipping</th>
                    <th className="py-3 px-4 font-bold text-right">Grand Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF6FC]">
                  {data.gstRows.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-10 text-center text-[#557494]">
                        No completed orders in this selected date range.
                      </td>
                    </tr>
                  ) : (
                    data.gstRows.map((row) => (
                      <tr key={row.orderId} className="hover:bg-[#F7FBFF]">
                        <td className="py-3 px-4 font-mono font-bold text-[#1565C0]">
                          INV-{row.orderId}
                        </td>
                        <td className="py-3 px-4 font-mono text-[#557494]">{row.date}</td>
                        <td className="py-3 px-4">
                          <span className="font-bold text-[#0E2A47] block">{row.customerName}</span>
                          <span className="text-[10px] text-[#557494]">
                            {row.state} · {row.pincode}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          ₹{row.taxableValue.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[#557494]">
                          ₹{row.cgst.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[#557494]">
                          ₹{row.sgst.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[#557494]">
                          ₹{row.shippingCharge.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-extrabold text-[#0E2A47]">
                          ₹{row.grandTotal.toFixed(2)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
