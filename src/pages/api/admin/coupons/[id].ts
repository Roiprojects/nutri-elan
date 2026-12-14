import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';
import { buildDefaultCouponDescription, VALID_COUPON_TYPES } from '../../../../lib/coupons';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const idx = db.coupons.findIndex((c) => c.id === id);
  if (idx < 0) return res.status(404).json({ error: 'Coupon not found.' });

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const cpn = db.coupons[idx];

    if (typeof body.active === 'boolean') cpn.active = body.active;

    if (body.couponType !== undefined && VALID_COUPON_TYPES.has(body.couponType)) {
      cpn.couponType = body.couponType;
    }

    if (body.discountType === 'flat' || body.discountType === 'percent') {
      cpn.discountType = body.discountType;
    }

    if (cpn.discountType === 'flat') {
      if (body.flatAmount !== undefined) {
        const parsedFlat = Math.round(Number(body.flatAmount) || 0);
        if (parsedFlat < 1 || parsedFlat > 10000) {
          return res
            .status(400)
            .json({ error: 'Flat discount amount must be between ₹1 and ₹10,000.' });
        }
        cpn.flatAmount = parsedFlat;
      }
      cpn.maxDiscount = undefined;
    } else {
      if (body.percentOff !== undefined) {
        const parsedPct = Math.round(Number(body.percentOff) || 0);
        if (parsedPct < 1 || parsedPct > 80) {
          return res
            .status(400)
            .json({ error: 'Percentage discount must be between 1% and 80%.' });
        }
        cpn.percentOff = parsedPct;
      }
      if (body.maxDiscount !== undefined) {
        const rawCap = String(body.maxDiscount).trim();
        const cap = rawCap === '' ? 0 : Math.round(Number(body.maxDiscount) || 0);
        cpn.maxDiscount = cap > 0 ? cap : undefined;
      }
      cpn.flatAmount = undefined;
    }

    if (body.minSubtotal !== undefined) {
      const minSub = Math.round(Number(body.minSubtotal) || 0);
      if (minSub >= 0) cpn.minSubtotal = minSub;
    }

    if (cpn.couponType === 'selected_products') {
      if (Array.isArray(body.productIds)) {
        const rawIds: unknown[] = body.productIds;
        const ids: string[] = Array.from(
          new Set(rawIds.map((p) => String(p || '').trim()).filter(Boolean))
        );
        if (ids.length === 0) {
          return res
            .status(400)
            .json({ error: 'Select at least one product for a Selected Products coupon.' });
        }
        cpn.productIds = ids;
      } else if (!cpn.productIds || cpn.productIds.length === 0) {
        return res
          .status(400)
          .json({ error: 'Select at least one product for a Selected Products coupon.' });
      }
      cpn.category = undefined;
      cpn.minQuantity = undefined;
    } else if (cpn.couponType === 'category') {
      if (typeof body.category === 'string') {
        const cat = body.category.trim();
        if (!cat) {
          return res
            .status(400)
            .json({ error: 'Choose a category for a Selected Category coupon.' });
        }
        cpn.category = cat;
      } else if (!cpn.category) {
        return res
          .status(400)
          .json({ error: 'Choose a category for a Selected Category coupon.' });
      }
      cpn.productIds = undefined;
      cpn.minQuantity = undefined;
    } else if (cpn.couponType === 'min_quantity') {
      if (body.minQuantity !== undefined) {
        const qty = Math.round(Number(body.minQuantity) || 0);
        if (qty < 2 || qty > 100) {
          return res
            .status(400)
            .json({ error: 'Minimum packs required must be between 2 and 100.' });
        }
        cpn.minQuantity = qty;
      } else if (!cpn.minQuantity || cpn.minQuantity < 2) {
        cpn.minQuantity = 2;
      }
      cpn.productIds = undefined;
      cpn.category = undefined;
    } else {
      cpn.productIds = undefined;
      cpn.category = undefined;
      cpn.minQuantity = undefined;
    }

    if (body.expiresAt !== undefined) {
      const rawExp = String(body.expiresAt || '').trim();
      cpn.expiresAt = /^\d{4}-\d{2}-\d{2}$/.test(rawExp) ? rawExp : undefined;
    }

    if (body.maxUses !== undefined) {
      const rawMax = String(body.maxUses ?? '').trim();
      const parsedMax = rawMax === '' ? 0 : Math.round(Number(body.maxUses) || 0);
      cpn.maxUses = parsedMax > 0 ? parsedMax : undefined;
    }

    if (typeof body.description === 'string') {
      const trimmed = body.description.trim().slice(0, 140);
      cpn.description =
        trimmed ||
        buildDefaultCouponDescription({
          couponType: cpn.couponType,
          discountType: cpn.discountType,
          percentOff: cpn.percentOff,
          flatAmount: cpn.flatAmount,
          maxDiscount: cpn.maxDiscount,
          minSubtotal: cpn.minSubtotal,
          category: cpn.category,
          minQuantity: cpn.minQuantity,
        });
    }

    await writeDatabase(db);
    return res.status(200).json({ ok: true, coupon: cpn });
  }

  if (req.method === 'DELETE') {
    db.coupons.splice(idx, 1);
    await writeDatabase(db);
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
