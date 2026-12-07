import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase, writeDatabase } from '../../../lib/db';
import { StoreReview } from '../../../types/admin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const db = await readDatabase();
    const approved = db.reviews.filter((r) => r.status === 'approved');
    return res.status(200).json({ reviews: approved });
  }

  if (req.method === 'POST') {
    try {
      const body = req.body || {};
      const orderId = String(body.orderId || 'DIRECT').trim().slice(0, 40);
      const reviewerName = String(body.reviewerName || 'Verified Parent').trim().slice(0, 80);
      const rating = Math.round(Number(body.rating) || 0);
      const comment = String(body.comment || '').trim();
      const tags = Array.isArray(body.tags)
        ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean).slice(0, 6)
        : [];

      if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
      }
      if (comment.length < 5 || comment.length > 400) {
        return res.status(400).json({ error: 'Review must be between 5 and 400 characters.' });
      }

      const db = await readDatabase();
      const review: StoreReview = {
        id: `rev-${Date.now().toString(36)}`,
        orderId,
        reviewerName,
        rating,
        tags,
        comment,
        status: 'pending',
        featured: false,
        createdAt: new Date().toISOString(),
      };

      db.reviews.unshift(review);
      await writeDatabase(db);

      return res.status(201).json({ ok: true, review });
    } catch {
      return res.status(500).json({ error: 'Unable to submit review.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
