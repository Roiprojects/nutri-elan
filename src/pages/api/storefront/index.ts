import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase } from '../../../lib/db';
import { isCouponExpired, isCouponLimitReached } from '../../../lib/coupons';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  const db = await readDatabase();
  const { adminPasswordHash: _omit, ...publicSettings } = db.settings;

  const approvedReviews = db.reviews
    .filter((r) => r.status === 'approved')
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  const now = new Date();
  const activeCoupons = db.coupons.filter(
    (c) => c.active && !isCouponExpired(c.expiresAt, now) && !isCouponLimitReached(c)
  );

  return res.status(200).json({
    products: db.products,
    reviews: approvedReviews,
    coupons: activeCoupons,
    settings: publicSettings,
  });
}
