import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../lib/adminAuth';
import { readDatabase, writeDatabase, getStorageMode } from '../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  if (req.method === 'GET') {
    const db = await readDatabase();
    return res.status(200).json({
      settings: db.settings,
      storage: getStorageMode(),
      integrations: {
        shiprocketConfigured: Boolean(
          process.env.SHIPROCKET_EMAIL && process.env.SHIPROCKET_PASSWORD
        ),
        pickupPincodeEnv: process.env.SHIPROCKET_PICKUP_PINCODE || null,
        customAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
      },
    });
  }

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const db = await readDatabase();
    const s = db.settings;

    if (typeof body.companyName === 'string' && body.companyName.trim()) {
      s.companyName = body.companyName.trim().slice(0, 100);
    }
    if (typeof body.supportPhone === 'string' && body.supportPhone.trim()) {
      s.supportPhone = body.supportPhone.trim().slice(0, 30);
    }
    if (typeof body.supportEmail === 'string' && body.supportEmail.includes('@')) {
      s.supportEmail = body.supportEmail.trim().slice(0, 120);
    }
    if (typeof body.streetAddress === 'string' && body.streetAddress.trim()) {
      s.streetAddress = body.streetAddress.trim().slice(0, 300);
    }
    if (typeof body.dispatchTimeline === 'string' && body.dispatchTimeline.trim()) {
      s.dispatchTimeline = body.dispatchTimeline.trim().slice(0, 60);
    }
    if (typeof body.pickupPincode === 'string' && /^[1-9][0-9]{5}$/.test(body.pickupPincode.trim())) {
      s.pickupPincode = body.pickupPincode.trim();
    }
    if (typeof body.fssaiMarketing === 'string' && body.fssaiMarketing.trim()) {
      s.fssaiMarketing = body.fssaiMarketing.trim().slice(0, 40);
    }
    if (typeof body.fssaiManufacturing === 'string' && body.fssaiManufacturing.trim()) {
      s.fssaiManufacturing = body.fssaiManufacturing.trim().slice(0, 40);
    }
    if (typeof body.whatsappNumber === 'string' && body.whatsappNumber.replace(/\D/g, '').length >= 10) {
      s.whatsappNumber = body.whatsappNumber.replace(/\D/g, '').slice(0, 15);
    }

    s.updatedAt = new Date().toISOString();
    await writeDatabase(db);
    return res.status(200).json({ ok: true, settings: s });
  }

  res.setHeader('Allow', 'GET, PATCH');
  return res.status(405).json({ error: 'Method not allowed' });
}
