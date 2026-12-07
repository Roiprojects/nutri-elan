import type { NextApiRequest, NextApiResponse } from 'next';
import {
  verifyAdminCredentials,
  signAdminToken,
  setAdminSessionCookie,
} from '../../../../lib/adminAuth';
import { readDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const email = String(req.body?.email || '').trim();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  const db = await readDatabase();
  if (!verifyAdminCredentials(email, password, db.settings.adminPasswordHash)) {
    return res.status(401).json({ error: 'Invalid admin email or password.' });
  }

  const token = signAdminToken({
    email: email.toLowerCase(),
    name: 'Nutri Elan Founders',
    role: 'founder_admin',
  });
  setAdminSessionCookie(res, token);

  return res.status(200).json({
    ok: true,
    admin: {
      email: email.toLowerCase(),
      name: 'Nutri Elan Founders',
      role: 'founder_admin',
    },
  });
}
