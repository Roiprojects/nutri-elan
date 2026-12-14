import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase } from '../../../lib/db';
import { normalizePhoneDigits } from '../../../lib/coupons';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const cleanPhone = normalizePhoneDigits(typeof body.phone === 'string' ? body.phone : '');

  if (!email && cleanPhone.length !== 10) {
    return res.status(200).json({ hasPreviousOrders: false });
  }

  const db = await readDatabase();
  const hasPreviousOrders = db.orders.some((o) => {
    if (o.status === 'cancelled') return false;
    if (email && o.customerEmail.toLowerCase() === email) return true;
    if (cleanPhone.length === 10 && normalizePhoneDigits(o.customerPhone) === cleanPhone) {
      return true;
    }
    return false;
  });

  return res.status(200).json({ hasPreviousOrders });
}
