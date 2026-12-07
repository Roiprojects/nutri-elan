import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  const id = String(req.query.id || '');
  const db = await readDatabase();
  const idx = db.products.findIndex((p) => p.id === id);

  if (idx < 0) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  if (req.method === 'PATCH') {
    const body = req.body || {};
    const prod = db.products[idx];

    if (typeof body.stockDelta === 'number' && Number.isFinite(body.stockDelta)) {
      prod.stockUnits = Math.max(0, prod.stockUnits + Math.round(body.stockDelta));
      prod.inStock = prod.stockUnits > 0;
    }
    if (typeof body.stockUnits === 'number' && Number.isFinite(body.stockUnits)) {
      prod.stockUnits = Math.max(0, Math.round(body.stockUnits));
      prod.inStock = prod.stockUnits > 0;
    }
    if (typeof body.mrp === 'number' && body.mrp > 0) {
      prod.mrp = Math.round(body.mrp);
    }
    if (typeof body.lowStockThreshold === 'number' && body.lowStockThreshold >= 0) {
      prod.lowStockThreshold = Math.round(body.lowStockThreshold);
    }
    if (typeof body.batchNo === 'string' && body.batchNo.trim()) {
      prod.batchNo = body.batchNo.trim().slice(0, 40);
    }
    if (typeof body.inStock === 'boolean') {
      prod.inStock = body.inStock;
    }
    if (typeof body.name === 'string' && body.name.trim()) {
      prod.name = body.name.trim().slice(0, 100);
    }
    if (typeof body.category === 'string' && body.category.trim()) {
      prod.category = body.category.trim().slice(0, 60);
    }
    if (typeof body.netQty === 'string' && body.netQty.trim()) {
      prod.netQty = body.netQty.trim().slice(0, 30);
    }
    if (typeof body.shortDescription === 'string' && body.shortDescription.trim()) {
      prod.shortDescription = body.shortDescription.trim().slice(0, 400);
    }
    if (typeof body.rawIngredientsText === 'string' && body.rawIngredientsText.trim()) {
      prod.rawIngredientsText = body.rawIngredientsText.trim().slice(0, 800);
      prod.ingredients = prod.rawIngredientsText
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    }

    prod.updatedAt = new Date().toISOString();
    await writeDatabase(db);
    return res.status(200).json({ ok: true, product: prod });
  }

  if (req.method === 'DELETE') {
    if (db.products.length <= 1) {
      return res.status(400).json({ error: 'Cannot delete the last product in the store.' });
    }
    const [removed] = db.products.splice(idx, 1);
    await writeDatabase(db);
    return res.status(200).json({ ok: true, removedId: removed.id });
  }

  res.setHeader('Allow', 'PATCH, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
