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
  const list = status === 'all' ? db.inquiries : db.inquiries.filter((i) => i.status === status);
  return res.status(200).json({ inquiries: list, total: db.inquiries.length });
}
