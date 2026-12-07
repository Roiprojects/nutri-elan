import React, { useCallback, useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import {
  Users,
  Heart,
  IndianRupee,
  Search,
  Download,
  RefreshCw,
  MessageCircle,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface CustomerSummary {
  email: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  totalOrders: number;
  lifetimeSpend: number;
  avgOrderValue: number;
  lastOrderDate: string;
  occasions: string[];
  favoritePack: string;
  isRepeatBuyer: boolean;
}

interface CustomersPayload {
  summary: {
    totalCustomers: number;
    repeatBuyers: number;
    avgLifetimeSpend: number;
  };
  customers: CustomerSummary[];
}

export default function AdminCustomersPage() {
  const [data, setData] = useState<CustomersPayload | null>(null);
  const [segment, setSegment] = useState<'all' | 'repeat'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      qs.set('segment', segment);
      if (search.trim()) qs.set('q', search.trim());
      const res = await fetch(`/api/admin/customers?${qs.toString()}`);
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, [segment, search]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchCustomers();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchCustomers]);

  const customers = data?.customers || [];
  const summary = data?.summary || { totalCustomers: 0, repeatBuyers: 0, avgLifetimeSpend: 0 };
  const repeatRate =
    summary.totalCustomers > 0
      ? Math.round((summary.repeatBuyers / summary.totalCustomers) * 100)
      : 0;

  const handleExportCsv = () => {
    const header = [
      'Customer Name',
      'Email',
      'Phone',
      'City',
      'State',
      'PIN',
      'Orders',
      'Lifetime Spend (INR)',
      'Avg Order Value',
      'Favorite Pack',
      'Occasions',
      'Last Order Date',
    ];
    const rows = customers.map((c) => [
      c.name,
      c.email,
      c.phone,
      c.city,
      c.state,
      c.pincode,
      c.totalOrders,
      c.lifetimeSpend,
      c.avgOrderValue,
      c.favoritePack,
      c.occasions.join('; '),
      c.lastOrderDate.slice(0, 10),
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutri-elan-customers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const buildWhatsappReorderUrl = (c: CustomerSummary) => {
    const digits = c.phone.replace(/\D/g, '');
    const phone = digits.length === 10 ? `91${digits}` : digits;
    const msg = `Hi ${c.name}! Warm greetings from Nutri Elan Foods, Bengaluru 🌾 We just crafted a fresh small batch of ${c.favoritePack} and our wholesome millet snacks & health mixes. Reply anytime if you'd like us to reserve fresh packs for your family!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <AdminLayout
      title="Customers & Repeat Families"
      subtitle="Track ordering families, lifetime spend, favorite packs, and send 1-tap WhatsApp reorder nudges"
      actions={
        <>
          <button
            type="button"
            onClick={fetchCustomers}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={customers.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-50 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Customers CSV</span>
          </button>
        </>
      }
    >
      {/* 3 Customer KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
              Total Families
            </span>
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="font-mono tabular-nums text-3xl font-extrabold text-[#0E2A47]">
            {summary.totalCustomers}
          </div>
          <p className="text-[11px] text-[#557494] font-semibold">
            Unique verified ordering households
          </p>
        </div>

        <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
              Repeat Buyers
            </span>
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ECF9F2] to-[#D1F2E0] text-[#1E6B47] flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </span>
          </div>
          <div className="font-mono tabular-nums text-3xl font-extrabold text-[#0E2A47]">
            {summary.repeatBuyers}
          </div>
          <p className="text-[11px] text-[#1E6B47] font-bold">
            {repeatRate}% repeat family retention rate
          </p>
        </div>

        <div className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-2">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] to-[#FBBF24]" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494]">
              Avg Lifetime Spend
            </span>
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] text-[#B45309] flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <div className="font-mono tabular-nums text-3xl font-extrabold text-[#0E2A47]">
            ₹{summary.avgLifetimeSpend.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-[#557494] font-semibold">
            Average cumulative spend per family
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#DCEEFB] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSegment('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
              segment === 'all'
                ? 'bg-[#1565C0] text-white'
                : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
            }`}
          >
            All Families ({summary.totalCustomers})
          </button>
          <button
            type="button"
            onClick={() => setSegment('repeat')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
              segment === 'repeat'
                ? 'bg-[#2E9E52] text-white'
                : 'bg-[#ECF9F2] text-[#1E6B47] hover:bg-[#D1F2E0]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Repeat Buyers ({summary.repeatBuyers})</span>
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#557494] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search family name, phone, city, PIN..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7FBFF] border border-[#CBE4FC] text-xs font-medium text-[#0E2A47] focus:bg-white focus:border-[#1565C0] focus:outline-none"
          />
        </div>
      </div>

      {/* Customers Directory Table */}
      <div className="bg-white rounded-3xl border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F4F9FE] border-b border-[#DCEEFB] text-[#4A647E] text-[11px] font-mono uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4 font-bold">Family / Contact</th>
                <th className="py-3.5 px-4 font-bold">Location</th>
                <th className="py-3.5 px-4 font-bold">Favorite Pack &amp; Occasions</th>
                <th className="py-3.5 px-4 font-bold">Orders</th>
                <th className="py-3.5 px-4 font-bold">Lifetime Spend</th>
                <th className="py-3.5 px-4 font-bold">Last Order</th>
                <th className="py-3.5 px-4 font-bold text-right">Reconnect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF6FC]">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#557494]">
                    {loading ? 'Loading customer directory...' : 'No customers match your filter.'}
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={`${c.email}-${c.phone}`} className="hover:bg-[#F7FBFF] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EBF5FE] to-[#D4E9FC] text-[#1565C0] font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                          {c.name
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((w) => w[0]?.toUpperCase() || '')
                            .join('')}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-[#0E2A47]">{c.name}</span>
                            {c.isRepeatBuyer && (
                              <span className="px-2 py-0.5 rounded-full bg-[#ECF9F2] text-[#1E6B47] text-[10px] font-bold">
                                Repeat Buyer
                              </span>
                            )}
                          </div>
                          <span className="block font-mono text-[11px] text-[#557494] mt-0.5 truncate">
                            {c.phone} · {c.email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#2B4C6F]">
                      <div className="flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#1565C0] mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="block font-semibold">
                            {c.city}, {c.state}
                          </span>
                          <span className="font-mono text-[10px] text-[#557494]">
                            PIN {c.pincode}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="block font-bold text-[#0E2A47]">{c.favoritePack}</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {c.occasions.slice(0, 2).map((occ) => (
                          <span
                            key={occ}
                            className="px-2 py-0.5 rounded-md bg-[#F4FAFF] border border-[#DCEEFB] text-[10px] text-[#4A647E]"
                          >
                            {occ}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-extrabold text-[#1565C0]">
                      {c.totalOrders}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-extrabold text-[#0E2A47] block">
                        ₹{c.lifetimeSpend.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-[#557494]">Avg ₹{c.avgOrderValue}</span>
                    </td>
                    <td className="py-3.5 px-4 text-[#557494] font-mono text-[11px]">
                      {new Date(c.lastOrderDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href={buildWhatsappReorderUrl(c)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECF9F2] hover:bg-[#25D366] text-[#1E6B47] hover:text-white text-[11px] font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Reorder Nudge</span>
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
