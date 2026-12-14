import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { CouponDiscountType, CouponType, ManagedProduct, StoreCoupon } from '../../types/admin';
import {
  COUPON_TYPES,
  formatCouponShortDiscount,
  getCouponTypeMeta,
  isCouponExpired,
  isCouponLimitReached,
} from '../../lib/coupons';
import {
  Tag,
  Plus,
  Check,
  Trash2,
  RefreshCw,
  Copy,
  UserCheck,
  Package,
  Layers,
  FolderKanban,
  Boxes,
  Pencil,
  X,
  CalendarClock,
  Info,
} from 'lucide-react';

const TYPE_ICONS: Record<CouponType, React.ComponentType<{ className?: string }>> = {
  all_orders: Tag,
  first_time_user: UserCheck,
  selected_products: Package,
  all_products: Layers,
  category: FolderKanban,
  min_quantity: Boxes,
};

const TYPE_BADGE_STYLES: Record<CouponType, string> = {
  all_orders: 'bg-[#EBF5FE] text-[#1565C0] border-[#CBE4FC]',
  first_time_user: 'bg-[#ECF9F2] text-[#1E6B47] border-[#BBE5CE]',
  selected_products: 'bg-[#EEF2FF] text-[#3730A3] border-[#C7D2FE]',
  all_products: 'bg-[#FEF4DF] text-[#9A6310] border-[#F1DDA8]',
  category: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
  min_quantity: 'bg-[#FDF4FF] text-[#86198F] border-[#F0ABFC]',
};

const DEFAULT_CATEGORIES = [
  'Health Drink Mix',
  'Porridge & Health Mix',
  'Nutri Bars',
  'Crunchy Snacks',
];

interface CouponFormState {
  code: string;
  couponType: CouponType;
  discountType: CouponDiscountType;
  percentOff: string;
  flatAmount: string;
  maxDiscount: string;
  minSubtotal: string;
  productIds: string[];
  category: string;
  minQuantity: string;
  expiresAt: string;
  maxUses: string;
  description: string;
}

function createEmptyCouponForm(): CouponFormState {
  return {
    code: '',
    couponType: 'all_orders',
    discountType: 'percent',
    percentOff: '',
    flatAmount: '',
    maxDiscount: '',
    minSubtotal: '',
    productIds: [],
    category: '',
    minQuantity: '',
    expiresAt: '',
    maxUses: '',
    description: '',
  };
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<StoreCoupon[]>([]);
  const [products, setProducts] = useState<ManagedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CouponFormState>(createEmptyCouponForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [typeFilter, setTypeFilter] = useState<'all' | CouponType>('all');
  const [deleteTarget, setDeleteTarget] = useState<StoreCoupon | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [cpnRes, prodRes] = await Promise.all([
        fetch('/api/admin/coupons'),
        fetch('/api/admin/products'),
      ]);
      if (cpnRes.ok) {
        const data = await cpnRes.json();
        setCoupons(data.coupons || []);
      }
      if (prodRes.ok) {
        const data = await prodRes.json();
        setProducts(data.products || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const notifyStorefrontRefresh = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('nutrielan:storefront-refresh'));
    }
  };

  const availableCategories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    for (const p of products) {
      if (p.category) set.add(p.category);
    }
    return Array.from(set);
  }, [products]);

  const productNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of products) {
      map.set(p.id, p.name);
      map.set(p.slug, p.name);
    }
    return map;
  }, [products]);

  const activeCatalogCount = useMemo(
    () => products.filter((p) => p.inStock).length || products.length,
    [products]
  );

  const filteredCoupons = useMemo(() => {
    if (typeFilter === 'all') return coupons;
    return coupons.filter((c) => (c.couponType || 'all_orders') === typeFilter);
  }, [coupons, typeFilter]);

  const startEditCoupon = (cpn: StoreCoupon) => {
    setEditingId(cpn.id);
    setError(null);
    setForm({
      code: cpn.code,
      couponType: cpn.couponType || 'all_orders',
      discountType: cpn.discountType || 'percent',
      percentOff: cpn.discountType === 'flat' ? '' : String(cpn.percentOff || ''),
      flatAmount: cpn.discountType === 'flat' && cpn.flatAmount ? String(cpn.flatAmount) : '',
      maxDiscount: cpn.maxDiscount ? String(cpn.maxDiscount) : '',
      minSubtotal: cpn.minSubtotal > 0 ? String(cpn.minSubtotal) : '',
      productIds: cpn.productIds ? [...cpn.productIds] : [],
      category: cpn.category || '',
      minQuantity: cpn.minQuantity ? String(cpn.minQuantity) : '',
      expiresAt: cpn.expiresAt || '',
      maxUses: cpn.maxUses ? String(cpn.maxUses) : '',
      description: cpn.description || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError(null);
    setForm(createEmptyCouponForm());
  };

  const toggleProductSelection = (id: string) => {
    setForm((prev) => {
      const exists = prev.productIds.includes(id);
      return {
        ...prev,
        productIds: exists ? prev.productIds.filter((x) => x !== id) : [...prev.productIds, id],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.couponType === 'selected_products' && form.productIds.length === 0) {
      setError('Please select at least one product for this coupon.');
      return;
    }
    if (form.couponType === 'category' && !form.category) {
      setError('Please choose a category for this coupon.');
      return;
    }
    if (form.couponType === 'min_quantity' && Number(form.minQuantity) < 2) {
      setError('Minimum packs required must be at least 2.');
      return;
    }
    if (form.discountType === 'percent' && (Number(form.percentOff) < 1 || Number(form.percentOff) > 80)) {
      setError('Percentage discount must be between 1% and 80%.');
      return;
    }
    if (form.discountType === 'flat' && Number(form.flatAmount) < 1) {
      setError('Enter a valid flat discount amount in ₹.');
      return;
    }

    const payload = {
      code: form.code,
      couponType: form.couponType,
      discountType: form.discountType,
      percentOff: form.discountType === 'percent' ? Number(form.percentOff) : 10,
      flatAmount: form.discountType === 'flat' ? Number(form.flatAmount) : undefined,
      maxDiscount:
        form.discountType === 'percent' && form.maxDiscount.trim() !== ''
          ? Number(form.maxDiscount)
          : '',
      minSubtotal: form.minSubtotal.trim() === '' ? 0 : Number(form.minSubtotal),
      productIds: form.couponType === 'selected_products' ? form.productIds : [],
      category: form.couponType === 'category' ? form.category : '',
      minQuantity: form.couponType === 'min_quantity' ? Number(form.minQuantity) : undefined,
      expiresAt: form.expiresAt.trim(),
      maxUses: form.maxUses.trim() === '' ? '' : Number(form.maxUses),
      description: form.description,
    };

    setSubmitting(true);
    try {
      const url = editingId ? `/api/admin/coupons/${editingId}` : '/api/admin/coupons';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || `Could not ${editingId ? 'update' : 'create'} coupon.`);
        return;
      }

      if (editingId) {
        setCoupons((prev) => prev.map((c) => (c.id === editingId ? data.coupon : c)));
        setEditingId(null);
        setForm(createEmptyCouponForm());
        notifyStorefrontRefresh();
        showNotice(`Updated coupon ${data.coupon.code}!`);
      } else {
        setCoupons((prev) => [data.coupon, ...prev]);
        setForm(createEmptyCouponForm());
        notifyStorefrontRefresh();
        showNotice(`Coupon ${data.coupon.code} created & live!`);
      }
    } finally {
      setSubmitting(false);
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
      notifyStorefrontRefresh();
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
      if (editingId === deleteTarget.id) {
        cancelEdit();
      }
      setConfirmOpen(false);
      notifyStorefrontRefresh();
      showNotice(`Coupon ${deleteTarget.code} deleted.`);
    } catch {
      setDeleteError('Network error while deleting coupon. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  const selectedTypeMeta = getCouponTypeMeta(form.couponType);

  return (
    <AdminLayout
      title="Coupons & Festival Offers"
      subtitle="Create first-order promos, product-specific discounts, full-catalog bundles, and seasonal codes"
      actions={
        <button
          type="button"
          onClick={fetchAll}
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
        {/* Create / Edit Coupon Card */}
        <form
          autoComplete="off"
          onSubmit={handleSubmit}
          className="relative lg:col-span-5 bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4 text-xs"
        >
          <span
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
              editingId ? 'from-[#D97706] to-[#FBBF24]' : 'from-[#1565C0] to-[#4AA3F7]'
            }`}
          />

          <div className="flex items-center justify-between gap-2.5 border-b border-[#EFF6FC] pb-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  editingId
                    ? 'bg-gradient-to-br from-[#FEF4DF] to-[#FDE68A] text-[#9A6310]'
                    : 'bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0]'
                }`}
              >
                {editingId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
              <div>
                <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                  {editingId ? `Edit ${form.code}` : 'Create New Coupon'}
                </h2>
                <p className="text-[11px] text-[#557494]">
                  {editingId
                    ? 'Changes sync immediately to Cart & Checkout'
                    : 'Works instantly at Cart & Checkout'}
                </p>
              </div>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="p-1.5 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[#557494] hover:text-[#0E2A47] transition-colors"
                aria-label="Cancel editing coupon"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Coupon Code */}
          <div>
            <label className="block font-bold text-[#0E2A47] mb-1">Coupon Code *</label>
            <input
              required
              disabled={Boolean(editingId)}
              type="text"
              value={form.code}
              onChange={(e) =>
                setForm({
                  ...form,
                  code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''),
                })
              }
              placeholder="e.g. FIRST15, RAGI20, ALLPACKS15"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold uppercase placeholder:font-normal placeholder:text-[#8CA3BA] disabled:opacity-65"
            />
          </div>

          {/* Coupon Type Grid */}
          <div className="space-y-2">
            <label className="block font-bold text-[#0E2A47]">Coupon Type *</label>
            <div className="grid grid-cols-2 gap-2">
              {COUPON_TYPES.map((t) => {
                const Icon = TYPE_ICONS[t.value];
                const selected = form.couponType === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setForm({ ...form, couponType: t.value })}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left transition-all ${
                      selected
                        ? 'bg-[#EBF5FE] border-[#1565C0] text-[#0E2A47] ring-1 ring-[#1565C0]/20 shadow-sm'
                        : 'bg-[#FAFCFF] border-[#DCEEFB] text-[#4A647E] hover:bg-[#F2F8FE] hover:border-[#CBE4FC]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        selected ? 'bg-[#1565C0] text-white' : 'bg-white text-[#1565C0] border border-[#DCEEFB]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-bold text-[11px] leading-tight">{t.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#557494] flex items-start gap-1.5 px-1">
              <Info className="w-3.5 h-3.5 text-[#1565C0] flex-shrink-0 mt-0.5" />
              <span>{selectedTypeMeta.hint}</span>
            </p>
          </div>

          {/* Contextual Rule Controls */}
          {form.couponType === 'first_time_user' && (
            <div className="p-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-[11px] text-[#1E6B47] font-semibold leading-relaxed">
              Automatically verified against customer order history (email &amp; mobile number) at
              Cart &amp; Checkout. Returning customers cannot redeem this code.
            </div>
          )}

          {form.couponType === 'all_products' && (
            <div className="p-3 rounded-2xl bg-[#FEF4DF] border border-[#F1DDA8] text-[11px] text-[#9A6310] font-semibold leading-relaxed">
              Unlocks only when the customer adds all{' '}
              <span className="font-mono font-extrabold">{activeCatalogCount}</span> active
              in-stock products in your catalog. Automatically adjusts as you add new SKUs.
            </div>
          )}

          {form.couponType === 'selected_products' && (
            <div className="space-y-2 p-3.5 rounded-2xl bg-[#F7FBFF] border border-[#CBE4FC]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#0E2A47]">
                  Select Qualifying Products ({form.productIds.length}) *
                </span>
                <div className="flex items-center gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, productIds: products.map((p) => p.id) }))
                    }
                    className="font-bold text-[#1565C0] hover:underline"
                  >
                    Select All
                  </button>
                  {form.productIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, productIds: [] }))}
                      className="font-bold text-[#557494] hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-0.5">
                {products.length === 0 ? (
                  <p className="text-[11px] text-[#557494] py-2">Loading catalog products...</p>
                ) : (
                  products.map((prod) => {
                    const checked = form.productIds.includes(prod.id);
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => toggleProductSelection(prod.id)}
                        className={`w-full flex items-center justify-between gap-2.5 p-2 rounded-xl border text-left transition-colors ${
                          checked
                            ? 'bg-white border-[#1565C0] shadow-sm'
                            : 'bg-white/70 border-[#DCEEFB] hover:bg-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="relative w-8 h-8 rounded-lg overflow-hidden bg-[#F2F8FE] border border-[#DCEEFB] flex-shrink-0">
                            <Image
                              src={prod.primaryImage}
                              alt={prod.name}
                              fill
                              unoptimized={prod.primaryImage.startsWith('data:')}
                              sizes="32px"
                              className="object-cover"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-bold text-[#0E2A47] truncate">
                              {prod.name}
                            </span>
                            <span className="block text-[10px] font-mono text-[#557494]">
                              ₹{prod.mrp} · {prod.category}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#1565C0] border-[#1565C0] text-white'
                              : 'bg-white border-[#CBE4FC]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <p className="text-[10px] text-[#557494]">
                Discount applies specifically to the selected items in the customer&apos;s cart.
              </p>
            </div>
          )}

          {form.couponType === 'category' && (
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Target Category *</label>
              <select
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold ${
                  form.category ? 'text-[#0E2A47]' : 'text-[#8CA3BA]'
                }`}
              >
                <option value="" disabled>
                  Select category...
                </option>
                {availableCategories.map((c) => (
                  <option key={c} value={c} className="text-[#0E2A47]">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}

          {form.couponType === 'min_quantity' && (
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">
                Minimum Packs Required *
              </label>
              <input
                required
                type="number"
                min={2}
                max={100}
                value={form.minQuantity}
                onChange={(e) => setForm({ ...form, minQuantity: e.target.value })}
                placeholder="e.g. 4"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
              />
            </div>
          )}

          {/* Discount Mode Toggle */}
          <div className="space-y-2">
            <label className="block font-bold text-[#0E2A47]">Discount Style</label>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2F8FE] border border-[#DCEEFB]">
              <button
                type="button"
                onClick={() => setForm({ ...form, discountType: 'percent' })}
                className={`py-2 rounded-lg text-xs font-extrabold transition-colors ${
                  form.discountType === 'percent'
                    ? 'bg-[#1565C0] text-white shadow-sm'
                    : 'text-[#4A647E] hover:text-[#0E2A47]'
                }`}
              >
                % Percentage OFF
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, discountType: 'flat' })}
                className={`py-2 rounded-lg text-xs font-extrabold transition-colors ${
                  form.discountType === 'flat'
                    ? 'bg-[#1565C0] text-white shadow-sm'
                    : 'text-[#4A647E] hover:text-[#0E2A47]'
                }`}
              >
                ₹ Flat Amount OFF
              </button>
            </div>
          </div>

          {/* Discount Value + Min Order */}
          <div className="grid grid-cols-2 gap-3">
            {form.discountType === 'percent' ? (
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Discount (%) *</label>
                <input
                  required
                  type="number"
                  min={1}
                  max={80}
                  value={form.percentOff}
                  onChange={(e) => setForm({ ...form, percentOff: e.target.value })}
                  placeholder="e.g. 15"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
                />
              </div>
            ) : (
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Flat Off (₹) *</label>
                <input
                  required
                  type="number"
                  min={1}
                  max={10000}
                  value={form.flatAmount}
                  onChange={(e) => setForm({ ...form, flatAmount: e.target.value })}
                  placeholder="e.g. 100"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
                />
              </div>
            )}

            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Min Order (₹)</label>
              <input
                type="number"
                min={0}
                value={form.minSubtotal}
                onChange={(e) => setForm({ ...form, minSubtotal: e.target.value })}
                placeholder="0 = No min"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
              />
            </div>
          </div>

          {form.discountType === 'percent' && (
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">
                Max Discount Cap (₹ — Optional)
              </label>
              <input
                type="number"
                min={1}
                value={form.maxDiscount}
                onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                placeholder="No cap"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
              />
            </div>
          )}

          {/* Optional Expiry & Usage Cap */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Expiry Date (Optional)</label>
              <input
                type="date"
                value={form.expiresAt}
                onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono text-[#0E2A47]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Max Uses (Optional)</label>
              <input
                type="number"
                min={1}
                value={form.maxUses}
                onChange={(e) => setForm({ ...form, maxUses: e.target.value })}
                placeholder="Unlimited"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-[#0E2A47] mb-1">Description (Optional)</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Auto-generated from rules if left blank"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
            />
          </div>

          {error && (
            <p className="font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3 py-2 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2 pt-1">
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-4 py-3 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[#1565C0] text-xs font-bold transition-colors"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold transition-colors"
            >
              {submitting
                ? editingId
                  ? 'Saving...'
                  : 'Creating...'
                : editingId
                ? 'Save Coupon Changes'
                : 'Create Promo Code'}
            </button>
          </div>
        </form>

        {/* Right: Filter Bar + Perforated Promo Ticket Cards */}
        <div className="lg:col-span-7 space-y-4">
          {/* Coupon Type Filter Bar */}
          <div className="bg-white rounded-3xl p-3.5 border border-[#DCEEFB] flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors ${
                typeFilter === 'all'
                  ? 'bg-[#1565C0] text-white'
                  : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
              }`}
            >
              All ({coupons.length})
            </button>
            {COUPON_TYPES.map((t) => {
              const count = coupons.filter((c) => (c.couponType || 'all_orders') === t.value).length;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTypeFilter(t.value)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors ${
                    typeFilter === t.value
                      ? 'bg-[#1565C0] text-white'
                      : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
                  }`}
                >
                  {t.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {loading && coupons.length === 0 && (
            <>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-32 rounded-3xl bg-white border border-[#D9E8F7] animate-pulse"
                />
              ))}
            </>
          )}

          {!loading && filteredCoupons.length === 0 && (
            <div className="bg-white rounded-3xl p-10 border border-[#DCEEFB] text-center space-y-1.5">
              <p className="text-sm font-extrabold text-[#0E2A47]">
                No coupons in this category yet
              </p>
              <p className="text-xs text-[#557494]">
                Use the form on the left to create a{' '}
                {typeFilter === 'all' ? 'new promo code' : `${getCouponTypeMeta(typeFilter).label} coupon`}.
              </p>
            </div>
          )}

          {filteredCoupons.map((cpn) => {
            const cType: CouponType = cpn.couponType || 'all_orders';
            const TypeIcon = TYPE_ICONS[cType];
            const typeMeta = getCouponTypeMeta(cType);
            const disc = formatCouponShortDiscount(cpn);
            const expired = isCouponExpired(cpn.expiresAt);
            const maxedOut = isCouponLimitReached(cpn);
            const effectivelyLive = cpn.active && !expired && !maxedOut;
            const selectedNames = (cpn.productIds || []).map(
              (id) => productNameMap.get(id) || id
            );

            return (
              <div
                key={cpn.id}
                className={`bg-white rounded-3xl border shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(21,101,192,0.22)] transition-all overflow-hidden flex flex-col sm:flex-row ${
                  editingId === cpn.id
                    ? 'border-[#D97706] ring-2 ring-[#FDE68A]'
                    : effectivelyLive
                    ? 'border-[#CBE4FC]'
                    : 'border-[#E2E8F0] opacity-80'
                }`}
              >
                {/* Left Discount Ticket Stub */}
                <div
                  className={`sm:w-36 p-5 flex flex-row sm:flex-col items-center justify-between sm:justify-center text-center border-b sm:border-b-0 sm:border-r border-dashed ${
                    effectivelyLive
                      ? 'bg-gradient-to-br from-[#0E3F8A] to-[#1D74D6] text-white border-white/30'
                      : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                  }`}
                >
                  <div>
                    <span className="font-mono text-2xl sm:text-3xl font-extrabold leading-none block">
                      {disc.headline}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-85 block mt-1">
                      {disc.sub}
                    </span>
                  </div>
                  <span
                    className={`sm:mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      effectivelyLive ? 'bg-white/20 text-[#FEF4DF]' : 'bg-white text-[#64748B]'
                    }`}
                  >
                    {cpn.minSubtotal > 0 ? `Min ₹${cpn.minSubtotal}` : 'No Min'}
                  </span>
                </div>

                {/* Right Ticket Details & Actions */}
                <div className="flex-1 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0 flex-1 space-y-1.5">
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
                          expired
                            ? 'bg-[#FFF1F2] text-[#B42318]'
                            : maxedOut
                            ? 'bg-[#FFF7ED] text-[#C2410C]'
                            : cpn.active
                            ? 'bg-[#ECF9F2] text-[#1E6B47]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            expired
                              ? 'bg-[#DC2626]'
                              : maxedOut
                              ? 'bg-[#EA580C]'
                              : cpn.active
                              ? 'bg-[#2E9E52]'
                              : 'bg-slate-400'
                          }`}
                        />
                        {expired
                          ? 'Expired'
                          : maxedOut
                          ? 'Limit Reached'
                          : cpn.active
                          ? 'Live'
                          : 'Paused'}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${TYPE_BADGE_STYLES[cType]}`}
                      >
                        <TypeIcon className="w-3 h-3" />
                        <span>
                          {cType === 'category' && cpn.category
                            ? cpn.category
                            : cType === 'min_quantity' && cpn.minQuantity
                            ? `${cpn.minQuantity}+ Packs`
                            : typeMeta.label}
                        </span>
                      </span>
                    </div>

                    <p className="text-xs text-[#557494]">{cpn.description}</p>

                    {/* Qualifying Product Chips (for Selected Products coupons) */}
                    {cType === 'selected_products' && selectedNames.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {selectedNames.map((name) => (
                          <span
                            key={name}
                            className="px-2 py-0.5 rounded-md bg-[#F4FAFF] border border-[#DCEEFB] text-[10px] font-semibold text-[#2B4C6F]"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Meta Strip: Redemptions, Cap, Expiry */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-[11px] font-mono">
                      <span className="text-[#1565C0] font-bold">
                        {cpn.maxUses
                          ? `${cpn.usageCount} / ${cpn.maxUses} redemptions`
                          : `${cpn.usageCount} ${cpn.usageCount === 1 ? 'redemption' : 'redemptions'}`}
                      </span>
                      {cpn.discountType === 'percent' && cpn.maxDiscount && (
                        <span className="text-[#557494]">· Max ₹{cpn.maxDiscount} off</span>
                      )}
                      {cpn.expiresAt && (
                        <span
                          className={`inline-flex items-center gap-1 ${
                            expired ? 'text-[#B42318] font-bold' : 'text-[#557494]'
                          }`}
                        >
                          <CalendarClock className="w-3 h-3" />
                          {expired ? `Expired ${cpn.expiresAt}` : `Valid till ${cpn.expiresAt}`}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEditCoupon(cpn)}
                      aria-label={`Edit ${cpn.code}`}
                      className="p-2 rounded-full bg-[#F4FAFF] hover:bg-[#1565C0] text-[#1565C0] hover:text-white border border-[#CBE4FC] transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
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
            );
          })}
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
          deleteTarget &&
          (() => {
            const disc = formatCouponShortDiscount(deleteTarget);
            const meta = getCouponTypeMeta(deleteTarget.couponType);
            return (
              <div className="rounded-2xl border border-[#CBE4FC] overflow-hidden flex items-stretch max-w-xs mx-auto bg-white shadow-sm">
                <div
                  className={`px-3.5 py-2.5 flex flex-col items-center justify-center border-r border-dashed ${
                    deleteTarget.active
                      ? 'bg-gradient-to-br from-[#0E3F8A] to-[#1D74D6] text-white border-white/30'
                      : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                  }`}
                >
                  <span className="font-mono text-base font-extrabold leading-none">
                    {disc.headline}
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-85 mt-0.5">
                    {disc.sub}
                  </span>
                </div>
                <div className="flex-1 px-3.5 py-2.5 bg-[#F7FBFF] text-left min-w-0 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold text-[#0E2A47] truncate">
                    <Tag className="w-3 h-3 text-[#1565C0] flex-shrink-0" />
                    <span className="truncate">{deleteTarget.code}</span>
                  </span>
                  <span className="text-[10px] font-semibold text-[#1565C0] mt-0.5">
                    {meta.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#557494]">
                    {deleteTarget.minSubtotal > 0 ? `Min ₹${deleteTarget.minSubtotal}` : 'No Min'}{' '}
                    · {deleteTarget.usageCount}{' '}
                    {deleteTarget.usageCount === 1 ? 'redemption' : 'redemptions'}
                  </span>
                </div>
              </div>
            );
          })()
        }
      />
    </AdminLayout>
  );
}
