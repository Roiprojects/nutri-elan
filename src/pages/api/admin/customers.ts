import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../lib/adminAuth';
import { readDatabase } from '../../../lib/db';

export interface CustomerSummary {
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

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const db = await readDatabase();
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const segment = typeof req.query.segment === 'string' ? req.query.segment : 'all';

  const map = new Map<
    string,
    {
      email: string;
      name: string;
      phone: string;
      city: string;
      state: string;
      pincode: string;
      totalOrders: number;
      lifetimeSpend: number;
      lastOrderDate: string;
      occasions: Set<string>;
      packCounts: Record<string, number>;
    }
  >();

  for (const ord of db.orders) {
    if (ord.status === 'cancelled') continue;
    const key = ord.customerEmail.trim().toLowerCase() || ord.customerPhone;
    const existing = map.get(key);
    if (!existing) {
      const packCounts: Record<string, number> = {};
      for (const it of ord.items) {
        packCounts[it.name] = (packCounts[it.name] || 0) + it.quantity;
      }
      map.set(key, {
        email: ord.customerEmail,
        name: ord.customerName,
        phone: ord.customerPhone,
        city: ord.city,
        state: ord.state,
        pincode: ord.pincode,
        totalOrders: 1,
        lifetimeSpend: ord.grandTotal,
        lastOrderDate: ord.createdAt,
        occasions: new Set([ord.occasion]),
        packCounts,
      });
    } else {
      existing.totalOrders += 1;
      existing.lifetimeSpend += ord.grandTotal;
      if (ord.createdAt > existing.lastOrderDate) {
        existing.lastOrderDate = ord.createdAt;
        existing.city = ord.city;
        existing.state = ord.state;
        existing.pincode = ord.pincode;
      }
      existing.occasions.add(ord.occasion);
      for (const it of ord.items) {
        existing.packCounts[it.name] = (existing.packCounts[it.name] || 0) + it.quantity;
      }
    }
  }

  let customers: CustomerSummary[] = Array.from(map.values())
    .map((c) => {
      const fav =
        Object.entries(c.packCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Nutri Elan Assorted';
      return {
        email: c.email,
        name: c.name,
        phone: c.phone,
        city: c.city,
        state: c.state,
        pincode: c.pincode,
        totalOrders: c.totalOrders,
        lifetimeSpend: c.lifetimeSpend,
        avgOrderValue: Math.round(c.lifetimeSpend / Math.max(1, c.totalOrders)),
        lastOrderDate: c.lastOrderDate,
        occasions: Array.from(c.occasions),
        favoritePack: fav,
        isRepeatBuyer: c.totalOrders >= 2,
      };
    })
    .sort((a, b) => b.lifetimeSpend - a.lifetimeSpend);

  const totalCustomers = customers.length;
  const repeatBuyers = customers.filter((c) => c.isRepeatBuyer).length;
  const totalLifetimeRevenue = customers.reduce((s, c) => s + c.lifetimeSpend, 0);

  if (segment === 'repeat') {
    customers = customers.filter((c) => c.isRepeatBuyer);
  }
  if (q) {
    customers = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.pincode.includes(q)
    );
  }

  return res.status(200).json({
    summary: {
      totalCustomers,
      repeatBuyers,
      avgLifetimeSpend: totalCustomers > 0 ? Math.round(totalLifetimeRevenue / totalCustomers) : 0,
    },
    customers,
  });
}
