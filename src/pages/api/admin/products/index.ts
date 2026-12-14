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
      const parseNum = (val: unknown, fallback = 0): number => {
        if (val === undefined || val === null || String(val).trim() === '') return fallback;
        const n = Number(val);
        return Number.isFinite(n) ? Math.max(0, n) : fallback;
      };

      const name = String(body.name || '').trim();
      const category = String(body.category || '').trim() || 'Health Drink Mix';
      const netQty = String(body.netQty || '').trim();
      const mrp = Math.max(0, Math.round(parseNum(body.mrp, 0)));
      const stockUnits = Math.round(parseNum(body.stockUnits, 0));
      const lowStockThreshold = Math.max(5, Math.round(parseNum(body.lowStockThreshold, 20)));
      const batchNo = String(body.batchNo || '').trim() || `NE-${Date.now().toString().slice(-6)}`;
      const shortDescription = String(body.shortDescription || '').trim();
      const rawIngredientsText = String(body.rawIngredientsText || '').trim();
      const tagline = String(
        body.tagline || 'Wholesome Everyday Nutrition • 0% Maida • Natural Ingredients'
      ).trim();

      if (name.length < 2 || mrp <= 0) {
        return res.status(400).json({ error: 'Product name and valid MRP (₹) are required.' });
      }

      const primaryImg = String(body.primaryImage || '').trim();
      if (!primaryImg) {
        return res.status(400).json({ error: 'Please upload a front pack photo for this product.' });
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
        : [];

      const rawPrep = Array.isArray(body.preparation)
        ? body.preparation.map((s: unknown) => String(s || '').trim()).filter(Boolean)
        : typeof body.preparationText === 'string'
        ? body.preparationText
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean)
        : [];

      const backImg = String(body.backImage || '').trim();
      const galleryImages = Array.isArray(body.galleryImages) && body.galleryImages.length > 0
        ? body.galleryImages.map((u: unknown) => String(u || '').trim()).filter(Boolean)
        : backImg
        ? [primaryImg, backImg]
        : [primaryImg];

      const mfdDate =
        typeof body.mfdDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.mfdDate.trim())
          ? body.mfdDate.trim()
          : undefined;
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
        rawIngredientsText,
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
          energyKcal: parseNum(body.energyKcal, 0),
          proteinG: parseNum(body.proteinG, 0),
          carbsG: parseNum(body.carbsG, 0),
          totalSugarsG: parseNum(body.totalSugarsG, 0),
          addedSugarsG: parseNum(body.addedSugarsG, 0),
          dietaryFibreG: parseNum(body.dietaryFibreG, 0),
          totalFatG: parseNum(body.totalFatG, 0),
          saturatedFatG: parseNum(body.saturatedFatG, 0),
          transFatG: parseNum(body.transFatG, 0),
          cholesterolMg: parseNum(body.cholesterolMg, 0),
          sodiumMg: parseNum(body.sodiumMg, 0),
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
