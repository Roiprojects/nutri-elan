import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../lib/adminAuth';
import { readDatabase, getStorageMode } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const db = await readDatabase();
  const validOrders = db.orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = validOrders.reduce((s, o) => s + o.grandTotal, 0);
  const totalOrders = db.orders.length;
  const avgOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

  const statusCounts = {
    confirmed: db.orders.filter((o) => o.status === 'confirmed').length,
    preparing: db.orders.filter((o) => o.status === 'preparing').length,
    packed: db.orders.filter((o) => o.status === 'packed').length,
    shipped: db.orders.filter((o) => o.status === 'shipped').length,
    delivered: db.orders.filter((o) => o.status === 'delivered').length,
    cancelled: db.orders.filter((o) => o.status === 'cancelled').length,
  };

  const pendingDispatch = statusCounts.confirmed + statusCounts.preparing + statusCounts.packed;
  const lowStockProducts = db.products.filter((p) => p.stockUnits <= p.lowStockThreshold);
  const totalStockUnits = db.products.reduce((s, p) => s + p.stockUnits, 0);

  const avgRating =
    db.reviews.length > 0
      ? Number((db.reviews.reduce((s, r) => s + r.rating, 0) / db.reviews.length).toFixed(1))
      : 5.0;
  const pendingReviews = db.reviews.filter((r) => r.status === 'pending').length;
  const unreadInquiries = db.inquiries.filter((i) => i.status === 'new').length;
  const activeCoupons = db.coupons.filter((c) => c.active).length;

  // Build 7-day revenue trend
  const today = new Date();
  const dailyTrend: Array<{ label: string; dateKey: string; revenue: number; orders: number }> = [];
  for (let d = 6; d >= 0; d--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - d);
    const dateKey = dt.toISOString().slice(0, 10);
    const label = dt.toLocaleDateString('en-IN', { weekday: 'short' });
    const dayOrders = validOrders.filter((o) => o.createdAt.slice(0, 10) === dateKey);
    dailyTrend.push({
      label,
      dateKey,
      revenue: dayOrders.reduce((s, o) => s + o.grandTotal, 0),
      orders: dayOrders.length,
    });
  }

  // Top-selling SKUs by units sold
  const skuMap: Record<string, { productId: string; name: string; units: number; revenue: number }> =
    {};
  for (const ord of validOrders) {
    for (const item of ord.items) {
      if (!skuMap[item.productId]) {
        skuMap[item.productId] = {
          productId: item.productId,
          name: item.name,
          units: 0,
          revenue: 0,
        };
      }
      skuMap[item.productId].units += item.quantity;
      skuMap[item.productId].revenue += item.lineTotal;
    }
  }
  const topProducts = Object.values(skuMap).sort((a, b) => b.units - a.units);

  return res.status(200).json({
    kpis: {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      pendingDispatch,
      totalProducts: db.products.length,
      totalStockUnits,
      lowStockCount: lowStockProducts.length,
      avgRating,
      totalReviews: db.reviews.length,
      pendingReviews,
      unreadInquiries,
      totalInquiries: db.inquiries.length,
      activeCoupons,
    },
    statusCounts,
    dailyTrend,
    topProducts,
    lowStockProducts,
    recentOrders: db.orders.slice(0, 6),
    recentReviews: db.reviews.slice(0, 4),
    recentInquiries: db.inquiries.slice(0, 4),
    storage: getStorageMode(),
    shiprocketConfigured: Boolean(process.env.SHIPROCKET_EMAIL && process.env.SHIPROCKET_PASSWORD),
  });
}
