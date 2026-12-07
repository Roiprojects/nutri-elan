import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../lib/adminAuth';
import { readDatabase } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const db = await readDatabase();
  const range = typeof req.query.range === 'string' ? req.query.range : '30d';
  const fromParam = typeof req.query.from === 'string' ? req.query.from : '';
  const toParam = typeof req.query.to === 'string' ? req.query.to : '';

  const now = new Date();
  let startMs = 0;
  let endMs = Number.MAX_SAFE_INTEGER;

  if (range === '7d') {
    startMs = now.getTime() - 7 * 24 * 60 * 60 * 1000;
  } else if (range === '30d') {
    startMs = now.getTime() - 30 * 24 * 60 * 60 * 1000;
  } else if (range === 'month') {
    startMs = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  } else if (range === 'custom') {
    if (fromParam) startMs = new Date(`${fromParam}T00:00:00Z`).getTime();
    if (toParam) endMs = new Date(`${toParam}T23:59:59Z`).getTime();
  }

  const orders = db.orders.filter((o) => {
    if (o.status === 'cancelled') return false;
    const t = new Date(o.createdAt).getTime();
    return t >= startMs && t <= endMs;
  });

  const grossRevenue = orders.reduce((s, o) => s + o.grandTotal, 0);
  const itemsNetTotal = orders.reduce((s, o) => s + Math.max(0, o.subtotal - o.discountAmount), 0);
  const totalDiscounts = orders.reduce((s, o) => s + o.discountAmount, 0);
  const totalShipping = orders.reduce((s, o) => s + o.shippingCharge, 0);

  // Packaged food MRP includes 5% GST -> taxable = itemsNet / 1.05, gst = itemsNet - taxable
  const taxableValue = Number((itemsNetTotal / 1.05).toFixed(2));
  const gstCollected = Number((itemsNetTotal - taxableValue).toFixed(2));
  const cgst = Number((gstCollected / 2).toFixed(2));
  const sgst = Number((gstCollected / 2).toFixed(2));

  const codOrders = orders.filter((o) => o.paymentStatus === 'cod_pending');
  const prepaidOrders = orders.filter((o) => o.paymentStatus !== 'cod_pending');

  // Top Cities & States
  const cityMap: Record<string, { city: string; state: string; orders: number; revenue: number }> =
    {};
  for (const o of orders) {
    const k = `${o.city}|${o.state}`;
    if (!cityMap[k]) {
      cityMap[k] = { city: o.city, state: o.state, orders: 0, revenue: 0 };
    }
    cityMap[k].orders += 1;
    cityMap[k].revenue += o.grandTotal;
  }
  const topCities = Object.values(cityMap).sort((a, b) => b.revenue - a.revenue);

  // Coupon ROI
  const couponMap: Record<string, { code: string; orders: number; discountGiven: number; revenue: number }> =
    {};
  for (const o of orders) {
    if (!o.couponCode) continue;
    if (!couponMap[o.couponCode]) {
      couponMap[o.couponCode] = { code: o.couponCode, orders: 0, discountGiven: 0, revenue: 0 };
    }
    couponMap[o.couponCode].orders += 1;
    couponMap[o.couponCode].discountGiven += o.discountAmount;
    couponMap[o.couponCode].revenue += o.grandTotal;
  }
  const couponStats = Object.values(couponMap).sort((a, b) => b.revenue - a.revenue);

  // SKU Performance
  const skuMap: Record<string, { name: string; units: number; revenue: number }> = {};
  for (const o of orders) {
    for (const it of o.items) {
      if (!skuMap[it.name]) {
        skuMap[it.name] = { name: it.name, units: 0, revenue: 0 };
      }
      skuMap[it.name].units += it.quantity;
      skuMap[it.name].revenue += it.lineTotal;
    }
  }
  const skuStats = Object.values(skuMap).sort((a, b) => b.revenue - a.revenue);

  // GST Ledger rows for CA CSV export
  const gstRows = orders.map((o) => {
    const netItems = Math.max(0, o.subtotal - o.discountAmount);
    const rowTaxable = Number((netItems / 1.05).toFixed(2));
    const rowGst = Number((netItems - rowTaxable).toFixed(2));
    return {
      orderId: o.id,
      date: o.createdAt.slice(0, 10),
      customerName: o.customerName,
      state: o.state,
      pincode: o.pincode,
      paymentMethod: o.paymentMethod,
      taxableValue: rowTaxable,
      cgst: Number((rowGst / 2).toFixed(2)),
      sgst: Number((rowGst / 2).toFixed(2)),
      totalGst: rowGst,
      shippingCharge: o.shippingCharge,
      grandTotal: o.grandTotal,
    };
  });

  return res.status(200).json({
    range,
    summary: {
      orderCount: orders.length,
      grossRevenue,
      itemsNetTotal,
      taxableValue,
      gstCollected,
      cgst,
      sgst,
      totalDiscounts,
      totalShipping,
      avgOrderValue: orders.length > 0 ? Math.round(grossRevenue / orders.length) : 0,
      prepaidCount: prepaidOrders.length,
      prepaidRevenue: prepaidOrders.reduce((s, o) => s + o.grandTotal, 0),
      codCount: codOrders.length,
      codRevenue: codOrders.reduce((s, o) => s + o.grandTotal, 0),
    },
    topCities,
    couponStats,
    skuStats,
    gstRows,
  });
}
