import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const idx = db.coupons.findIndex((c) => c.id === id);
  if (idx < 0) return res.status(404).json({ error: 'Coupon not found.' });

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const cpn = db.coupons[idx];
    if (typeof body.active === 'boolean') cpn.active = body.active;
    if (typeof body.percentOff === 'number' && body.percentOff >= 1 && body.percentOff <= 80) {
      cpn.percentOff = Math.round(body.percentOff);
    }
    if (typeof body.minSubtotal === 'number' && body.minSubtotal >= 0) {
      cpn.minSubtotal = Math.round(body.minSubtotal);
    }
    if (typeof body.description === 'string' && body.description.trim()) {
      cpn.description = body.description.trim().slice(0, 120);
    }
    await writeDatabase(db);
    return res.status(200).json({ ok: true, coupon: cpn });
  }

  if (req.method === 'DELETE') {
    db.coupons.splice(idx, 1);
    await writeDatabase(db);
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
