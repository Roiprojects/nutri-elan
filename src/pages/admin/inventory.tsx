import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ManagedProduct } from '../../types/admin';
import {
  Plus,
  Pencil,
  Check,
  AlertTriangle,
  X,
  RefreshCw,
  Trash2,
} from 'lucide-react';

const CATEGORY_PRESETS = [
  'Health Drink Mix',
  'Porridge & Health Mix',
  'Nutri Bars',
  'Crunchy Snacks',
];

export default function AdminInventoryPage() {
  const router = useRouter();
  const [products, setProducts] = useState<ManagedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<ManagedProduct | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newForm, setNewForm] = useState({
    name: '',
    category: 'Health Drink Mix',
    netQty: '200 g',
    mrp: '195',
    stockUnits: '120',
    batchNo: `NE-${new Date().toISOString().slice(2, 7).replace('-', '')}-05`,
    shortDescription: '',
    rawIngredientsText: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const fetchProducts = async () => {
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
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (router.query.new === '1') {
      setShowAddModal(true);
    }
  }, [router.query.new]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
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
      showNotice(`Stock updated for ${data.product.name}: ${data.product.stockUnits} units.`);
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
      showNotice(
        `${data.product.name} marked ${data.product.inStock ? 'In Stock' : 'Out of Stock'}.`
      );
    }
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
          shortDescription: editing.shortDescription,
          rawIngredientsText: editing.rawIngredientsText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setModalError(data.error || 'Could not update product.');
        return;
      }
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? data.product : p)));
      setEditing(null);
      showNotice(`Saved changes for ${data.product.name}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setModalError(null);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newForm.name,
          category: newForm.category,
          netQty: newForm.netQty,
          mrp: Number(newForm.mrp),
          stockUnits: Number(newForm.stockUnits),
          batchNo: newForm.batchNo,
          shortDescription: newForm.shortDescription,
          rawIngredientsText: newForm.rawIngredientsText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setModalError(data.error || 'Could not create product.');
        return;
      }
      setProducts((prev) => [...prev, data.product]);
      setShowAddModal(false);
      setNewForm({
        name: '',
        category: 'Health Drink Mix',
        netQty: '200 g',
        mrp: '195',
        stockUnits: '120',
        batchNo: `NE-${new Date().toISOString().slice(2, 7).replace('-', '')}-0${products.length + 2}`,
        shortDescription: '',
        rawIngredientsText: '',
      });
      showNotice(`Added "${data.product.name}" to your Nutri Elan Foods catalog!`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (prod: ManagedProduct) => {
    if (!window.confirm(`Remove "${prod.name}" from the backend catalog?`)) return;
    const res = await fetch(`/api/admin/products/${prod.id}`, { method: 'DELETE' });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== prod.id));
      showNotice(`Removed "${prod.name}".`);
    }
  };

  return (
    <AdminLayout
      title="Products, Stock & Batches"
      subtitle="Manage live pricing, batch numbers, warehouse counts, and add new powder health drink mixes"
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
            onClick={() => {
              setModalError(null);
              setShowAddModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold shadow-xs"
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

      {/* Product Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {products.map((prod) => {
          const isLow = prod.stockUnits <= prod.lowStockThreshold;
          return (
            <div
              key={prod.id}
              className="bg-white rounded-3xl p-5 border border-[#DCEEFB] shadow-2xs space-y-4"
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#F4FAFF] border border-[#DCEEFB] flex-shrink-0">
                  <Image
                    src={prod.primaryImage}
                    alt={prod.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#1565C0] block">
                        {prod.category} · {prod.netQty}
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
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded-md bg-[#F4FAFF] text-[#4A647E] border border-[#DCEEFB]">
                      Batch {prod.batchNo}
                    </span>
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

              {/* Live Stock Stepper & Actions */}
              <div className="pt-3 border-t border-[#EFF6FC] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-extrabold ${
                      isLow
                        ? 'bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]'
                        : 'bg-[#ECF9F2] text-[#1E6B47] border border-[#BBE5CE]'
                    }`}
                  >
                    {isLow && <AlertTriangle className="w-3.5 h-3.5" />}
                    <span>{prod.stockUnits} packs</span>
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
                    onClick={() => {
                      setModalError(null);
                      setEditing({ ...prod });
                    }}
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
          className="fixed inset-0 z-50 bg-[#0A2652]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleCreateProduct}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl p-6 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Product Name *</label>
                <input
                  required
                  type="text"
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  placeholder="e.g. Sprouted Ragi Malt Health Drink Mix"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Category</label>
                <select
                  value={newForm.category}
                  onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold"
                >
                  {CATEGORY_PRESETS.map((c) => (
                    <option key={c} value={c}>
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
                  placeholder="200 g"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">Opening Stock Units</label>
                <input
                  type="number"
                  min={0}
                  value={newForm.stockUnits}
                  onChange={(e) => setNewForm({ ...newForm, stockUnits: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Batch Number</label>
                <input
                  type="text"
                  value={newForm.batchNo}
                  onChange={(e) => setNewForm({ ...newForm, batchNo: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={newForm.shortDescription}
                  onChange={(e) => setNewForm({ ...newForm, shortDescription: e.target.value })}
                  placeholder="Nourishing powder-based health drink mix made with sprouted ragi, roasted almonds & cardamom..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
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
                disabled={submitting}
                className="px-6 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold"
              >
                {submitting ? 'Adding...' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Existing Product Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-[#0A2652]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl p-6 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto"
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
              <div className="sm:col-span-2">
                <label className="block font-bold text-[#0E2A47] mb-1">Ingredients Declaration</label>
                <textarea
                  rows={3}
                  value={editing.rawIngredientsText}
                  onChange={(e) => setEditing({ ...editing, rawIngredientsText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                />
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
                disabled={submitting}
                className="px-6 py-2.5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold"
              >
                {submitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}
