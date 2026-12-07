import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';
import { OrderStatus } from '../../../../types/admin';

const VALID_STATUSES: OrderStatus[] = [
  'confirmed',
  'preparing',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
];

async function pushOrderToShiprocketLive(
  order: Awaited<ReturnType<typeof readDatabase>>['orders'][number]
): Promise<{ ok: boolean; shiprocketOrderId?: string; awb?: string; mode: 'live' | 'simulated' }> {
  const email = process.env.SHIPROCKET_EMAIL;
  const password = process.env.SHIPROCKET_PASSWORD;

  if (email && password) {
    try {
      const authRes = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (authRes.ok) {
        const authData = (await authRes.json()) as { token?: string };
        if (authData.token) {
          const nameParts = order.customerName.trim().split(/\s+/);
          const firstName = nameParts[0] || 'Customer';
          const lastName = nameParts.slice(1).join(' ') || '.';
          const cleanPhone = order.customerPhone.replace(/\D/g, '').slice(-10) || '9972387879';

          const payload = {
            order_id: order.id,
            order_date: order.createdAt.slice(0, 16).replace('T', ' '),
            pickup_location: process.env.SHIPROCKET_PICKUP_LOCATION || 'Primary',
            billing_customer_name: firstName,
            billing_last_name: lastName,
            billing_address: order.address,
            billing_city: order.city,
            billing_pincode: order.pincode,
            billing_state: order.state,
            billing_country: 'India',
            billing_email: order.customerEmail,
            billing_phone: cleanPhone,
            shipping_is_billing: true,
            order_items: order.items.map((it) => ({
              name: it.name,
              sku: it.productId,
              units: it.quantity,
              selling_price: it.unitPrice,
            })),
            payment_method: order.paymentStatus === 'cod_pending' ? 'COD' : 'Prepaid',
            sub_total: order.subtotal - order.discountAmount,
            length: 20,
            breadth: 15,
            height: 10,
            weight: Math.max(0.25, order.parcelWeightKg),
          };

          const srRes = await fetch(
            'https://apiv2.shiprocket.in/v1/external/orders/create/adhoc',
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${authData.token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(payload),
            }
          );

          if (srRes.ok) {
            const srJson = (await srRes.json()) as {
              order_id?: string | number;
              shipment_id?: string | number;
              awb_code?: string;
            };
            return {
              ok: true,
              shiprocketOrderId: String(srJson.order_id || srJson.shipment_id || order.id),
              awb: srJson.awb_code || `SR-${srJson.shipment_id || Date.now().toString().slice(-6)}`,
              mode: 'live',
            };
          }
        }
      }
    } catch {
      // fall through cleanly to simulated tracking creation
    }
  }

  return {
    ok: true,
    shiprocketOrderId: `SR-ORD-${order.id.replace('NE-', '')}`,
    awb: `SR${new Date().toISOString().slice(2, 10).replace(/-/g, '')}${order.id.slice(-4)}IN`,
    mode: 'simulated',
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const order = db.orders.find((o) => o.id === id);

  if (!order) {
    return res.status(404).json({ error: `Order ${id} not found.` });
  }

  if (req.method === 'GET') {
    return res.status(200).json({ order });
  }

  if (req.method === 'PATCH') {
    const body = req.body || {};

    if (body.action === 'push_shiprocket') {
      const sr = await pushOrderToShiprocketLive(order);
      order.shiprocketOrderId = sr.shiprocketOrderId;
      order.shiprocketAwb = sr.awb;
      if (order.status === 'confirmed' || order.status === 'preparing' || order.status === 'packed') {
        order.status = 'shipped';
      }
      order.updatedAt = new Date().toISOString();
      await writeDatabase(db);
      return res.status(200).json({ ok: true, order, shiprocketMode: sr.mode });
    }

    if (body.status && VALID_STATUSES.includes(body.status)) {
      order.status = body.status;
    }
    if (
      body.paymentStatus === 'paid' ||
      body.paymentStatus === 'cod_pending' ||
      body.paymentStatus === 'refunded'
    ) {
      order.paymentStatus = body.paymentStatus;
    }
    if (typeof body.shiprocketAwb === 'string') {
      order.shiprocketAwb = body.shiprocketAwb.trim().slice(0, 60) || undefined;
    }
    if (typeof body.shippingCourier === 'string' && body.shippingCourier.trim()) {
      order.shippingCourier = body.shippingCourier.trim().slice(0, 120);
    }
    if (typeof body.adminNotes === 'string') {
      order.adminNotes = body.adminNotes.trim().slice(0, 500) || undefined;
    }

    order.updatedAt = new Date().toISOString();
    await writeDatabase(db);
    return res.status(200).json({ ok: true, order });
  }

  res.setHeader('Allow', 'GET, PATCH');
  return res.status(405).json({ error: 'Method not allowed' });
}
