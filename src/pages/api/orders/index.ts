import type { NextApiRequest, NextApiResponse } from 'next';
import { readDatabase, writeDatabase } from '../../../lib/db';
import { evaluateCoupon, normalizePhoneDigits } from '../../../lib/coupons';
import { notifyLowStockItems } from '../../../lib/lowStockNotifier';
import { ManagedProduct, OrderLineItem, StoreOrder } from '../../../types/admin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};
    const customerName = String(body.customerName || '').trim();
    const customerEmail = String(body.customerEmail || '').trim().toLowerCase();
    const customerPhone = String(body.customerPhone || '').trim();
    const address = String(body.address || '').trim();
    const city = String(body.city || '').trim();
    const state = String(body.state || '').trim();
    const pincode = String(body.pincode || '').replace(/\D/g, '').slice(0, 6);
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || customerName.length < 2) {
      return res.status(400).json({ error: 'Valid customer name is required.' });
    }
    if (!customerEmail || !customerEmail.includes('@')) {
      return res.status(400).json({ error: 'Valid email address is required.' });
    }
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      return res.status(400).json({ error: 'Valid 6-digit Indian PIN code is required.' });
    }
    if (!address || !city || !state) {
      return res.status(400).json({ error: 'Complete delivery address is required.' });
    }
    if (rawItems.length === 0) {
      return res.status(400).json({ error: 'Order must include at least one product.' });
    }

    const db = await readDatabase();
    const nowIso = new Date().toISOString();

    const lineItems: OrderLineItem[] = [];
    const newlyLowProducts: ManagedProduct[] = [];
    let subtotal = 0;

    for (const raw of rawItems) {
      const prod = db.products.find((p) => p.id === raw.productId || p.slug === raw.slug);
      const qty = Math.max(1, Math.min(50, Math.floor(Number(raw.quantity) || 1)));
      const unitPrice = prod ? prod.mrp : Math.max(1, Number(raw.unitPrice) || 55);
      const lineTotal = unitPrice * qty;
      subtotal += lineTotal;

      lineItems.push({
        productId: prod?.id || String(raw.productId || 'custom'),
        slug: prod?.slug || String(raw.slug || ''),
        name: prod?.name || String(raw.name || 'Nutri Elan Pack'),
        netQty: prod?.netQty || String(raw.netQty || '30 g'),
        unitPrice,
        quantity: qty,
        lineTotal,
      });

      // Deduct stock cleanly from live inventory and detect low-stock threshold crossings
      if (prod) {
        const prevStock = prod.stockUnits;
        prod.stockUnits = Math.max(0, prod.stockUnits - qty);
        prod.inStock = prod.stockUnits > 0;
        prod.updatedAt = nowIso;

        const crossedLow = prevStock > prod.lowStockThreshold && prod.stockUnits <= prod.lowStockThreshold;
        const hitZero = prevStock > 0 && prod.stockUnits === 0;
        if ((crossedLow || hitZero) && !newlyLowProducts.some((p) => p.id === prod.id)) {
          newlyLowProducts.push(prod);
        }
      }
    }

    // Validate & record coupon redemption using shared rule engine
    let discountAmount = 0;
    let appliedCode: string | null = null;
    if (body.couponCode) {
      const code = String(body.couponCode).trim().toUpperCase();
      const foundCoupon = db.coupons.find((c) => c.code === code);
      if (foundCoupon) {
        const cleanPhone = normalizePhoneDigits(customerPhone);
        const isReturningCustomer = db.orders.some((o) => {
          if (o.status === 'cancelled') return false;
          if (o.customerEmail.toLowerCase() === customerEmail) return true;
          if (cleanPhone.length === 10 && normalizePhoneDigits(o.customerPhone) === cleanPhone) {
            return true;
          }
          return false;
        });

        const evaluation = evaluateCoupon(foundCoupon, {
          items: lineItems.map((it) => {
            const matchedProd = db.products.find(
              (p) => p.id === it.productId || p.slug === it.slug
            );
            return {
              productId: it.productId,
              slug: it.slug,
              name: it.name,
              category: matchedProd?.category,
              unitPrice: it.unitPrice,
              quantity: it.quantity,
            };
          }),
          catalogProducts: db.products.map((p) => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            category: p.category,
            inStock: p.inStock,
          })),
          isReturningCustomer,
        });

        if (evaluation.eligible && evaluation.discountAmount > 0) {
          discountAmount = evaluation.discountAmount;
          appliedCode = foundCoupon.code;
          foundCoupon.usageCount += 1;
        }
      }
    }

    const shippingCharge = Math.max(0, Math.round(Number(body.shippingCharge) || 0));
    const grandTotal = Math.max(0, subtotal - discountAmount + shippingCharge);
    const paymentMethod = String(body.paymentMethod || 'UPI').trim();
    const isCod = paymentMethod.toLowerCase().includes('cash on delivery');

    const orderId =
      typeof body.id === 'string' && /^NE-\d{6}$/.test(body.id)
        ? body.id
        : `NE-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: StoreOrder = {
      id: orderId,
      createdAt: nowIso,
      updatedAt: nowIso,
      customerName,
      customerEmail,
      customerPhone,
      addressType:
        body.addressType === 'Work' || body.addressType === 'Other' ? body.addressType : 'Home',
      address,
      city,
      state,
      pincode,
      occasion: String(body.occasion || 'School Tiffin').slice(0, 60),
      kitchenNote: body.kitchenNote ? String(body.kitchenNote).trim().slice(0, 200) : undefined,
      items: lineItems,
      subtotal,
      couponCode: appliedCode,
      discountAmount,
      shippingCharge,
      shippingCourier: String(body.shippingCourier || 'Shiprocket Courier').slice(0, 120),
      shippingEtd: String(body.shippingEtd || 'Dispatched in 3–4 days').slice(0, 120),
      parcelWeightKg: Number(body.parcelWeightKg) || 0.5,
      grandTotal,
      paymentMethod,
      paymentStatus: isCod ? 'cod_pending' : 'paid',
      status: 'confirmed',
    };

    db.orders.unshift(newOrder);
    await writeDatabase(db);

    // Fire automatic low-stock email notification if any SKU crossed threshold
    if (newlyLowProducts.length > 0) {
      await notifyLowStockItems(newlyLowProducts, db.settings, newOrder.id).catch(() => {});
    }

    return res.status(201).json({ ok: true, order: newOrder });
  } catch (err) {
    console.error('POST /api/orders failed:', err);
    return res.status(500).json({ error: 'Unable to save order right now.' });
  }
}
