import type { NextApiRequest, NextApiResponse } from 'next';
import {
  requireAdmin,
  verifyAdminCredentials,
  hashAdminPassword,
} from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = requireAdmin(req, res);
  if (!session) return;

  const currentPassword = String(req.body?.currentPassword || '');
  const newPassword = String(req.body?.newPassword || '');

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
  }

  const db = await readDatabase();
  const validCurrent = verifyAdminCredentials(
    session.email,
    currentPassword,
    db.settings.adminPasswordHash
  );

  if (!validCurrent) {
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }

  db.settings.adminPasswordHash = hashAdminPassword(newPassword);
  db.settings.updatedAt = new Date().toISOString();
  await writeDatabase(db);

  return res.status(200).json({ ok: true, message: 'Admin password updated successfully.' });
}
