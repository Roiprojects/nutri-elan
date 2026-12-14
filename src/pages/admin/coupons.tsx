import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { StoreCoupon } from '../../types/admin';
import { Tag, Plus, Check, Trash2, RefreshCw, Copy } from 'lucide-react';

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
  const [deleteTarget, setDeleteTarget] = useState<StoreCoupon | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  const requestDeleteCoupon = (cpn: StoreCoupon) => {
    setDeleteTarget(cpn);
    setDeleteError(null);
    setConfirmOpen(true);
  };

  const confirmDeleteCoupon = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/admin/coupons/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.error || 'Could not delete coupon. Please try again.');
        return;
      }
      setCoupons((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setConfirmOpen(false);
      showNotice(`Coupon ${deleteTarget.code} deleted.`);
    } catch {
      setDeleteError('Network error while deleting coupon. Please try again.');
    } finally {
      setDeleting(false);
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
          className="relative lg:col-span-5 bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4 text-xs"
        >
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
          <div className="flex items-center gap-2.5 border-b border-[#EFF6FC] pb-3">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0] flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                Create New Coupon
              </h2>
              <p className="text-[11px] text-[#557494]">
                Works instantly at Cart &amp; Checkout
              </p>
            </div>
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

        {/* Perforated Promo Ticket Cards */}
        <div className="lg:col-span-7 space-y-4">
          {loading && coupons.length === 0 && (
            <>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-3xl bg-white border border-[#D9E8F7] animate-pulse"
                />
              ))}
            </>
          )}
          {coupons.map((cpn) => (
            <div
              key={cpn.id}
              className={`bg-white rounded-3xl border shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(21,101,192,0.22)] transition-all overflow-hidden flex flex-col sm:flex-row ${
                cpn.active ? 'border-[#CBE4FC]' : 'border-[#E2E8F0] opacity-75'
              }`}
            >
              {/* Left Discount Ticket Stub */}
              <div
                className={`sm:w-36 p-5 flex flex-row sm:flex-col items-center justify-between sm:justify-center text-center border-b sm:border-b-0 sm:border-r border-dashed ${
                  cpn.active
                    ? 'bg-gradient-to-br from-[#0E3F8A] to-[#1D74D6] text-white border-white/30'
                    : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                }`}
              >
                <div>
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold leading-none block">
                    {cpn.percentOff}%
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-85 block mt-1">
                    OFF
                  </span>
                </div>
                <span
                  className={`sm:mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    cpn.active ? 'bg-white/20 text-[#FEF4DF]' : 'bg-white text-[#64748B]'
                  }`}
                >
                  Min ₹{cpn.minSubtotal}
                </span>
              </div>

              {/* Right Ticket Details & Actions */}
              <div className="flex-1 p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-base font-extrabold text-[#0E2A47]">
                      <Tag className="w-3.5 h-3.5 text-[#1565C0]" />
                      {cpn.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(cpn.code).catch(() => {});
                        showNotice(`Copied ${cpn.code} to clipboard!`);
                      }}
                      title="Copy code"
                      className="p-1 rounded-lg hover:bg-[#EBF5FE] text-[#557494] hover:text-[#1565C0] transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        cpn.active
                          ? 'bg-[#ECF9F2] text-[#1E6B47]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          cpn.active ? 'bg-[#2E9E52]' : 'bg-slate-400'
                        }`}
                      />
                      {cpn.active ? 'Live' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-xs text-[#557494]">{cpn.description}</p>
                  <span className="text-[11px] font-mono text-[#1565C0] font-bold block pt-0.5">
                    {cpn.usageCount} {cpn.usageCount === 1 ? 'redemption' : 'redemptions'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleActive(cpn)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      cpn.active
                        ? 'bg-[#F4FAFF] hover:bg-[#FFF7ED] border-[#CBE4FC] hover:border-[#FED7AA] text-[#1565C0] hover:text-[#C2410C]'
                        : 'bg-[#ECF9F2] hover:bg-[#2E9E52] border-[#BBE5CE] text-[#1E6B47] hover:text-white'
                    }`}
                  >
                    {cpn.active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => requestDeleteCoupon(cpn)}
                    aria-label={`Delete ${cpn.code}`}
                    className="p-2 rounded-full text-[#8CA3BA] hover:text-[#B42318] hover:bg-[#FFF1F2] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDeleteCoupon}
        eyebrow="Nutri Elan Foods · Coupons & Offers"
        title={`Delete coupon "${deleteTarget?.code ?? ''}"?`}
        description="Customers will no longer be able to apply this promo code at Cart or Checkout. This action cannot be undone."
        confirmLabel="Delete Coupon"
        loadingLabel="Deleting..."
        loading={deleting}
        error={deleteError}
        preview={
          deleteTarget && (
            <div className="rounded-2xl border border-[#CBE4FC] overflow-hidden flex items-stretch max-w-xs mx-auto bg-white shadow-sm">
              <div
                className={`px-3.5 py-2.5 flex flex-col items-center justify-center border-r border-dashed ${
                  deleteTarget.active
                    ? 'bg-gradient-to-br from-[#0E3F8A] to-[#1D74D6] text-white border-white/30'
                    : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                }`}
              >
                <span className="font-mono text-base font-extrabold leading-none">
                  {deleteTarget.percentOff}%
                </span>
                <span className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-85 mt-0.5">
                  OFF
                </span>
              </div>
              <div className="flex-1 px-3.5 py-2.5 bg-[#F7FBFF] text-left min-w-0 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-[#0E2A47] truncate">
                  <Tag className="w-3 h-3 text-[#1565C0] flex-shrink-0" />
                  <span className="truncate">{deleteTarget.code}</span>
                </span>
                <span className="text-[11px] font-mono text-[#557494] mt-0.5">
                  Min ₹{deleteTarget.minSubtotal} · {deleteTarget.usageCount}{' '}
                  {deleteTarget.usageCount === 1 ? 'redemption' : 'redemptions'}
                </span>
              </div>
            </div>
          )
        }
      />
    </AdminLayout>
  );
}
