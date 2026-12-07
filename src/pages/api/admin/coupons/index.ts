import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';
import { StoreCoupon } from '../../../../types/admin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  if (req.method === 'GET') {
    const db = await readDatabase();
    return res.status(200).json({ coupons: db.coupons });
  }

  if (req.method === 'POST') {
    const body = req.body || {};
    const code = String(body.code || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 20);
    const percentOff = Math.max(1, Math.min(80, Math.round(Number(body.percentOff) || 10)));
    const minSubtotal = Math.max(0, Math.round(Number(body.minSubtotal) || 0));
    const description =
      String(body.description || '').trim().slice(0, 120) ||
      `${percentOff}% OFF on orders above ₹${minSubtotal}`;

    if (code.length < 3) {
      return res.status(400).json({ error: 'Coupon code must be at least 3 alphanumeric characters.' });
    }

    const db = await readDatabase();
    if (db.coupons.some((c) => c.code === code)) {
      return res.status(409).json({ error: `Coupon code "${code}" already exists.` });
    }

    const created: StoreCoupon = {
      id: `cpn-${code.toLowerCase()}`,
      code,
      percentOff,
      minSubtotal,
      description,
      active: true,
      usageCount: 0,
      createdAt: new Date().toISOString(),
    };
    db.coupons.unshift(created);
    await writeDatabase(db);
    return res.status(201).json({ ok: true, coupon: created });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
