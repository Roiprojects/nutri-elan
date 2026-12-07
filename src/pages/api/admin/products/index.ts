import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../../../../lib/adminAuth';
import { readDatabase, writeDatabase } from '../../../../lib/db';
import { ManagedProduct } from '../../../../types/admin';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAdmin(req, res)) return;

  if (req.method === 'GET') {
    const db = await readDatabase();
    return res.status(200).json({ products: db.products });
  }

  if (req.method === 'POST') {
    try {
      const body = req.body || {};
      const name = String(body.name || '').trim();
      const category = String(body.category || 'Porridge & Health Mix').trim();
      const netQty = String(body.netQty || '100 g').trim();
      const mrp = Math.max(1, Math.round(Number(body.mrp) || 0));
      const stockUnits = Math.max(0, Math.round(Number(body.stockUnits) || 100));
      const lowStockThreshold = Math.max(5, Math.round(Number(body.lowStockThreshold) || 30));
      const batchNo = String(body.batchNo || `NE-${Date.now().toString().slice(-6)}`).trim();
      const shortDescription = String(body.shortDescription || '').trim();
      const rawIngredientsText = String(body.rawIngredientsText || '').trim();
      const tagline = String(
        body.tagline || 'Wholesome Everyday Nutrition • 0% Maida • Natural Ingredients'
      ).trim();

      if (name.length < 2 || mrp <= 0) {
        return res.status(400).json({ error: 'Product name and valid MRP (₹) are required.' });
      }

      const db = await readDatabase();
      let slug = slugify(name) || `product-${Date.now().toString(36)}`;
      if (db.products.some((p) => p.slug === slug)) {
        slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
      }

      const ingList = rawIngredientsText
        ? rawIngredientsText
            .split(',')
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
        : ['sprouted ragi', 'ancient millets', 'roasted nuts', 'natural sweeteners'];

      const rawPrep = Array.isArray(body.preparation)
        ? body.preparation.map((s: unknown) => String(s || '').trim()).filter(Boolean)
        : typeof body.preparationText === 'string'
        ? body.preparationText
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean)
        : [];

      const primaryImg =
        String(body.primaryImage || '').trim() || '/products/studio/nutri-ragi-mix-hero.webp';
      const backImg = String(body.backImage || '').trim();
      const galleryImages = Array.isArray(body.galleryImages) && body.galleryImages.length > 0
        ? body.galleryImages.map((u: unknown) => String(u || '').trim()).filter(Boolean)
        : backImg
        ? [primaryImg, backImg]
        : [primaryImg];

      const mfdDate =
        typeof body.mfdDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.mfdDate.trim())
          ? body.mfdDate.trim()
          : new Date().toISOString().slice(0, 10);
      const expiryDate =
        typeof body.expiryDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.expiryDate.trim())
          ? body.expiryDate.trim()
          : undefined;

      const nowIso = new Date().toISOString();
      const newProduct: ManagedProduct = {
        id: slug,
        slug,
        name,
        tagline,
        shortDescription:
          shortDescription ||
          'Wholesome small-batch recipe crafted in Bengaluru by Nutri Elan Foods using whole grains, nuts & natural ingredients.',
        fullDescription:
          String(body.fullDescription || '').trim() ||
          shortDescription ||
          'Crafted in Bengaluru by Nutri Elan Foods with 100% honest ingredients, zero maida, and zero artificial preservatives.',
        mrp,
        netQty,
        category,
        fssaiNumber: db.settings.fssaiMarketing,
        marketingFssai: db.settings.fssaiMarketing,
        manufacturer: `${db.settings.companyName.toUpperCase()}, ${db.settings.streetAddress}`,
        marketingBy: `${db.settings.companyName.toUpperCase()}, ${db.settings.streetAddress}`,
        customerCare: db.settings.supportPhone,
        ingredients: ingList,
        rawIngredientsText:
          rawIngredientsText ||
          'Sprouted Ragi, Ancient Millets, Roasted Nuts, Seeds & Natural Spices.',
        allergens: body.allergens
          ? Array.isArray(body.allergens)
            ? body.allergens.map((a: unknown) => String(a || '').trim()).filter(Boolean)
            : [String(body.allergens).trim()]
          : ['Prepared in a facility that handles tree nuts and grains.'],
        highlights: Array.isArray(body.highlights) && body.highlights.length > 0
          ? body.highlights.map((h: unknown) => String(h || '').trim()).filter(Boolean)
          : [
              '0% Maida & Zero Preservatives',
              '100% Natural Ingredients',
              'Small-Batch Bengaluru Kitchen',
              'FSSAI Certified',
            ],
        preparation: rawPrep.length > 0 ? rawPrep : undefined,
        nutrition: {
          servingSize: '100 g',
          energyKcal: Number(body.energyKcal) || 375,
          proteinG: Number(body.proteinG) || 11.0,
          carbsG: Number(body.carbsG) || 68.0,
          totalSugarsG: Number(body.totalSugarsG) || 2.0,
          addedSugarsG: Number(body.addedSugarsG) || 0.0,
          dietaryFibreG: Number(body.dietaryFibreG) || 7.2,
          totalFatG: Number(body.totalFatG) || 5.5,
          saturatedFatG: 1.1,
          transFatG: 0.0,
          cholesterolMg: 0.0,
          sodiumMg: 15.0,
        },
        primaryImage: primaryImg,
        galleryImages,
        inStock: stockUnits > 0,
        featured: true,
        rating: 5.0,
        reviewCount: 0,
        stockUnits,
        lowStockThreshold,
        batchNo,
        mfdDate,
        expiryDate,
        updatedAt: nowIso,
      };

      db.products.push(newProduct);
      await writeDatabase(db);
      return res.status(201).json({ ok: true, product: newProduct });
    } catch {
      return res.status(500).json({ error: 'Unable to create product.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
