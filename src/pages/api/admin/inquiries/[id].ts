import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const idx = db.inquiries.findIndex((i) => i.id === id);
  if (idx < 0) return res.status(404).json({ error: 'Inquiry not found.' });

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const inq = db.inquiries[idx];
    if (body.status === 'new' || body.status === 'in_progress' || body.status === 'resolved') {
      inq.status = body.status;
    }
    if (typeof body.adminNote === 'string') {
      inq.adminNote = body.adminNote.trim().slice(0, 500) || undefined;
    }
    await writeDatabase(db);
    return res.status(200).json({ ok: true, inquiry: inq });
  }

  if (req.method === 'DELETE') {
    db.inquiries.splice(idx, 1);
    await writeDatabase(db);
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
