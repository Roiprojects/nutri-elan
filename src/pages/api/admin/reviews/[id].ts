import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const idx = db.reviews.findIndex((r) => r.id === id);
  if (idx < 0) return res.status(404).json({ error: 'Review not found.' });

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const rev = db.reviews[idx];
    if (body.status === 'approved' || body.status === 'pending' || body.status === 'hidden') {
      rev.status = body.status;
    }
    if (typeof body.featured === 'boolean') {
      rev.featured = body.featured;
    }
    await writeDatabase(db);
    return res.status(200).json({ ok: true, review: rev });
  }

  if (req.method === 'DELETE') {
    db.reviews.splice(idx, 1);
    await writeDatabase(db);
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
