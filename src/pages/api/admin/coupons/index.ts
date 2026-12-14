import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';
import { CouponDiscountType, CouponType, StoreCoupon } from '../../../../types/admin';
import { buildDefaultCouponDescription, VALID_COUPON_TYPES } from '../../../../lib/coupons';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'GET') {
    const db = await readDatabase();
    return res.status(200).json({ coupons: db.coupons });
  }

  if (req.method === 'POST') {
    const body = req.body || {};
    const code = String(body.code || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 20);

    if (code.length < 3) {
      return res
        .status(400)
        .json({ error: 'Coupon code must be at least 3 alphanumeric characters.' });
    }

    const couponType: CouponType = VALID_COUPON_TYPES.has(body.couponType)
      ? body.couponType
      : 'all_orders';
    const discountType: CouponDiscountType = body.discountType === 'flat' ? 'flat' : 'percent';

    let percentOff = 10;
    let flatAmount: number | undefined;
    let maxDiscount: number | undefined;

    if (discountType === 'flat') {
      const parsedFlat = Math.round(Number(body.flatAmount) || 0);
      if (parsedFlat < 1 || parsedFlat > 10000) {
        return res
          .status(400)
          .json({ error: 'Flat discount amount must be between ₹1 and ₹10,000.' });
      }
      flatAmount = parsedFlat;
      percentOff = 10; // kept valid for legacy DB CHECK constraint
    } else {
      const parsedPct = Math.round(Number(body.percentOff) || 0);
      if (parsedPct < 1 || parsedPct > 80) {
        return res.status(400).json({ error: 'Percentage discount must be between 1% and 80%.' });
      }
      percentOff = parsedPct;
      if (body.maxDiscount !== undefined && String(body.maxDiscount).trim() !== '') {
        const cap = Math.round(Number(body.maxDiscount) || 0);
        if (cap > 0) maxDiscount = cap;
      }
    }

    const minSubtotal = Math.max(0, Math.round(Number(body.minSubtotal) || 0));

    let productIds: string[] | undefined;
    if (couponType === 'selected_products') {
      const rawIds: unknown[] = Array.isArray(body.productIds) ? body.productIds : [];
      productIds = Array.from(
        new Set(rawIds.map((id) => String(id || '').trim()).filter(Boolean))
      );
      if (productIds.length === 0) {
        return res
          .status(400)
          .json({ error: 'Select at least one product for a Selected Products coupon.' });
      }
    }

    let category: string | undefined;
    if (couponType === 'category') {
      category = String(body.category || '').trim();
      if (!category) {
        return res
          .status(400)
          .json({ error: 'Choose a category for a Selected Category coupon.' });
      }
    }

    let minQuantity: number | undefined;
    if (couponType === 'min_quantity') {
      minQuantity = Math.round(Number(body.minQuantity) || 0);
      if (minQuantity < 2 || minQuantity > 100) {
        return res
          .status(400)
          .json({ error: 'Minimum packs required must be between 2 and 100.' });
      }
    }

    const rawExpires = typeof body.expiresAt === 'string' ? body.expiresAt.trim() : '';
    const expiresAt = /^\d{4}-\d{2}-\d{2}$/.test(rawExpires) ? rawExpires : undefined;

    let maxUses: number | undefined;
    if (body.maxUses !== undefined && String(body.maxUses).trim() !== '') {
      const parsedUses = Math.round(Number(body.maxUses) || 0);
      if (parsedUses > 0) maxUses = parsedUses;
    }

    const description =
      String(body.description || '').trim().slice(0, 140) ||
      buildDefaultCouponDescription({
        couponType,
        discountType,
        percentOff,
        flatAmount,
        maxDiscount,
        minSubtotal,
        category,
        minQuantity,
      });

    const db = await readDatabase();
    if (db.coupons.some((c) => c.code === code)) {
      return res.status(409).json({ error: `Coupon code "${code}" already exists.` });
    }

    const created: StoreCoupon = {
      id: `cpn-${code.toLowerCase()}`,
      code,
      couponType,
      discountType,
      percentOff,
      flatAmount,
      maxDiscount,
      minSubtotal,
      productIds,
      category,
      minQuantity,
      expiresAt,
      maxUses,
      description,
      active: true,
      usageCount: 0,
      createdAt: new Date().toISOString(),
    };
    db.coupons.unshift(created);
    await writeDatabase(db);
    return res.status(201).json({ ok: true, coupon: created });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
