import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StoreOrder, OrderStatus, StoreSettings } from '../../types/admin';
import { printGstInvoice, printPackingSlip } from '../../lib/printOrderDocument';
import {
  Search,
  Download,
  Truck,
  X,
  Check,
  MessageCircle,
  RefreshCw,
  MapPin,
  Package,
  Send,
  FileText,
  Printer,
} from 'lucide-react';

const STATUS_OPTIONS: Array<{ value: OrderStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All Orders' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'packed', label: 'Packed' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const STATUS_BADGE: Record<OrderStatus, { pill: string; dot: string }> = {
  confirmed: { pill: 'bg-[#EBF5FE] text-[#1565C0] border-[#CBE4FC]', dot: 'bg-[#1565C0]' },
  preparing: { pill: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]', dot: 'bg-[#D97706]' },
  packed: { pill: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]', dot: 'bg-[#7C3AED]' },
  shipped: { pill: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]', dot: 'bg-[#0284C7]' },
  delivered: { pill: 'bg-[#ECF9F2] text-[#1E6B47] border-[#BBE5CE]', dot: 'bg-[#2E9E52]' },
  cancelled: { pill: 'bg-[#FFF1F2] text-[#B42318] border-[#FECACA]', dot: 'bg-[#DC2626]' },
};

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<StoreOrder | null>(null);
  const [saving, setSaving] = useState(false);
  const [shiprocketPushing, setShiprocketPushing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [editStatus, setEditStatus] = useState<OrderStatus>('confirmed');
  const [editPayment, setEditPayment] = useState<'paid' | 'cod_pending' | 'refunded'>('paid');
  const [editAwb, setEditAwb] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.settings) setStoreSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof router.query.status === 'string') {
      setStatusFilter(router.query.status);
    }
  }, [router.query.status]);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (statusFilter !== 'all') qs.set('status', statusFilter);
      if (search.trim()) qs.set('q', search.trim());
      const res = await fetch(`/api/admin/orders?${qs.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchOrders();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchOrders]);

  const openOrder = (ord: StoreOrder) => {
    setSelected(ord);
    setEditStatus(ord.status);
    setEditPayment(ord.paymentStatus);
    setEditAwb(ord.shiprocketAwb || '');
    setEditNotes(ord.adminNotes || '');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveOrder = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/orders/${selected.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          paymentStatus: editPayment,
          shiprocketAwb: editAwb,
          adminNotes: editNotes,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSelected(data.order);
        setOrders((prev) => prev.map((o) => (o.id === data.order.id ? data.order : o)));
        showToast(`Order ${data.order.id} updated.`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handlePushShiprocket = async () => {
    if (!selected) return;
    setShiprocketPushing(true);
    try {
      const res = await fetch(`/api/admin/orders/${selected.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'push_shiprocket' }),
      });
      if (res.ok) {
        const data = await res.json();
        setSelected(data.order);
        setEditStatus(data.order.status);
        setEditAwb(data.order.shiprocketAwb || '');
        setOrders((prev) => prev.map((o) => (o.id === data.order.id ? data.order : o)));
        showToast(
          data.shiprocketMode === 'live'
            ? `Pushed live to Shiprocket! AWB: ${data.order.shiprocketAwb}`
            : `Shiprocket AWB generated (test mode): ${data.order.shiprocketAwb}`
        );
      }
    } finally {
      setShiprocketPushing(false);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'Order ID',
      'Date',
      'Customer',
      'Phone',
      'Email',
      'City',
      'PIN',
      'Items',
      'Subtotal',
      'Discount',
      'Shipping',
      'Grand Total',
      'Payment',
      'Status',
      'AWB',
    ];
    const rows = orders.map((o) => [
      o.id,
      o.createdAt.slice(0, 16).replace('T', ' '),
      o.customerName,
      o.customerPhone,
      o.customerEmail,
      o.city,
      o.pincode,
      o.items.map((i) => `${i.name} x${i.quantity}`).join('; '),
      o.subtotal,
      o.discountAmount,
      o.shippingCharge,
      o.grandTotal,
      o.paymentMethod,
      o.status,
      o.shiprocketAwb || '',
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutri-elan-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const customerWhatsappUrl = (ord: StoreOrder) => {
    const digits = ord.customerPhone.replace(/\D/g, '');
    const phone = digits.length === 10 ? `91${digits}` : digits;
    const msg = `Hi ${ord.customerName}! Update from Nutri Elan Foods on your order ${ord.id} (₹${ord.grandTotal}): Status is now "${ord.status.toUpperCase()}"${
      ord.shiprocketAwb ? `. Shiprocket AWB Tracking: ${ord.shiprocketAwb}` : ''
    }. Thank you for choosing wholesome nutrition!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <AdminLayout
      title="Orders & Shiprocket Dispatch"
      subtitle="Track every order, update dispatch statuses, and push shipments to Shiprocket"
      actions={
        <>
          <button
            type="button"
            onClick={fetchOrders}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={orders.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-50 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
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

      {/* Quick Live Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Orders Shown',
            val: String(orders.length),
            accent: 'from-[#1565C0] to-[#4AA3F7]',
            sub: statusFilter === 'all' ? 'All statuses' : `Filter: ${statusFilter}`,
          },
          {
            label: 'Awaiting Dispatch',
            val: String(
              orders.filter(
                (o) =>
                  o.status === 'confirmed' || o.status === 'preparing' || o.status === 'packed'
              ).length
            ),
            accent: 'from-[#D97706] to-[#FBBF24]',
            sub: 'Ready for Shiprocket AWB',
          },
          {
            label: 'Shipped & Delivered',
            val: String(
              orders.filter((o) => o.status === 'shipped' || o.status === 'delivered').length
            ),
            accent: 'from-[#1E8E4A] to-[#4ADE80]',
            sub: 'Dispatched from Bengaluru',
          },
          {
            label: 'Total Value',
            val: `₹${orders
              .filter((o) => o.status !== 'cancelled')
              .reduce((s, o) => s + o.grandTotal, 0)
              .toLocaleString('en-IN')}`,
            accent: 'from-[#7C3AED] to-[#A78BFA]',
            sub: 'Active order volume',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="relative bg-white rounded-3xl p-4 sm:p-5 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] overflow-hidden"
          >
            <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${kpi.accent}`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494] block">
              {kpi.label}
            </span>
            <span className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47] mt-1 block">
              {kpi.val}
            </span>
            <span className="text-[11px] text-[#557494] block mt-0.5">{kpi.sub}</span>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.14)] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#1565C0] text-white'
                      : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD] hover:text-[#1565C0]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#557494] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID, name, PIN, AWB..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7FBFF] border border-[#CBE4FC] text-xs font-medium text-[#0E2A47] focus:bg-white focus:border-[#1565C0] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F4F9FE] border-b border-[#DCEEFB] text-[#4A647E] text-[11px] font-mono uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4 font-bold">Order ID</th>
                <th className="py-3.5 px-4 font-bold">Customer</th>
                <th className="py-3.5 px-4 font-bold">Destination</th>
                <th className="py-3.5 px-4 font-bold">Packs</th>
                <th className="py-3.5 px-4 font-bold">Total &amp; Ship</th>
                <th className="py-3.5 px-4 font-bold">AWB / Courier</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF6FC]">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#557494]">
                    {loading ? 'Loading orders...' : 'No orders match the current filter.'}
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr
                    key={ord.id}
                    onClick={() => openOrder(ord)}
                    className="hover:bg-[#F7FBFF] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-extrabold text-[#1565C0] block">
                        {ord.id}
                      </span>
                      <span className="text-[10px] text-[#557494]">
                        {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-[#0E2A47] block">{ord.customerName}</span>
                      <span className="font-mono text-[10px] text-[#557494]">
                        {ord.customerPhone}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#2B4C6F]">
                      <span className="block font-semibold">{ord.city}</span>
                      <span className="font-mono text-[10px] text-[#557494]">
                        PIN {ord.pincode}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-[210px]">
                      <span className="block text-[#0E2A47] truncate">
                        {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                      </span>
                      <span className="text-[10px] text-[#557494]">{ord.paymentMethod}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-extrabold text-[#0E2A47] block">
                        ₹{ord.grandTotal}
                      </span>
                      <span className="text-[10px] text-[#557494]">
                        Ship ₹{ord.shippingCharge}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {ord.shiprocketAwb ? (
                        <span className="font-mono text-[11px] font-bold text-[#1E6B47] bg-[#ECF9F2] px-2 py-0.5 rounded-md">
                          {ord.shiprocketAwb}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#8CA3BA]">Not dispatched</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold capitalize ${
                          STATUS_BADGE[ord.status].pill
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${STATUS_BADGE[ord.status].dot}`} />
                        <span>{ord.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          title="Print GST Invoice"
                          onClick={(e) => {
                            e.stopPropagation();
                            printGstInvoice(ord, storeSettings);
                          }}
                          className="p-1.5 rounded-full bg-[#F4FAFF] hover:bg-[#1565C0] text-[#1565C0] hover:text-white border border-[#DCEEFB] transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openOrder(ord);
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#EBF5FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-[11px] font-bold transition-colors"
                        >
                          Inspect
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-Over Order Fulfillment Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#06142B]/60 backdrop-blur-sm flex justify-end"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-gradient-to-r from-[#0A254D] to-[#1565C0] text-white px-6 py-5 flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#A8D4FC]">
                  Order Fulfillment Details
                </span>
                <h2 className="font-mono text-2xl font-extrabold text-white mt-0.5">
                  {selected.id}
                </h2>
                <p className="text-xs text-[#D6EBFE]">
                  Placed {new Date(selected.createdAt).toLocaleString('en-IN')} · {selected.occasion}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-6">

            {/* Customer & Delivery Address */}
            <div className="rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#0E2A47] text-sm">
                  {selected.customerName}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#CBE4FC] font-mono text-[10px] font-bold text-[#1565C0]">
                  {selected.addressType}
                </span>
              </div>
              <p className="text-[#4A647E] font-mono">
                {selected.customerPhone} · {selected.customerEmail}
              </p>
              <p className="text-[#2B4C6F] flex items-start gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#1565C0] mt-0.5 flex-shrink-0" />
                <span>
                  {selected.address}, {selected.city}, {selected.state} –{' '}
                  <strong className="font-mono">{selected.pincode}</strong>
                </span>
              </p>
              {selected.kitchenNote && (
                <p className="mt-2 p-2.5 rounded-xl bg-[#FFFDF5] border border-[#EFE2C6] text-[#7B5A20] italic">
                  Kitchen Note: &ldquo;{selected.kitchenNote}&rdquo;
                </p>
              )}
            </div>

            {/* Packed Line Items */}
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494]">
                <Package className="w-3.5 h-3.5 text-[#1565C0]" />
                <span>Ordered Packs (~{selected.parcelWeightKg.toFixed(2)} kg)</span>
              </span>
              <div className="rounded-2xl border border-[#DCEEFB] divide-y divide-[#EFF6FC]">
                {selected.items.map((it) => (
                  <div
                    key={`${it.productId}-${it.name}`}
                    className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#0E2A47] block">{it.name}</span>
                      <span className="text-[#557494]">
                        {it.netQty} · ₹{it.unitPrice} × {it.quantity}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-[#1565C0]">₹{it.lineTotal}</span>
                  </div>
                ))}
                <div className="px-4 py-3 bg-[#F7FBFF] space-y-1 text-xs">
                  <div className="flex justify-between text-[#557494]">
                    <span>Subtotal</span>
                    <span className="font-mono">₹{selected.subtotal}</span>
                  </div>
                  {selected.discountAmount > 0 && (
                    <div className="flex justify-between text-[#1E6B47] font-bold">
                      <span>Coupon ({selected.couponCode})</span>
                      <span className="font-mono">−₹{selected.discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#557494]">
                    <span>{selected.shippingCourier}</span>
                    <span className="font-mono">₹{selected.shippingCharge}</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-sm text-[#0E2A47] pt-1 border-t border-[#DCEEFB]">
                    <span>Grand Total ({selected.paymentMethod})</span>
                    <span className="font-mono text-[#1565C0]">₹{selected.grandTotal}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 1-Click Print GST Invoice & Packing Slip */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => printGstInvoice(selected, storeSettings)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#1565C0] border border-[#CBE4FC] text-[#1565C0] hover:text-white text-xs font-extrabold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Print GST Invoice</span>
              </button>
              <button
                type="button"
                onClick={() => printPackingSlip(selected, storeSettings)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#0E2A47] border border-[#CBE4FC] text-[#0E2A47] hover:text-white text-xs font-extrabold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Kitchen Packing Slip</span>
              </button>
            </div>

            {/* 1-Click Shiprocket Dispatch Action */}
            <div className="rounded-2xl bg-gradient-to-br from-[#EBF5FE] to-[#F4FAFF] border border-[#9CCBF7] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1565C0]">
                  <Truck className="w-4 h-4" />
                  <span>Shiprocket Shipment</span>
                </span>
                {selected.shiprocketAwb && (
                  <span className="font-mono text-[11px] font-bold text-[#1E6B47]">
                    AWB: {selected.shiprocketAwb}
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={shiprocketPushing}
                onClick={handlePushShiprocket}
                className="w-full py-2.5 px-4 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {shiprocketPushing
                    ? 'Creating Shiprocket Shipment...'
                    : selected.shiprocketAwb
                    ? 'Re-Sync Shiprocket AWB'
                    : 'Create Shiprocket Shipment & Generate AWB'}
                </span>
              </button>
            </div>

            {/* Editable Status, Payment, AWB & Notes */}
            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1">
                    Order Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-bold text-[#0E2A47]"
                  >
                    {STATUS_OPTIONS.filter((s) => s.value !== 'all').map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1">
                    Payment Status
                  </label>
                  <select
                    value={editPayment}
                    onChange={(e) =>
                      setEditPayment(e.target.value as 'paid' | 'cod_pending' | 'refunded')
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-bold text-[#0E2A47]"
                  >
                    <option value="paid">Paid</option>
                    <option value="cod_pending">COD Pending</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1">
                  Shiprocket AWB / Tracking Number
                </label>
                <input
                  type="text"
                  value={editAwb}
                  onChange={(e) => setEditAwb(e.target.value)}
                  placeholder="e.g. SR2612842190IN"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold text-[#0E2A47]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1">
                  Internal Dispatch Notes
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Batch packed, courier pickup scheduled..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] text-[#0E2A47]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveOrder}
                  className="flex-1 py-3 px-5 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold transition-colors"
                >
                  {saving ? 'Saving...' : 'Save Order Changes'}
                </button>
                <a
                  href={customerWhatsappUrl(selected)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Customer</span>
                </a>
              </div>
            </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
