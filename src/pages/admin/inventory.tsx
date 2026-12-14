import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { ManagedProduct } from '../../types/admin';
import {
  Plus,
  Pencil,
  Check,
  AlertTriangle,
  X,
  RefreshCw,
  Trash2,
  Upload,
  CalendarClock,
  ImageIcon,
} from 'lucide-react';

const CATEGORY_PRESETS = [
  'Health Drink Mix',
  'Porridge & Health Mix',
  'Nutri Bars',
  'Crunchy Snacks',
];

function getDaysUntil(dateStr?: string): number | null {
  if (!dateStr) return null;
  const ms = new Date(`${dateStr}T23:59:59Z`).getTime();
  if (Number.isNaN(ms)) return null;
  return Math.ceil((ms - Date.now()) / (1000 * 60 * 60 * 24));
}

function createEmptyProductForm() {
  return {
    name: '',
    category: '',
    netQty: '',
    mrp: '',
    stockUnits: '',
    lowStockThreshold: '',
    batchNo: '',
    mfdDate: '',
    expiryDate: '',
    shortDescription: '',
    rawIngredientsText: '',
    preparationText: '',
    primaryImage: '',
    backImage: '',
    energyKcal: '',
    proteinG: '',
    dietaryFibreG: '',
    carbsG: '',
  };
}

interface EditProductDraft extends ManagedProduct {
  backImage: string;
  preparationText: string;
}

export default function AdminInventoryPage() {
  const router = useRouter();
  const [products, setProducts] = useState<ManagedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<EditProductDraft | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newForm, setNewForm] = useState(createEmptyProductForm);

  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ManagedProduct | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const onExternalUpdate = () => fetchProducts();
    window.addEventListener('nutrielan:inventory-updated', onExternalUpdate);
    return () => window.removeEventListener('nutrielan:inventory-updated', onExternalUpdate);
  }, [fetchProducts]);

  const openAddModal = useCallback(() => {
    setNewForm(createEmptyProductForm());
    setModalError(null);
    setShowAddModal(true);
  }, []);

  useEffect(() => {
    if (router.query.new === '1') {
      openAddModal();
    }
  }, [router.query.new, openAddModal]);

  const notifyBellRefresh = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
    }
  };

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const lowStockItems = useMemo(
    () => products.filter((p) => p.stockUnits <= p.lowStockThreshold),
    [products]
  );

  const expiringItems = useMemo(
    () =>
      products.filter((p) => {
        const days = getDaysUntil(p.expiryDate);
        return days !== null && days <= 30;
      }),
    [products]
  );

  const uploadProductImage = async (
    file: File,
    slotKey: string,
    onSuccess: (dataUrl: string) => void
  ) => {
    if (!file.type.startsWith('image/')) {
      setModalError('Please choose a JPG, PNG, or WebP product image.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setModalError('Image must be smaller than 6 MB.');
      return;
    }
    setUploadingSlot(slotKey);
    setModalError(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl, maxWidth: 720 }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setModalError(data.error || 'Image optimization failed.');
        return;
      }
      onSuccess(data.url);
    } catch {
      setModalError('Could not upload image. Please try another photo.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleQuickStock = async (id: string, stockDelta: number) => {
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stockDelta }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === id ? data.product : p)));
      notifyBellRefresh();
      showNotice(`Stock updated for ${data.product.name}: ${data.product.stockUnits} packs.`);
    }
  };

  const handleToggleInStock = async (prod: ManagedProduct) => {
    const res = await fetch(`/api/admin/products/${prod.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inStock: !prod.inStock }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((p) => (p.id === prod.id ? data.product : p)));
      notifyBellRefresh();
      showNotice(
        `${data.product.name} marked ${data.product.inStock ? 'In Stock' : 'Out of Stock'}.`
      );
    }
  };

  const openEditModal = (prod: ManagedProduct) => {
    setModalError(null);
    setEditing({
      ...prod,
      backImage: prod.galleryImages?.[1] || '',
      preparationText: (prod.preparation || []).join('\n'),
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSubmitting(true);
    setModalError(null);
    try {
      const res = await fetch(`/api/admin/products/${editing.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editing.name,
          category: editing.category,
          netQty: editing.netQty,
          mrp: Number(editing.mrp),
          stockUnits: Number(editing.stockUnits),
          lowStockThreshold: Number(editing.lowStockThreshold),
          batchNo: editing.batchNo,
          mfdDate: editing.mfdDate || '',
          expiryDate: editing.expiryDate || '',
          shortDescription: editing.shortDescription,
          rawIngredientsText: editing.rawIngredientsText,
          primaryImage: editing.primaryImage,
          backImage: editing.backImage,
          preparationText: editing.preparationText,
          nutrition: {
            energyKcal: Number(editing.nutrition.energyKcal) || 0,
            proteinG: Number(editing.nutrition.proteinG) || 0,
            dietaryFibreG: Number(editing.nutrition.dietaryFibreG) || 0,
            carbsG: Number(editing.nutrition.carbsG) || 0,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setModalError(data.error || 'Could not update product.');
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? data.product : p)));
      setEditing(null);
      notifyBellRefresh();
      showNotice(`Saved changes for ${data.product.name} — synced to live store!`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.primaryImage) {
      setModalError('Please upload a Front Pack Photo before publishing.');
      return;
    }
    setSubmitting(true);
    setModalError(null);
    const parseOptionalNumber = (val: string) =>
      val.trim() === '' ? undefined : Number(val);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newForm.name,
          category: newForm.category,
          netQty: newForm.netQty,
          mrp: Number(newForm.mrp),
          stockUnits: newForm.stockUnits.trim() === '' ? 0 : Number(newForm.stockUnits),
          lowStockThreshold: parseOptionalNumber(newForm.lowStockThreshold),
          batchNo: newForm.batchNo,
          mfdDate: newForm.mfdDate,
          expiryDate: newForm.expiryDate,
          shortDescription: newForm.shortDescription,
          rawIngredientsText: newForm.rawIngredientsText,
          preparationText: newForm.preparationText,
          primaryImage: newForm.primaryImage,
          backImage: newForm.backImage,
          energyKcal: parseOptionalNumber(newForm.energyKcal),
          proteinG: parseOptionalNumber(newForm.proteinG),
          dietaryFibreG: parseOptionalNumber(newForm.dietaryFibreG),
          carbsG: parseOptionalNumber(newForm.carbsG),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setModalError(data.error || 'Could not create product.');
        return;
      }
      setProducts((prev) => [...prev, data.product]);
      setShowAddModal(false);
      notifyBellRefresh();
      setNewForm(createEmptyProductForm());
      showNotice(`Added "${data.product.name}" to your live Nutri Elan Foods catalog!`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = (prod: ManagedProduct) => {
    setDeleteTarget(prod);
    setDeleteError(null);
    setConfirmOpen(true);
  };

  const confirmDeleteProduct = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.error || 'Could not remove product. Please try again.');
        return;
      }
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      notifyBellRefresh();
      setConfirmOpen(false);
      showNotice(`Removed "${deleteTarget.name}".`);
    } catch {
      setDeleteError('Network error while removing product. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Products, Stock & Batches"
      subtitle="Upload pack photos, monitor low-stock & expiry alerts, and add new powder health drink mixes"
      actions={
        <>
          <button
            type="button"
            onClick={fetchProducts}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product / Health Mix</span>
          </button>
        </>
      }
    >
      {toast && (
        <div className="px-4 py-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs font-bold text-[#1E6B47] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2E9E52]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Catalog Stock Health Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative bg-white rounded-3xl p-5 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494]">
            Active Catalog SKUs
          </span>
          <div className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47] mt-1">
            {products.length} Products
          </div>
          <p className="text-[11px] text-[#557494] mt-0.5">
            {products.filter((p) => p.inStock).length} live in stock on storefront
          </p>
        </div>

        <div className="relative bg-white rounded-3xl p-5 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494]">
            Total Warehouse Packs
          </span>
          <div className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47] mt-1">
            {products.reduce((s, p) => s + p.stockUnits, 0).toLocaleString('en-IN')} Units
          </div>
          <p className="text-[11px] text-[#1E6B47] font-semibold mt-0.5">
            Ready across Bengaluru small-batch shelves
          </p>
        </div>

        <div className="relative bg-white rounded-3xl p-5 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] overflow-hidden">
          <span
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
              lowStockItems.length + expiringItems.length > 0
                ? 'from-[#DC2626] to-[#F59E0B]'
                : 'from-[#1E8E4A] to-[#4ADE80]'
            }`}
          />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494]">
            Stock &amp; Expiry Alerts
          </span>
          <div className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47] mt-1">
            {lowStockItems.length + expiringItems.length} Alerts
          </div>
          <p
            className={`text-[11px] font-semibold mt-0.5 ${
              lowStockItems.length + expiringItems.length > 0
                ? 'text-[#C2410C]'
                : 'text-[#1E6B47]'
            }`}
          >
            {lowStockItems.length} low-stock · {expiringItems.length} expiry watch
          </p>
        </div>
      </div>

      {/* Low-Stock & Batch Expiry Alert Center Banner */}
      {(lowStockItems.length > 0 || expiringItems.length > 0) && (
        <div className="rounded-3xl bg-gradient-to-r from-[#FFF7ED] via-[#FFFBEB] to-[#FFF5F5] border border-[#FDBA74] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-[#DC2626] text-white flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-sans text-sm sm:text-base font-extrabold text-[#7C2D12]">
                  Kitchen Attention Needed:{' '}
                  {lowStockItems.length > 0 && `${lowStockItems.length} Low-Stock SKU`}
                  {lowStockItems.length > 0 && expiringItems.length > 0 && ' · '}
                  {expiringItems.length > 0 && `${expiringItems.length} Batch Expiry Watch`}
                </h2>
                <p className="text-xs text-[#9A3412] mt-0.5">
                  Automatic stock monitoring detected low or expiring packs — restock in one click
                  below or update batch dates.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {lowStockItems.map((p) => (
              <div
                key={`low-${p.id}`}
                className="bg-white/95 rounded-2xl px-3.5 py-2.5 border border-[#FED7AA] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#0E2A47] truncate">{p.name}</p>
                  <p className="text-[11px] font-mono text-[#B42318] font-bold">
                    {p.stockUnits <= 0
                      ? 'OUT OF STOCK'
                      : `${p.stockUnits} packs left (Min ${p.lowStockThreshold})`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickStock(p.id, 50)}
                  className="px-3 py-1.5 rounded-xl bg-[#2E9E52] hover:bg-[#1E7E3D] text-white text-[11px] font-extrabold flex-shrink-0"
                >
                  +50 Restock
                </button>
              </div>
            ))}

            {expiringItems.map((p) => {
              const d = getDaysUntil(p.expiryDate);
              return (
                <div
                  key={`exp-${p.id}`}
                  className="bg-white/95 rounded-2xl px-3.5 py-2.5 border border-[#FECACA] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#0E2A47] truncate">{p.name}</p>
                    <p className="text-[11px] font-mono text-[#C2410C] font-bold">
                      {d !== null && d <= 0
                        ? `Expired ${p.expiryDate}`
                        : `Best Before in ${d}d (${p.expiryDate})`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openEditModal(p)}
                    className="px-3 py-1.5 rounded-xl bg-[#EBF5FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-[11px] font-bold flex-shrink-0 transition-colors"
                  >
                    New Batch
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Product Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {products.map((prod) => {
          const isLow = prod.stockUnits <= prod.lowStockThreshold;
          const isOut = prod.stockUnits <= 0;
          const daysLeft = getDaysUntil(prod.expiryDate);
          const isExpiring = daysLeft !== null && daysLeft <= 30;
          const isDataImg = prod.primaryImage.startsWith('data:');

          const stockBarPct = Math.min(
            100,
            Math.round((prod.stockUnits / Math.max(1, prod.lowStockThreshold * 3)) * 100)
          );

          return (
            <div
              key={prod.id}
              className={`bg-white rounded-3xl p-5 border shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] hover:shadow-[0_20px_42px_-18px_rgba(21,101,192,0.22)] hover:-translate-y-0.5 transition-all space-y-4 ${
                isOut
                  ? 'border-[#FCA5A5]'
                  : isLow
                  ? 'border-[#FDBA74]'
                  : 'border-[#D9E8F7]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#F4FAFF] border border-[#DCEEFB] flex-shrink-0">
                  <Image
                    src={prod.primaryImage}
                    alt={prod.name}
                    fill
                    unoptimized={isDataImg}
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#1565C0] block">
                        {prod.category}
                        {prod.netQty ? ` · ${prod.netQty}` : ''}
                      </span>
                      <h2 className="font-sans text-base font-extrabold text-[#0E2A47] truncate">
                        {prod.name}
                      </h2>
                    </div>
                    <span className="font-mono text-lg font-extrabold text-[#1565C0] flex-shrink-0">
                      ₹{prod.mrp}
                    </span>
                  </div>
                  <p className="text-xs text-[#557494] line-clamp-2">{prod.shortDescription}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded-md bg-[#F4FAFF] text-[#4A647E] border border-[#DCEEFB]">
                      Batch {prod.batchNo}
                    </span>
                    {prod.expiryDate && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold ${
                          daysLeft !== null && daysLeft <= 0
                            ? 'bg-[#FFF1F2] text-[#B42318] border-[#FECACA]'
                            : isExpiring
                            ? 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]'
                            : 'bg-[#F8FAFC] text-[#4A647E] border-[#E2E8F0]'
                        }`}
                      >
                        <CalendarClock className="w-3 h-3" />
                        <span>
                          Exp {prod.expiryDate}
                          {daysLeft !== null && daysLeft <= 30 && daysLeft > 0
                            ? ` (${daysLeft}d)`
                            : ''}
                        </span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleToggleInStock(prod)}
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        prod.inStock
                          ? 'bg-[#ECF9F2] text-[#1E6B47]'
                          : 'bg-[#FFF1F2] text-[#B42318]'
                      }`}
                    >
                      {prod.inStock ? 'Active · In Stock' : 'Paused · Out of Stock'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Visual Stock Health Gauge */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#557494]">Stock Capacity Level</span>
                  <span
                    className={`font-mono font-extrabold ${
                      isOut ? 'text-[#B42318]' : isLow ? 'text-[#C2410C]' : 'text-[#1E6B47]'
                    }`}
                  >
                    {prod.stockUnits} / {prod.lowStockThreshold * 3} target
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#EDF4FC] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOut
                        ? 'bg-[#DC2626]'
                        : isLow
                        ? 'bg-gradient-to-r from-[#EA580C] to-[#F59E0B]'
                        : 'bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]'
                    }`}
                    style={{ width: `${Math.max(prod.stockUnits > 0 ? 8 : 0, stockBarPct)}%` }}
                  />
                </div>
              </div>

              {/* Live Stock Stepper & Actions */}
              <div className="pt-3 border-t border-[#EFF6FC] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-extrabold ${
                      isOut
                        ? 'bg-[#FFF1F2] text-[#B42318] border border-[#FECACA]'
                        : isLow
                        ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]'
                        : 'bg-[#ECF9F2] text-[#1E6B47] border border-[#BBE5CE]'
                    }`}
                  >
                    {isLow && <AlertTriangle className="w-3.5 h-3.5" />}
                    <span>
                      {prod.stockUnits} packs{' '}
                      {isLow && `(Min ${prod.lowStockThreshold})`}
                    </span>
                  </span>

                  <div className="inline-flex items-center gap-1">
                    {[-10, 10, 50].map((delta) => (
                      <button
                        key={delta}
                        type="button"
                        onClick={() => handleQuickStock(prod.id, delta)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-colors ${
                          delta < 0
                            ? 'bg-[#F4FAFF] hover:bg-[#E3F1FD] text-[#2B4C6F]'
                            : 'bg-[#1565C0] hover:bg-[#0C458F] text-white'
                        }`}
                      >
                        {delta > 0 ? `+${delta}` : delta}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(prod)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EBF5FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-xs font-bold transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(prod)}
                    aria-label={`Delete ${prod.name}`}
                    className="p-1.5 rounded-full text-[#8CA3BA] hover:text-[#B42318] hover:bg-[#FFF1F2] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Product / Powder Health Drink Mix Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0A2652]/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <form
            autoComplete="off"
            onSubmit={handleCreateProduct}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl p-6 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#EBF4FC] pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#1565C0]">
                  New SKU
                </span>
                <h2 className="font-sans text-lg font-extrabold text-[#0E2A47]">
                  Add Product / Powder Health Drink Mix
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-full bg-[#F2F8FE] text-[#1565C0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Product Pack Photo Uploads */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#CBE4FC] flex-shrink-0 flex items-center justify-center text-[#8CA3BA]">
                  {newForm.primaryImage ? (
                    <Image
                      src={newForm.primaryImage}
                      alt="Front pack preview"
                      fill
                      unoptimized={newForm.primaryImage.startsWith('data:')}
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-6 h-6" />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="block font-bold text-[#0E2A47]">Front Pack Photo *</span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>
                      {uploadingSlot === 'new-front'
                        ? 'Optimizing...'
                        : newForm.primaryImage
                        ? 'Replace Photo'
                        : 'Upload Photo'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadProductImage(f, 'new-front', (url) => {
                            setNewForm((prev) => ({ ...prev, primaryImage: url }));
                            setModalError(null);
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#CBE4FC] flex-shrink-0 flex items-center justify-center text-[#8CA3BA]">
                  {newForm.backImage ? (
                    <Image
                      src={newForm.backImage}
                      alt="Back label preview"
                      fill
                      unoptimized={newForm.backImage.startsWith('data:')}
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-6 h-6" />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="block font-bold text-[#0E2A47]">
                    Back Nutrition Label (Optional)
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#EBF5FE] border border-[#CBE4FC] text-[#1565C0] font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>{uploadingSlot === 'new-back' ? 'Optimizing...' : 'Upload Label'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadProductImage(f, 'new-back', (url) =>
                            setNewForm((prev) => ({ ...prev, backImage: url }))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Product Name *</label>
                <input
                  required
                  type="text"
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  placeholder="e.g. Sprouted Ragi Malt Health Drink Mix"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Category *</label>
                <select
                  required
                  value={newForm.category}
                  onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
                  className={`w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold ${
                    newForm.category ? 'text-[#0E2A47]' : 'text-[#8CA3BA]'
                  }`}
                >
                  <option value="" disabled>
                    Select category...
                  </option>
                  {CATEGORY_PRESETS.map((c) => (
                    <option key={c} value={c} className="text-[#0E2A47]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Net Weight</label>
                <input
                  type="text"
                  value={newForm.netQty}
                  onChange={(e) => setNewForm({ ...newForm, netQty: e.target.value })}
                  placeholder="e.g. 200 g"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">MRP (₹) *</label>
                <input
                  required
                  type="number"
                  min={1}
                  value={newForm.mrp}
                  onChange={(e) => setNewForm({ ...newForm, mrp: e.target.value })}
                  placeholder="e.g. 195"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Opening Stock / Low-Stock Alert At
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={0}
                    value={newForm.stockUnits}
                    onChange={(e) => setNewForm({ ...newForm, stockUnits: e.target.value })}
                    placeholder="Opening stock"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold placeholder:font-normal placeholder:text-[#8CA3BA]"
                  />
                  <input
                    type="number"
                    min={5}
                    value={newForm.lowStockThreshold}
                    onChange={(e) => setNewForm({ ...newForm, lowStockThreshold: e.target.value })}
                    placeholder="Alert min"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Batch Number</label>
                <input
                  type="text"
                  value={newForm.batchNo}
                  onChange={(e) => setNewForm({ ...newForm, batchNo: e.target.value })}
                  placeholder="e.g. NE-2612-01"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">MFD Date</label>
                  <input
                    type="date"
                    value={newForm.mfdDate}
                    onChange={(e) => setNewForm({ ...newForm, mfdDate: e.target.value })}
                    className="w-full px-2.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">Best Before</label>
                  <input
                    type="date"
                    value={newForm.expiryDate}
                    onChange={(e) => setNewForm({ ...newForm, expiryDate: e.target.value })}
                    className="w-full px-2.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={newForm.shortDescription}
                  onChange={(e) => setNewForm({ ...newForm, shortDescription: e.target.value })}
                  placeholder="Nourishing powder-based health drink mix made with sprouted ragi, roasted almonds & cardamom..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Ingredients List (comma separated)
                </label>
                <textarea
                  rows={2}
                  value={newForm.rawIngredientsText}
                  onChange={(e) => setNewForm({ ...newForm, rawIngredientsText: e.target.value })}
                  placeholder="Sprouted Ragi, Roasted Almonds, Cashews, Cardamom, Natural Jaggery..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Preparation Steps (1 step per line — optional)
                </label>
                <textarea
                  rows={3}
                  value={newForm.preparationText}
                  onChange={(e) => setNewForm({ ...newForm, preparationText: e.target.value })}
                  placeholder={'e.g.\nMix 2 tbsp (25g) in 200 ml warm milk or water.\nStir gently until smooth and serve.'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] placeholder:text-[#8CA3BA]"
                />
              </div>

              <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Energy (kcal)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={newForm.energyKcal}
                    onChange={(e) => setNewForm({ ...newForm, energyKcal: e.target.value })}
                    placeholder="e.g. 375"
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={newForm.proteinG}
                    onChange={(e) => setNewForm({ ...newForm, proteinG: e.target.value })}
                    placeholder="e.g. 11.5"
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Fibre (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={newForm.dietaryFibreG}
                    onChange={(e) => setNewForm({ ...newForm, dietaryFibreG: e.target.value })}
                    placeholder="e.g. 7.4"
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    value={newForm.carbsG}
                    onChange={(e) => setNewForm({ ...newForm, carbsG: e.target.value })}
                    placeholder="e.g. 68.0"
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono placeholder:text-[#8CA3BA]"
                  />
                </div>
              </div>
            </div>

            {modalError && (
              <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3.5 py-2 rounded-xl">
                {modalError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2.5 rounded-full bg-[#F2F8FE] text-[#1565C0] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || Boolean(uploadingSlot)}
                className="px-6 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold"
              >
                {submitting ? 'Creating...' : 'Create & Publish Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Existing Product Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-[#0A2652]/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl p-6 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#EBF4FC] pb-3">
              <h2 className="font-sans text-lg font-extrabold text-[#0E2A47]">
                Edit {editing.name}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-full bg-[#F2F8FE] text-[#1565C0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Edit Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#CBE4FC] flex-shrink-0">
                  <Image
                    src={editing.primaryImage}
                    alt="Front pack"
                    fill
                    unoptimized={editing.primaryImage.startsWith('data:')}
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-[#0E2A47]">Front Pack Image</span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>{uploadingSlot === 'edit-front' ? 'Uploading...' : 'Replace Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadProductImage(f, 'edit-front', (url) =>
                            setEditing((prev) => (prev ? { ...prev, primaryImage: url } : null))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] flex items-center gap-3">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#CBE4FC] flex-shrink-0 flex items-center justify-center text-[#8CA3BA]">
                  {editing.backImage ? (
                    <Image
                      src={editing.backImage}
                      alt="Back label"
                      fill
                      unoptimized={editing.backImage.startsWith('data:')}
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-6 h-6" />
                  )}
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-[#0E2A47]">Back Nutrition Label</span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#EBF5FE] border border-[#CBE4FC] text-[#1565C0] font-bold cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>{uploadingSlot === 'edit-back' ? 'Uploading...' : 'Upload Label'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadProductImage(f, 'edit-back', (url) =>
                            setEditing((prev) => (prev ? { ...prev, backImage: url } : null))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Product Name</label>
                <input
                  type="text"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">MRP (₹)</label>
                <input
                  type="number"
                  min={1}
                  value={editing.mrp}
                  onChange={(e) => setEditing({ ...editing, mrp: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Stock Units</label>
                <input
                  type="number"
                  min={0}
                  value={editing.stockUnits}
                  onChange={(e) => setEditing({ ...editing, stockUnits: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Batch Number</label>
                <input
                  type="text"
                  value={editing.batchNo}
                  onChange={(e) => setEditing({ ...editing, batchNo: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Low-Stock Alert At</label>
                <input
                  type="number"
                  min={5}
                  value={editing.lowStockThreshold}
                  onChange={(e) =>
                    setEditing({ ...editing, lowStockThreshold: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">MFD Date</label>
                <input
                  type="date"
                  value={editing.mfdDate || ''}
                  onChange={(e) => setEditing({ ...editing, mfdDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Best Before / Expiry</label>
                <input
                  type="date"
                  value={editing.expiryDate || ''}
                  onChange={(e) => setEditing({ ...editing, expiryDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Ingredients Declaration
                </label>
                <textarea
                  rows={2}
                  value={editing.rawIngredientsText}
                  onChange={(e) => setEditing({ ...editing, rawIngredientsText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Preparation Steps (1 step per line)
                </label>
                <textarea
                  rows={3}
                  value={editing.preparationText}
                  onChange={(e) => setEditing({ ...editing, preparationText: e.target.value })}
                  placeholder="Optional for powder health mixes..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
              </div>
              <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Energy (kcal)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editing.nutrition.energyKcal}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        nutrition: { ...editing.nutrition, energyKcal: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editing.nutrition.proteinG}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        nutrition: { ...editing.nutrition, proteinG: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Fibre (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editing.nutrition.dietaryFibreG}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        nutrition: {
                          ...editing.nutrition,
                          dietaryFibreG: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#557494] mb-1">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editing.nutrition.carbsG}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        nutrition: { ...editing.nutrition, carbsG: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
              </div>
            </div>

            {modalError && (
              <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3.5 py-2 rounded-xl">
                {modalError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 rounded-full bg-[#F2F8FE] text-[#1565C0] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || Boolean(uploadingSlot)}
                className="px-6 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold"
              >
                {submitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDeleteProduct}
        eyebrow="Nutri Elan Foods · Products & Stock"
        title={`Remove "${deleteTarget?.name ?? ''}"?`}
        description="This product will be removed from your live Nutri Elan Foods catalog and storefront immediately. This action cannot be undone."
        confirmLabel="Remove Product"
        loadingLabel="Removing..."
        loading={deleting}
        error={deleteError}
        preview={
          deleteTarget && (
            <div className="rounded-2xl border border-[#CBE4FC] bg-[#F7FBFF] p-3 flex items-center gap-3 max-w-xs mx-auto text-left">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#DCEEFB] flex-shrink-0">
                <Image
                  src={deleteTarget.primaryImage}
                  alt={deleteTarget.name}
                  fill
                  unoptimized={deleteTarget.primaryImage.startsWith('data:')}
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold text-[#0E2A47] truncate">
                  {deleteTarget.name}
                </p>
                <p className="text-[11px] font-mono text-[#557494] truncate">
                  ₹{deleteTarget.mrp} · {deleteTarget.netQty} · {deleteTarget.stockUnits} packs
                </p>
                <p className="text-[10px] font-mono text-[#1565C0] font-bold truncate">
                  Batch {deleteTarget.batchNo}
                </p>
              </div>
            </div>
          )
        }
      />
    </AdminLayout>
  );
}
