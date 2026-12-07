import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  const db = await readDatabase();
  const status = typeof req.query.status === 'string' ? req.query.status : 'all';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  let filtered = db.orders;
  if (status !== 'all') {
    filtered = filtered.filter((o) => o.status === status);
  }
  if (q) {
    filtered = filtered.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q) ||
        o.pincode.includes(q) ||
        (o.shiprocketAwb || '').toLowerCase().includes(q)
    );
  }

  return res.status(200).json({ orders: filtered, total: db.orders.length });
}
