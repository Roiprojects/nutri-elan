import type { NextApiRequest, NextApiResponse } from 'next';
import sharp from 'sharp';
import { requireAdmin } from '../../../lib/adminAuth';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '8mb',
    },
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAdmin(req, res)) return;

  try {
    const dataUrl = String(req.body?.dataUrl || '');
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|avif);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      return res.status(400).json({
        error: 'Please upload a valid PNG, JPG, or WebP product image.',
      });
    }

    const rawBuffer = Buffer.from(match[2], 'base64');
    if (rawBuffer.length > 7 * 1024 * 1024) {
      return res.status(400).json({ error: 'Image must be smaller than 7 MB.' });
    }

    // Optimize cleanly via sharp into a crisp square-friendly WebP data URI (works on serverless & PostgreSQL!)
    const optimized = await sharp(rawBuffer)
      .rotate()
      .resize(720, 720, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    const optimizedDataUrl = `data:image/webp;base64,${optimized.toString('base64')}`;
    return res.status(200).json({
      ok: true,
      url: optimizedDataUrl,
      bytes: optimized.length,
    });
  } catch {
    return res.status(500).json({ error: 'Unable to process image upload.' });
  }
}
