import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase, writeDatabase } from '../../../lib/db';
import { ContactInquiry } from '../../../types/admin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};
    const name = String(body.name || '').trim().slice(0, 100);
    const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
    const phone = String(body.phone || '').trim().slice(0, 25);
    const subject = String(body.subject || 'General Inquiry').trim().slice(0, 80);
    const message = String(body.message || '').trim().slice(0, 1500);

    if (name.length < 2 || !email.includes('@') || message.length < 5) {
      return res.status(400).json({ error: 'Name, valid email, and message are required.' });
    }

    const db = await readDatabase();
    const inquiry: ContactInquiry = {
      id: `inq-${Date.now().toString(36)}`,
      name,
      email,
      phone,
      subject,
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    db.inquiries.unshift(inquiry);
    await writeDatabase(db);

    return res.status(201).json({ ok: true, inquiry });
  } catch {
    return res.status(500).json({ error: 'Unable to save inquiry.' });
  }
}
