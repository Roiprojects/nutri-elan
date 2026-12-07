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
    if (typeof body.tagline === 'string' && body.tagline.trim()) {
      prod.tagline = body.tagline.trim().slice(0, 140);
    }
    if (typeof body.mfdDate === 'string') {
      const clean = body.mfdDate.trim();
      prod.mfdDate = /^\d{4}-\d{2}-\d{2}$/.test(clean) ? clean : undefined;
    }
    if (typeof body.expiryDate === 'string') {
      const clean = body.expiryDate.trim();
      prod.expiryDate = /^\d{4}-\d{2}-\d{2}$/.test(clean) ? clean : undefined;
    }
    if (typeof body.primaryImage === 'string' && body.primaryImage.trim()) {
      const img = body.primaryImage.trim();
      prod.primaryImage = img;
      const others = (prod.galleryImages || []).slice(1);
      prod.galleryImages = [img, ...others];
    }
    if (typeof body.backImage === 'string') {
      const back = body.backImage.trim();
      if (back) {
        prod.galleryImages = [prod.primaryImage, back];
      } else {
        prod.galleryImages = [prod.primaryImage];
      }
    }
    if (Array.isArray(body.galleryImages) && body.galleryImages.length > 0) {
      prod.galleryImages = body.galleryImages
        .map((u: unknown) => String(u || '').trim())
        .filter(Boolean);
    }
    if (Array.isArray(body.preparation)) {
      const steps = body.preparation.map((s: unknown) => String(s || '').trim()).filter(Boolean);
      prod.preparation = steps.length > 0 ? steps : undefined;
    } else if (typeof body.preparationText === 'string') {
      const steps = body.preparationText
        .split('\n')
        .map((s: string) => s.trim())
        .filter(Boolean);
      prod.preparation = steps.length > 0 ? steps : undefined;
    }
    if (typeof body.featured === 'boolean') {
      prod.featured = body.featured;
    }
    if (body.nutrition && typeof body.nutrition === 'object') {
      const n = body.nutrition;
      if (typeof n.energyKcal === 'number' && Number.isFinite(n.energyKcal)) {
        prod.nutrition.energyKcal = n.energyKcal;
      }
      if (typeof n.proteinG === 'number' && Number.isFinite(n.proteinG)) {
        prod.nutrition.proteinG = n.proteinG;
      }
      if (typeof n.carbsG === 'number' && Number.isFinite(n.carbsG)) {
        prod.nutrition.carbsG = n.carbsG;
      }
      if (typeof n.dietaryFibreG === 'number' && Number.isFinite(n.dietaryFibreG)) {
        prod.nutrition.dietaryFibreG = n.dietaryFibreG;
      }
      if (typeof n.totalFatG === 'number' && Number.isFinite(n.totalFatG)) {
        prod.nutrition.totalFatG = n.totalFatG;
      }
      if (typeof n.totalSugarsG === 'number' && Number.isFinite(n.totalSugarsG)) {
        prod.nutrition.totalSugarsG = n.totalSugarsG;
      }
      if (typeof n.addedSugarsG === 'number' && Number.isFinite(n.addedSugarsG)) {
        prod.nutrition.addedSugarsG = n.addedSugarsG;
      }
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
