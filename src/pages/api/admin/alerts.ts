import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../lib/adminAuth';
import { readDatabase } from '../../../lib/db';

export interface StockAlertItem {
  productId: string;
  name: string;
  netQty: string;
  batchNo: string;
  stockUnits: number;
  lowStockThreshold: number;
  severity: 'out_of_stock' | 'low_stock';
  suggestedRestock: number;
}

export interface ExpiryAlertItem {
  productId: string;
  name: string;
  batchNo: string;
  expiryDate: string;
  daysRemaining: number;
  severity: 'expired' | 'expiring_soon';
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const db = await readDatabase();
  const todayMs = Date.now();
  const stockAlerts: StockAlertItem[] = [];
  const expiryAlerts: ExpiryAlertItem[] = [];

  for (const p of db.products) {
    if (p.stockUnits <= 0) {
      stockAlerts.push({
        productId: p.id,
        name: p.name,
        netQty: p.netQty,
        batchNo: p.batchNo,
        stockUnits: 0,
        lowStockThreshold: p.lowStockThreshold,
        severity: 'out_of_stock',
        suggestedRestock: Math.max(100, p.lowStockThreshold * 3),
      });
    } else if (p.stockUnits <= p.lowStockThreshold) {
      stockAlerts.push({
        productId: p.id,
        name: p.name,
        netQty: p.netQty,
        batchNo: p.batchNo,
        stockUnits: p.stockUnits,
        lowStockThreshold: p.lowStockThreshold,
        severity: 'low_stock',
        suggestedRestock: Math.max(50, p.lowStockThreshold * 2 - p.stockUnits),
      });
    }

    if (p.expiryDate) {
      const expMs = new Date(`${p.expiryDate}T23:59:59Z`).getTime();
      if (!Number.isNaN(expMs)) {
        const daysRemaining = Math.ceil((expMs - todayMs) / (1000 * 60 * 60 * 24));
        if (daysRemaining <= 30) {
          expiryAlerts.push({
            productId: p.id,
            name: p.name,
            batchNo: p.batchNo,
            expiryDate: p.expiryDate,
            daysRemaining,
            severity: daysRemaining <= 0 ? 'expired' : 'expiring_soon',
          });
        }
      }
    }
  }

  const unreadInquiries = db.inquiries.filter((i) => i.status === 'new').length;
  const pendingReviews = db.reviews.filter((r) => r.status === 'pending').length;
  const pendingDispatch = db.orders.filter(
    (o) => o.status === 'confirmed' || o.status === 'preparing' || o.status === 'packed'
  ).length;

  return res.status(200).json({
    enabled: db.settings.lowStockAlertEnabled,
    whatsappNumber: db.settings.whatsappNumber,
    stockAlerts,
    expiryAlerts,
    unreadInquiries,
    pendingReviews,
    pendingDispatch,
    totalInventoryAlerts: stockAlerts.length + expiryAlerts.length,
    totalBadgeCount: stockAlerts.length + expiryAlerts.length + unreadInquiries + pendingReviews,
  });
}
