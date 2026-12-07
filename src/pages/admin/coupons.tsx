import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StoreCoupon } from '../../types/admin';
import { Tag, Plus, Check, Trash2, RefreshCw } from 'lucide-react';

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<StoreCoupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    code: '',
    percentOff: '10',
    minSubtotal: '399',
    description: '',
  });
  const [creating, setCreating] = useState(false);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/coupons');
      if (res.ok) {
        const data = await res.json();
        setCoupons(data.coupons || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: form.code,
          percentOff: Number(form.percentOff),
          minSubtotal: Number(form.minSubtotal),
          description: form.description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not create coupon.');
        return;
      }
      setCoupons((prev) => [data.coupon, ...prev]);
      setForm({ code: '', percentOff: '10', minSubtotal: '399', description: '' });
      showNotice(`Coupon ${data.coupon.code} created!`);
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (cpn: StoreCoupon) => {
    const res = await fetch(`/api/admin/coupons/${cpn.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !cpn.active }),
    });
    if (res.ok) {
      const data = await res.json();
      setCoupons((prev) => prev.map((c) => (c.id === cpn.id ? data.coupon : c)));
      showNotice(`Coupon ${cpn.code} ${data.coupon.active ? 'activated' : 'paused'}.`);
    }
  };

  const deleteCoupon = async (cpn: StoreCoupon) => {
    if (!window.confirm(`Delete coupon "${cpn.code}"?`)) return;
    const res = await fetch(`/api/admin/coupons/${cpn.id}`, { method: 'DELETE' });
    if (res.ok) {
      setCoupons((prev) => prev.filter((c) => c.id !== cpn.id));
      showNotice(`Coupon ${cpn.code} deleted.`);
    }
  };

  return (
    <AdminLayout
      title="Coupons & Festival Offers"
      subtitle="Create discount codes, adjust minimum order thresholds, and monitor redemptions"
      actions={
        <button
          type="button"
          onClick={fetchCoupons}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      }
    >
      {toast && (
        <div className="px-4 py-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs font-bold text-[#1E6B47] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2E9E52]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Create Coupon Card */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-4 text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </span>
            <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">Create New Coupon</h2>
          </div>

          <div>
            <label className="block font-bold text-[#0E2A47] mb-1">Coupon Code *</label>
            <input
              required
              type="text"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
              placeholder="e.g. HEALTH15"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold uppercase"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Discount (%)</label>
              <input
                required
                type="number"
                min={1}
                max={80}
                value={form.percentOff}
                onChange={(e) => setForm({ ...form, percentOff: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Min Order (₹)</label>
              <input
                required
                type="number"
                min={0}
                value={form.minSubtotal}
                onChange={(e) => setForm({ ...form, minSubtotal: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#0E2A47] mb-1">Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="e.g. 15% OFF on health drink mixes above ₹399"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
            />
          </div>

          {error && (
            <p className="font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold"
          >
            {creating ? 'Creating...' : 'Create Promo Code'}
          </button>
        </form>

        {/* Active Coupons List */}
        <div className="lg:col-span-7 space-y-3.5">
          {coupons.map((cpn) => (
            <div
              key={cpn.id}
              className="bg-white rounded-3xl p-5 border border-[#DCEEFB] shadow-2xs flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    cpn.active
                      ? 'bg-[#ECF9F2] text-[#1E6B47]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <Tag className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-base font-extrabold text-[#0E2A47]">
                      {cpn.code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EBF5FE] text-[#1565C0] font-mono text-[10px] font-bold">
                      {cpn.percentOff}% OFF · Min ₹{cpn.minSubtotal}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        cpn.active
                          ? 'bg-[#ECF9F2] text-[#1E6B47]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {cpn.active ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-xs text-[#557494] mt-1">{cpn.description}</p>
                  <span className="text-[11px] font-mono text-[#1565C0] font-semibold mt-1 block">
                    {cpn.usageCount} redemptions
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(cpn)}
                  className="px-3.5 py-1.5 rounded-full bg-[#F4FAFF] hover:bg-[#E3F1FD] border border-[#CBE4FC] text-[#1565C0] text-xs font-bold"
                >
                  {cpn.active ? 'Pause' : 'Activate'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteCoupon(cpn)}
                  aria-label={`Delete ${cpn.code}`}
                  className="p-2 rounded-full text-[#8CA3BA] hover:text-[#B42318] hover:bg-[#FFF1F2]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
