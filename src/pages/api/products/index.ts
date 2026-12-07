import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const db = await readDatabase();
  return res.status(200).json({ products: db.products });
}
