import { Pool, PoolClient, PoolConfig } from 'pg';
import {
  BackendDatabase,
  ManagedProduct,
  StoreOrder,
  OrderLineItem,
  StoreReview,
  ContactInquiry,
  StoreCoupon,
  StoreSettings,
  OrderStatus,
} from '../types/admin';
import { normalizeCoupon } from './coupons';

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Nutri Bars',
    net_qty TEXT NOT NULL DEFAULT '30 g',
    mrp INTEGER NOT NULL,
    stock_units INTEGER NOT NULL DEFAULT 100,
    low_stock_threshold INTEGER NOT NULL DEFAULT 40,
    batch_no TEXT NOT NULL DEFAULT '',
    in_stock BOOLEAN NOT NULL DEFAULT TRUE,
    featured BOOLEAN NOT NULL DEFAULT TRUE,
    rating NUMERIC(3, 2) NOT NULL DEFAULT 4.9,
    review_count INTEGER NOT NULL DEFAULT 0,
    primary_image TEXT NOT NULL DEFAULT '',
    short_description TEXT NOT NULL DEFAULT '',
    full_description TEXT NOT NULL DEFAULT '',
    raw_ingredients_text TEXT NOT NULL DEFAULT '',
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    address_type TEXT NOT NULL DEFAULT 'Home',
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode VARCHAR(6) NOT NULL,
    occasion TEXT NOT NULL DEFAULT 'School Tiffin',
    kitchen_note TEXT,
    subtotal INTEGER NOT NULL,
    coupon_code TEXT,
    discount_amount INTEGER NOT NULL DEFAULT 0,
    shipping_charge INTEGER NOT NULL DEFAULT 0,
    shipping_courier TEXT NOT NULL DEFAULT 'Shiprocket Courier',
    shipping_etd TEXT NOT NULL DEFAULT 'Dispatched in 3–4 days',
    parcel_weight_kg NUMERIC(6, 2) NOT NULL DEFAULT 0.50,
    grand_total INTEGER NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'paid',
    status TEXT NOT NULL DEFAULT 'confirmed',
    shiprocket_order_id TEXT,
    shiprocket_awb TEXT,
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    slug TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    net_qty TEXT NOT NULL DEFAULT '30 g',
    unit_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    line_total INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)`,
  `CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id)`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    reviewer_name TEXT NOT NULL,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    comment TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    admin_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS coupons (
    id TEXT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    percent_off INTEGER NOT NULL CHECK (percent_off BETWEEN 1 AND 90),
    min_subtotal INTEGER NOT NULL DEFAULT 0,
    description TEXT NOT NULL DEFAULT '',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    usage_count INTEGER NOT NULL DEFAULT 0,
    rules JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS rules JSONB NOT NULL DEFAULT '{}'::jsonb`,
  `CREATE TABLE IF NOT EXISTS store_settings (
    id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    company_name TEXT NOT NULL,
    support_phone TEXT NOT NULL,
    support_email TEXT NOT NULL,
    street_address TEXT NOT NULL,
    dispatch_timeline TEXT NOT NULL,
    pickup_pincode VARCHAR(6) NOT NULL,
    fssai_marketing TEXT NOT NULL DEFAULT '',
    fssai_manufacturing TEXT NOT NULL DEFAULT '',
    whatsapp_number TEXT NOT NULL DEFAULT '',
    extras JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `ALTER TABLE store_settings ADD COLUMN IF NOT EXISTS extras JSONB NOT NULL DEFAULT '{}'::jsonb`,
  `CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
];

export function isPostgresConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      (process.env.PGHOST && process.env.PGDATABASE && process.env.PGUSER && process.env.PGPASSWORD)
  );
}

export function getPostgresDisplayInfo(): {
  configured: boolean;
  host: string;
  port: number;
  database: string;
  user: string;
} {
  if (process.env.DATABASE_URL) {
    try {
      const u = new URL(process.env.DATABASE_URL);
      return {
        configured: true,
        host: u.hostname,
        port: Number(u.port || 5432),
        database: u.pathname.replace(/^\//, ''),
        user: decodeURIComponent(u.username),
      };
    } catch {
      return {
        configured: true,
        host: 'DATABASE_URL',
        port: 5432,
        database: 'postgres',
        user: 'configured',
      };
    }
  }
  return {
    configured: isPostgresConfigured(),
    host: process.env.PGHOST || 'not-set',
    port: Number(process.env.PGPORT || 5432),
    database: process.env.PGDATABASE || 'not-set',
    user: process.env.PGUSER || 'not-set',
  };
}

function buildPoolConfig(useSsl: boolean): PoolConfig {
  const base: PoolConfig = {
    max: 5,
    idleTimeoutMillis: 15000,
    connectionTimeoutMillis: 1200,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
  };

  if (process.env.DATABASE_URL) {
    return { ...base, connectionString: process.env.DATABASE_URL };
  }

  return {
    ...base,
    host: process.env.PGHOST,
    port: Number(process.env.PGPORT || 5432),
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
  };
}

const globalForPg = globalThis as unknown as {
  __nutriPgPool?: Pool | null;
  __nutriPgSchemaReady?: boolean;
  __nutriPgLastError?: string | null;
  __nutriPgRetryAfter?: number;
};

export function getLastPostgresError(): string | null {
  return globalForPg.__nutriPgLastError ?? null;
}

export async function getActivePool(forceRetry = false): Promise<Pool | null> {
  if (!isPostgresConfigured()) return null;

  // Brief backoff (20s) after a connection timeout so storefront pages stay snappy
  if (
    !forceRetry &&
    globalForPg.__nutriPgRetryAfter &&
    Date.now() < globalForPg.__nutriPgRetryAfter
  ) {
    return null;
  }

  if (globalForPg.__nutriPgPool) {
    return globalForPg.__nutriPgPool;
  }

  const sslEnv = (process.env.PGSSLMODE || 'prefer').toLowerCase();
  const attempts =
    sslEnv === 'disable'
      ? [false]
      : sslEnv === 'require'
      ? [true]
      : [true, false];

  let lastErr = 'Unable to connect to PostgreSQL.';
  for (const useSsl of attempts) {
    const candidate = new Pool(buildPoolConfig(useSsl));
    try {
      const client = await candidate.connect();
      await client.query('SELECT 1');
      client.release();
      globalForPg.__nutriPgPool = candidate;
      globalForPg.__nutriPgLastError = null;
      globalForPg.__nutriPgRetryAfter = 0;
      return candidate;
    } catch (err) {
      lastErr = err instanceof Error ? err.message : String(err);
      await candidate.end().catch(() => {});
      // If TCP itself timed out or was refused, retrying without SSL won't succeed
      if (/timeout|ETIMEDOUT|ECONNREFUSED|ENOTFOUND/i.test(lastErr)) {
        break;
      }
    }
  }

  globalForPg.__nutriPgLastError = lastErr;
  globalForPg.__nutriPgRetryAfter = Date.now() + 180_000;
  return null;
}

async function runSchemaInit(client: PoolClient): Promise<void> {
  for (const sql of SCHEMA_STATEMENTS) {
    await client.query(sql);
  }
}

export async function writeFullDatabaseToPg(
  pool: Pool,
  db: BackendDatabase
): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (!globalForPg.__nutriPgSchemaReady) {
      await runSchemaInit(client);
      globalForPg.__nutriPgSchemaReady = true;
    }

    // 1. Products (upsert + remove deleted)
    const productIds = db.products.map((p) => p.id);
    if (productIds.length > 0) {
      await client.query('DELETE FROM products WHERE NOT (id = ANY($1::text[]))', [productIds]);
    }
    for (const p of db.products) {
      await client.query(
        `INSERT INTO products (
          id, slug, name, tagline, category, net_qty, mrp, stock_units,
          low_stock_threshold, batch_no, in_stock, featured, rating, review_count,
          primary_image, short_description, full_description, raw_ingredients_text,
          payload, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          name = EXCLUDED.name,
          tagline = EXCLUDED.tagline,
          category = EXCLUDED.category,
          net_qty = EXCLUDED.net_qty,
          mrp = EXCLUDED.mrp,
          stock_units = EXCLUDED.stock_units,
          low_stock_threshold = EXCLUDED.low_stock_threshold,
          batch_no = EXCLUDED.batch_no,
          in_stock = EXCLUDED.in_stock,
          featured = EXCLUDED.featured,
          rating = EXCLUDED.rating,
          review_count = EXCLUDED.review_count,
          primary_image = EXCLUDED.primary_image,
          short_description = EXCLUDED.short_description,
          full_description = EXCLUDED.full_description,
          raw_ingredients_text = EXCLUDED.raw_ingredients_text,
          payload = EXCLUDED.payload,
          updated_at = EXCLUDED.updated_at`,
        [
          p.id,
          p.slug,
          p.name,
          p.tagline,
          p.category,
          p.netQty,
          p.mrp,
          p.stockUnits,
          p.lowStockThreshold,
          p.batchNo,
          p.inStock,
          p.featured,
          p.rating,
          p.reviewCount,
          p.primaryImage,
          p.shortDescription,
          p.fullDescription,
          p.rawIngredientsText,
          JSON.stringify(p),
          p.updatedAt || new Date().toISOString(),
        ]
      );
    }

    // 2. Orders + Order Items
    for (const o of db.orders) {
      await client.query(
        `INSERT INTO orders (
          id, customer_name, customer_email, customer_phone, address_type,
          address, city, state, pincode, occasion, kitchen_note, subtotal,
          coupon_code, discount_amount, shipping_charge, shipping_courier,
          shipping_etd, parcel_weight_kg, grand_total, payment_method,
          payment_status, status, shiprocket_order_id, shiprocket_awb,
          admin_notes, created_at, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26,$27
        )
        ON CONFLICT (id) DO UPDATE SET
          status = EXCLUDED.status,
          payment_status = EXCLUDED.payment_status,
          shipping_courier = EXCLUDED.shipping_courier,
          shiprocket_order_id = EXCLUDED.shiprocket_order_id,
          shiprocket_awb = EXCLUDED.shiprocket_awb,
          admin_notes = EXCLUDED.admin_notes,
          updated_at = EXCLUDED.updated_at`,
        [
          o.id,
          o.customerName,
          o.customerEmail,
          o.customerPhone,
          o.addressType,
          o.address,
          o.city,
          o.state,
          o.pincode,
          o.occasion,
          o.kitchenNote || null,
          o.subtotal,
          o.couponCode || null,
          o.discountAmount,
          o.shippingCharge,
          o.shippingCourier,
          o.shippingEtd,
          o.parcelWeightKg,
          o.grandTotal,
          o.paymentMethod,
          o.paymentStatus,
          o.status,
          o.shiprocketOrderId || null,
          o.shiprocketAwb || null,
          o.adminNotes || null,
          o.createdAt,
          o.updatedAt,
        ]
      );

      await client.query('DELETE FROM order_items WHERE order_id = $1', [o.id]);
      for (const it of o.items) {
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, slug, name, net_qty, unit_price, quantity, line_total
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
          [o.id, it.productId, it.slug, it.name, it.netQty, it.unitPrice, it.quantity, it.lineTotal]
        );
      }
    }

    // 3. Reviews
    const reviewIds = db.reviews.map((r) => r.id);
    if (reviewIds.length > 0) {
      await client.query('DELETE FROM reviews WHERE NOT (id = ANY($1::text[]))', [reviewIds]);
    } else {
      await client.query('DELETE FROM reviews');
    }
    for (const r of db.reviews) {
      await client.query(
        `INSERT INTO reviews (id, order_id, reviewer_name, rating, tags, comment, status, featured, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (id) DO UPDATE SET
           status = EXCLUDED.status,
           featured = EXCLUDED.featured,
           comment = EXCLUDED.comment`,
        [
          r.id,
          r.orderId,
          r.reviewerName,
          r.rating,
          JSON.stringify(r.tags),
          r.comment,
          r.status,
          r.featured,
          r.createdAt,
        ]
      );
    }

    // 4. Inquiries
    const inqIds = db.inquiries.map((i) => i.id);
    if (inqIds.length > 0) {
      await client.query('DELETE FROM inquiries WHERE NOT (id = ANY($1::text[]))', [inqIds]);
    } else {
      await client.query('DELETE FROM inquiries');
    }
    for (const inq of db.inquiries) {
      await client.query(
        `INSERT INTO inquiries (id, name, email, phone, subject, message, status, admin_note, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (id) DO UPDATE SET
           status = EXCLUDED.status,
           admin_note = EXCLUDED.admin_note`,
        [
          inq.id,
          inq.name,
          inq.email,
          inq.phone,
          inq.subject,
          inq.message,
          inq.status,
          inq.adminNote || null,
          inq.createdAt,
        ]
      );
    }

    // 5. Coupons
    const cpnIds = db.coupons.map((c) => c.id);
    if (cpnIds.length > 0) {
      await client.query('DELETE FROM coupons WHERE NOT (id = ANY($1::text[]))', [cpnIds]);
    } else {
      await client.query('DELETE FROM coupons');
    }
    for (const c of db.coupons) {
      const safePct = Math.max(1, Math.min(90, Math.round(c.percentOff || 10)));
      const rulesPayload = {
        couponType: c.couponType || 'all_orders',
        discountType: c.discountType || 'percent',
        flatAmount: c.flatAmount,
        maxDiscount: c.maxDiscount,
        productIds: c.productIds,
        category: c.category,
        minQuantity: c.minQuantity,
        expiresAt: c.expiresAt,
        maxUses: c.maxUses,
      };
      await client.query(
        `INSERT INTO coupons (id, code, percent_off, min_subtotal, description, active, usage_count, rules, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (id) DO UPDATE SET
           percent_off = EXCLUDED.percent_off,
           min_subtotal = EXCLUDED.min_subtotal,
           description = EXCLUDED.description,
           active = EXCLUDED.active,
           usage_count = EXCLUDED.usage_count,
           rules = EXCLUDED.rules`,
        [
          c.id,
          c.code,
          safePct,
          c.minSubtotal,
          c.description,
          c.active,
          c.usageCount,
          JSON.stringify(rulesPayload),
          c.createdAt,
        ]
      );
    }

    // 6. Store Settings
    const s = db.settings;
    const extras = {
      businessHours: s.businessHours,
      gstNumber: s.gstNumber,
      announcementVisible: s.announcementVisible,
      announcementText: s.announcementText,
      announcementPromoCode: s.announcementPromoCode,
      codEnabled: s.codEnabled,
      codExtraFee: s.codExtraFee,
      freeShippingAbove: s.freeShippingAbove,
      lowStockAlertEnabled: s.lowStockAlertEnabled,
      adminPasswordHash: s.adminPasswordHash,
    };
    await client.query(
      `INSERT INTO store_settings (
        id, company_name, support_phone, support_email, street_address,
        dispatch_timeline, pickup_pincode, fssai_marketing, fssai_manufacturing,
        whatsapp_number, extras, updated_at
      ) VALUES (1,$1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      ON CONFLICT (id) DO UPDATE SET
        company_name = EXCLUDED.company_name,
        support_phone = EXCLUDED.support_phone,
        support_email = EXCLUDED.support_email,
        street_address = EXCLUDED.street_address,
        dispatch_timeline = EXCLUDED.dispatch_timeline,
        pickup_pincode = EXCLUDED.pickup_pincode,
        fssai_marketing = EXCLUDED.fssai_marketing,
        fssai_manufacturing = EXCLUDED.fssai_manufacturing,
        whatsapp_number = EXCLUDED.whatsapp_number,
        extras = EXCLUDED.extras,
        updated_at = EXCLUDED.updated_at`,
      [
        s.companyName,
        s.supportPhone,
        s.supportEmail,
        s.streetAddress,
        s.dispatchTimeline,
        s.pickupPincode,
        s.fssaiMarketing,
        s.fssaiManufacturing,
        s.whatsappNumber,
        JSON.stringify(extras),
        s.updatedAt,
      ]
    );

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function readFullDatabaseFromPg(
  pool: Pool,
  seedFactory: () => BackendDatabase
): Promise<BackendDatabase> {
  const client = await pool.connect();
  try {
    if (!globalForPg.__nutriPgSchemaReady) {
      await runSchemaInit(client);
      globalForPg.__nutriPgSchemaReady = true;
    }

    const prodCheck = await client.query('SELECT COUNT(*)::int AS cnt FROM products');
    const settingsCheck = await client.query('SELECT COUNT(*)::int AS cnt FROM store_settings');
    client.release();

    // Auto-seed relational tables once on a brand-new database
    if (prodCheck.rows[0].cnt === 0 || settingsCheck.rows[0].cnt === 0) {
      const seeded = seedFactory();
      await writeFullDatabaseToPg(pool, seeded);
      return seeded;
    }
  } catch (err) {
    client.release();
    throw err;
  }

  const [prodRes, ordRes, itemsRes, revRes, inqRes, cpnRes, setRes] = await Promise.all([
    pool.query('SELECT * FROM products ORDER BY id ASC'),
    pool.query('SELECT * FROM orders ORDER BY created_at DESC'),
    pool.query('SELECT * FROM order_items ORDER BY id ASC'),
    pool.query('SELECT * FROM reviews ORDER BY created_at DESC'),
    pool.query('SELECT * FROM inquiries ORDER BY created_at DESC'),
    pool.query('SELECT * FROM coupons ORDER BY created_at DESC'),
    pool.query('SELECT * FROM store_settings WHERE id = 1'),
  ]);

  const itemsByOrder = new Map<string, OrderLineItem[]>();
  for (const row of itemsRes.rows) {
    const arr = itemsByOrder.get(row.order_id) || [];
    arr.push({
      productId: row.product_id,
      slug: row.slug,
      name: row.name,
      netQty: row.net_qty,
      unitPrice: Number(row.unit_price),
      quantity: Number(row.quantity),
      lineTotal: Number(row.line_total),
    });
    itemsByOrder.set(row.order_id, arr);
  }

  const products: ManagedProduct[] = prodRes.rows.map((r) => {
    const base = (typeof r.payload === 'object' && r.payload ? r.payload : {}) as ManagedProduct;
    return {
      ...base,
      id: r.id,
      slug: r.slug,
      name: r.name,
      tagline: r.tagline,
      category: r.category,
      netQty: r.net_qty,
      mrp: Number(r.mrp),
      stockUnits: Number(r.stock_units),
      lowStockThreshold: Number(r.low_stock_threshold),
      batchNo: r.batch_no,
      inStock: Boolean(r.in_stock),
      featured: Boolean(r.featured),
      rating: Number(r.rating),
      reviewCount: Number(r.review_count),
      primaryImage: r.primary_image,
      shortDescription: r.short_description,
      fullDescription: r.full_description,
      rawIngredientsText: r.raw_ingredients_text,
      updatedAt: new Date(r.updated_at).toISOString(),
    };
  });

  const orders: StoreOrder[] = ordRes.rows.map((r) => ({
    id: r.id,
    createdAt: new Date(r.created_at).toISOString(),
    updatedAt: new Date(r.updated_at).toISOString(),
    customerName: r.customer_name,
    customerEmail: r.customer_email,
    customerPhone: r.customer_phone,
    addressType: r.address_type === 'Work' || r.address_type === 'Other' ? r.address_type : 'Home',
    address: r.address,
    city: r.city,
    state: r.state,
    pincode: r.pincode,
    occasion: r.occasion,
    kitchenNote: r.kitchen_note || undefined,
    items: itemsByOrder.get(r.id) || [],
    subtotal: Number(r.subtotal),
    couponCode: r.coupon_code || null,
    discountAmount: Number(r.discount_amount),
    shippingCharge: Number(r.shipping_charge),
    shippingCourier: r.shipping_courier,
    shippingEtd: r.shipping_etd,
    parcelWeightKg: Number(r.parcel_weight_kg),
    grandTotal: Number(r.grand_total),
    paymentMethod: r.payment_method,
    paymentStatus: r.payment_status,
    status: r.status as OrderStatus,
    shiprocketOrderId: r.shiprocket_order_id || undefined,
    shiprocketAwb: r.shiprocket_awb || undefined,
    adminNotes: r.admin_notes || undefined,
  }));

  const reviews: StoreReview[] = revRes.rows.map((r) => ({
    id: r.id,
    orderId: r.order_id,
    reviewerName: r.reviewer_name,
    rating: Number(r.rating),
    tags: Array.isArray(r.tags) ? r.tags : [],
    comment: r.comment,
    status: r.status,
    featured: Boolean(r.featured),
    createdAt: new Date(r.created_at).toISOString(),
  }));

  const inquiries: ContactInquiry[] = inqRes.rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    phone: r.phone,
    subject: r.subject,
    message: r.message,
    status: r.status,
    adminNote: r.admin_note || undefined,
    createdAt: new Date(r.created_at).toISOString(),
  }));

  const coupons: StoreCoupon[] = cpnRes.rows.map((r) => {
    const rules = (typeof r.rules === 'object' && r.rules ? r.rules : {}) as Partial<StoreCoupon>;
    return normalizeCoupon({
      ...rules,
      id: r.id,
      code: r.code,
      percentOff: Number(r.percent_off),
      minSubtotal: Number(r.min_subtotal),
      description: r.description,
      active: Boolean(r.active),
      usageCount: Number(r.usage_count),
      createdAt: new Date(r.created_at).toISOString(),
    });
  });

  const sr = setRes.rows[0];
  const defaultSettings = seedFactory().settings;
  const ex = (sr && typeof sr.extras === 'object' && sr.extras ? sr.extras : {}) as Partial<StoreSettings>;
  const settings: StoreSettings = sr
    ? {
        ...defaultSettings,
        companyName: sr.company_name,
        supportPhone: sr.support_phone,
        supportEmail: sr.support_email,
        streetAddress: sr.street_address,
        dispatchTimeline: sr.dispatch_timeline,
        pickupPincode: sr.pickup_pincode,
        fssaiMarketing: sr.fssai_marketing,
        fssaiManufacturing: sr.fssai_manufacturing,
        whatsappNumber: sr.whatsapp_number,
        businessHours: ex.businessHours ?? defaultSettings.businessHours,
        gstNumber: ex.gstNumber ?? defaultSettings.gstNumber,
        announcementVisible: ex.announcementVisible ?? defaultSettings.announcementVisible,
        announcementText: ex.announcementText ?? defaultSettings.announcementText,
        announcementPromoCode: ex.announcementPromoCode ?? defaultSettings.announcementPromoCode,
        codEnabled: ex.codEnabled ?? defaultSettings.codEnabled,
        codExtraFee: typeof ex.codExtraFee === 'number' ? ex.codExtraFee : defaultSettings.codExtraFee,
        freeShippingAbove:
          typeof ex.freeShippingAbove === 'number'
            ? ex.freeShippingAbove
            : defaultSettings.freeShippingAbove,
        lowStockAlertEnabled: ex.lowStockAlertEnabled ?? defaultSettings.lowStockAlertEnabled,
        adminPasswordHash: ex.adminPasswordHash,
        updatedAt: new Date(sr.updated_at).toISOString(),
      }
    : defaultSettings;

  return { products, orders, reviews, inquiries, coupons, settings };
}

export async function testPostgresHealth(seedFactory: () => BackendDatabase): Promise<{
  connected: boolean;
  configured: boolean;
  host: string;
  port: number;
  database: string;
  user: string;
  version?: string;
  tables?: Record<string, number>;
  error?: string;
}> {
  const info = getPostgresDisplayInfo();
  if (!info.configured) {
    return { ...info, connected: false, error: 'PostgreSQL environment variables are not set.' };
  }

  try {
    const pool = await getActivePool(true);
    if (!pool) {
      return {
        ...info,
        connected: false,
        error: getLastPostgresError() || 'Unable to reach PostgreSQL server on port 5432.',
      };
    }

    // Ensure schema + initial seed exist when testing
    await readFullDatabaseFromPg(pool, seedFactory);

    const verRes = await pool.query('SELECT version()');
    const counts = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS c FROM products'),
      pool.query('SELECT COUNT(*)::int AS c FROM orders'),
      pool.query('SELECT COUNT(*)::int AS c FROM order_items'),
      pool.query('SELECT COUNT(*)::int AS c FROM reviews'),
      pool.query('SELECT COUNT(*)::int AS c FROM inquiries'),
      pool.query('SELECT COUNT(*)::int AS c FROM coupons'),
      pool.query('SELECT COUNT(*)::int AS c FROM store_settings'),
      pool.query('SELECT COUNT(*)::int AS c FROM customers'),
    ]);

    return {
      ...info,
      connected: true,
      version: String(verRes.rows[0]?.version || '').split(',')[0],
      tables: {
        products: counts[0].rows[0].c,
        orders: counts[1].rows[0].c,
        order_items: counts[2].rows[0].c,
        reviews: counts[3].rows[0].c,
        inquiries: counts[4].rows[0].c,
        coupons: counts[5].rows[0].c,
        store_settings: counts[6].rows[0].c,
        customers: counts[7].rows[0].c,
      },
    };
  } catch (err) {
    return {
      ...info,
      connected: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
