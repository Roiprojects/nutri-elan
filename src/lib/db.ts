import fs from 'fs';
import path from 'path';
import { PRODUCTS } from '../data/products';
import {
  BackendDatabase,
  ManagedProduct,
  StoreOrder,
  StoreReview,
  ContactInquiry,
  StoreCoupon,
  StoreSettings,
} from '../types/admin';
import {
  isPostgresConfigured,
  getPostgresDisplayInfo,
  getActivePool,
  getLastPostgresError,
  readFullDatabaseFromPg,
  writeFullDatabaseToPg,
} from './postgres';
import { normalizeCoupon } from './coupons';

const KV_STORAGE_KEY = 'nutrielan:backend:db:v1';

function getLocalStorePath(): string {
  if (process.env.VERCEL === '1') {
    return '/tmp/nutri-elan-store.json';
  }
  return path.join(process.cwd(), 'data', 'store.json');
}

function getKvConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ''), token };
  }
  return null;
}

export function getStorageMode(): {
  mode: 'postgresql' | 'postgresql_fallback' | 'cloud_kv' | 'local_file' | 'serverless_tmp';
  label: string;
  persistentAcrossColdStarts: boolean;
  postgres: ReturnType<typeof getPostgresDisplayInfo> & { lastError: string | null };
} {
  const pgInfo = { ...getPostgresDisplayInfo(), lastError: getLastPostgresError() };

  if (isPostgresConfigured()) {
    if (!pgInfo.lastError) {
      return {
        mode: 'postgresql',
        label: `PostgreSQL (${pgInfo.database} @ ${pgInfo.host}:${pgInfo.port})`,
        persistentAcrossColdStarts: true,
        postgres: pgInfo,
      };
    }
    return {
      mode: 'postgresql_fallback',
      label: `PostgreSQL Configured (Fallback Active — ${pgInfo.host}:${pgInfo.port} unreachable)`,
      persistentAcrossColdStarts: false,
      postgres: pgInfo,
    };
  }

  if (getKvConfig()) {
    return {
      mode: 'cloud_kv',
      label: 'Upstash / Vercel KV Cloud Database',
      persistentAcrossColdStarts: true,
      postgres: pgInfo,
    };
  }
  if (process.env.VERCEL === '1') {
    return {
      mode: 'serverless_tmp',
      label: 'Serverless Warm Store (Configure PostgreSQL env vars for permanent DB)',
      persistentAcrossColdStarts: false,
      postgres: pgInfo,
    };
  }
  return {
    mode: 'local_file',
    label: 'Local Persistent JSON Store (data/store.json)',
    persistentAcrossColdStarts: true,
    postgres: pgInfo,
  };
}

export function buildSeedDatabase(): BackendDatabase {
  const nowIso = new Date().toISOString();

  const products: ManagedProduct[] = PRODUCTS.map((p, idx) => {
    const mfd = new Date();
    mfd.setDate(mfd.getDate() - (15 + idx * 12));
    const exp = new Date(mfd);
    exp.setMonth(exp.getMonth() + (idx === 2 ? 2 : 6));
    return {
      ...p,
      // Give Nutri Ragi Mix realistic low-stock count (28 <= 40) so founders see the live Low-Stock Alert in action right away!
      stockUnits: [185, 220, 28, 195][idx] ?? 150,
      lowStockThreshold: 40,
      batchNo: `NE-2612-0${idx + 1}`,
      mfdDate: mfd.toISOString().slice(0, 10),
      expiryDate: exp.toISOString().slice(0, 10),
      updatedAt: nowIso,
    };
  });

  const orders: StoreOrder[] = [
    {
      id: 'NE-842190',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      customerName: 'Priya Sharma',
      customerEmail: 'priya.sharma@example.com',
      customerPhone: '+91 98765 43210',
      addressType: 'Home',
      address: 'Flat 4B, Green Meadows, Indiranagar 12th Main',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      occasion: 'School Tiffin',
      kitchenNote: 'Please pack freshly sealed bars for school week!',
      items: [
        {
          productId: 'choco-millet-nutri-bar',
          slug: 'choco-millet-nutri-bar',
          name: 'Choco Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 65,
          quantity: 4,
          lineTotal: 260,
        },
        {
          productId: 'ragi-bhel',
          slug: 'ragi-bhel',
          name: 'Ragi Bhel',
          netQty: '30 g',
          unitPrice: 55,
          quantity: 3,
          lineTotal: 165,
        },
      ],
      subtotal: 425,
      couponCode: 'DASARA10',
      discountAmount: 43,
      shippingCharge: 38,
      shippingCourier: 'Shiprocket Surface · Bengaluru Local',
      shippingEtd: 'Dispatched in 3–4 days · 1–2 days transit',
      parcelWeightKg: 0.3,
      grandTotal: 420,
      paymentMethod: 'UPI (GPay)',
      paymentStatus: 'paid',
      status: 'confirmed',
    },
    {
      id: 'NE-841904',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      customerName: 'Anand Kulkarni',
      customerEmail: 'anand.kulkarni@example.com',
      customerPhone: '+91 98450 22119',
      addressType: 'Home',
      address: 'No. 18, 4th Cross, Saraswathipuram',
      city: 'Mysuru',
      state: 'Karnataka',
      pincode: '570009',
      occasion: 'Toddler (1–3 yrs)',
      items: [
        {
          productId: 'nutri-ragi-mix',
          slug: 'nutri-ragi-mix',
          name: 'Nutri Ragi Mix',
          netQty: '75 g',
          unitPrice: 55,
          quantity: 4,
          lineTotal: 220,
        },
        {
          productId: 'millet-nutri-bar',
          slug: 'millet-nutri-bar',
          name: 'Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 55,
          quantity: 2,
          lineTotal: 110,
        },
      ],
      subtotal: 330,
      couponCode: null,
      discountAmount: 0,
      shippingCharge: 52,
      shippingCourier: 'Shiprocket Express · South India',
      shippingEtd: 'Dispatched in 3–4 days · 2–3 days transit',
      parcelWeightKg: 0.45,
      grandTotal: 382,
      paymentMethod: 'Card / Netbanking',
      paymentStatus: 'paid',
      status: 'packed',
    },
    {
      id: 'NE-839512',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 62).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      customerName: 'Deepa Hegde',
      customerEmail: 'deepa.hegde@example.com',
      customerPhone: '+91 99001 77412',
      addressType: 'Work',
      address: 'Suite 302, Oceanic Tech Park, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      occasion: 'Family Evening',
      items: [
        {
          productId: 'choco-millet-nutri-bar',
          slug: 'choco-millet-nutri-bar',
          name: 'Choco Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 65,
          quantity: 2,
          lineTotal: 130,
        },
        {
          productId: 'millet-nutri-bar',
          slug: 'millet-nutri-bar',
          name: 'Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 55,
          quantity: 2,
          lineTotal: 110,
        },
        {
          productId: 'nutri-ragi-mix',
          slug: 'nutri-ragi-mix',
          name: 'Nutri Ragi Mix',
          netQty: '75 g',
          unitPrice: 55,
          quantity: 2,
          lineTotal: 110,
        },
        {
          productId: 'ragi-bhel',
          slug: 'ragi-bhel',
          name: 'Ragi Bhel',
          netQty: '30 g',
          unitPrice: 55,
          quantity: 2,
          lineTotal: 110,
        },
      ],
      subtotal: 460,
      couponCode: 'DASARA10',
      discountAmount: 46,
      shippingCharge: 64,
      shippingCourier: 'Shiprocket Surface · West & Central',
      shippingEtd: 'Dispatched in 3–4 days · 3–4 days transit',
      parcelWeightKg: 0.42,
      grandTotal: 478,
      paymentMethod: 'UPI (PhonePe)',
      paymentStatus: 'paid',
      status: 'shipped',
      shiprocketAwb: 'SR2612839512IN',
    },
    {
      id: 'NE-836401',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 110).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
      customerName: 'Sana Khan',
      customerEmail: 'sana.khan@example.com',
      customerPhone: '+91 97412 66109',
      addressType: 'Home',
      address: 'B-14, Jubilee Hills Road No. 36',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
      occasion: 'School Tiffin',
      items: [
        {
          productId: 'choco-millet-nutri-bar',
          slug: 'choco-millet-nutri-bar',
          name: 'Choco Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 65,
          quantity: 6,
          lineTotal: 390,
        },
        {
          productId: 'millet-nutri-bar',
          slug: 'millet-nutri-bar',
          name: 'Millet Nutri Bar',
          netQty: '30 g',
          unitPrice: 55,
          quantity: 2,
          lineTotal: 110,
        },
      ],
      subtotal: 500,
      couponCode: 'WELCOME10',
      discountAmount: 50,
      shippingCharge: 52,
      shippingCourier: 'Shiprocket Express · South India',
      shippingEtd: 'Dispatched in 3–4 days · 2–3 days transit',
      parcelWeightKg: 0.33,
      grandTotal: 502,
      paymentMethod: 'UPI (GPay)',
      paymentStatus: 'paid',
      status: 'delivered',
      shiprocketAwb: 'SR2612836401IN',
    },
  ];

  const reviews: StoreReview[] = [
    {
      id: 'rev-101',
      orderId: 'NE-836401',
      reviewerName: 'Sana',
      rating: 5,
      tags: ['Easy Ordering', 'Clear Ingredients', 'Love Clean Labels'],
      comment:
        'Nutri Elan products are perfect for school snack boxes. Kids enjoy them and parents feel good too.',
      status: 'approved',
      featured: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    },
    {
      id: 'rev-102',
      orderId: 'NE-839512',
      reviewerName: 'Rohini M.',
      rating: 5,
      tags: ['Great Variety', 'Fast Mobile Checkout'],
      comment:
        'Perfectly crunchy and tasty. A wholesome healthy snack that my whole family enjoys every evening.',
      status: 'approved',
      featured: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    },
  ];

  const inquiries: ContactInquiry[] = [
    {
      id: 'inq-201',
      name: 'Meera Nair',
      email: 'meera.nair@example.com',
      phone: '+91 98801 44512',
      subject: 'Bulk & School Packs',
      message:
        'Hi! We run a preschool in Koramangala and want to order 60 assorted Choco Millet & Nutri Ragi Mix packs for Children’s Day return hampers.',
      status: 'new',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    },
    {
      id: 'inq-202',
      name: 'Karthik Rao',
      email: 'karthik.rao@example.com',
      phone: '+91 96112 33098',
      subject: 'Ingredients & Nutrition',
      message:
        'Can Nutri Ragi Mix be prepared as a warm health drink with milk for a 4-year-old? Excited to hear about your new powder health drink mixes too!',
      status: 'in_progress',
      adminNote: 'Replied on WhatsApp with milk preparation ratios.',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    },
  ];

  const coupons: StoreCoupon[] = [
    {
      id: 'cpn-dasara10',
      code: 'DASARA10',
      couponType: 'all_orders',
      discountType: 'percent',
      percentOff: 10,
      minSubtotal: 399,
      description: '10% OFF on orders above ₹399',
      active: true,
      usageCount: 24,
      createdAt: nowIso,
    },
    {
      id: 'cpn-welcome10',
      code: 'WELCOME10',
      couponType: 'first_time_user',
      discountType: 'percent',
      percentOff: 10,
      minSubtotal: 399,
      description: '10% OFF first family order above ₹399',
      active: true,
      usageCount: 18,
      createdAt: nowIso,
    },
    {
      id: 'cpn-family10',
      code: 'FAMILY10',
      couponType: 'min_quantity',
      discountType: 'percent',
      percentOff: 10,
      minSubtotal: 399,
      minQuantity: 4,
      description: '10% OFF family tiffin box (4+ packs above ₹399)',
      active: true,
      usageCount: 9,
      createdAt: nowIso,
    },
  ];

  const settings: StoreSettings = {
    companyName: 'Nutri Elan Foods',
    supportPhone: '+91 99723 87879',
    supportEmail: 'nutrielanfoods@gmail.com',
    streetAddress: '#3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050',
    dispatchTimeline: '3–4 days',
    pickupPincode: process.env.SHIPROCKET_PICKUP_PINCODE || '560050',
    fssaiMarketing: '11225334001585',
    fssaiManufacturing: '11224999000111',
    whatsappNumber: '919972387879',
    businessHours: 'Mon – Sat · 9:30 AM – 6:30 PM IST',
    gstNumber: '',
    announcementVisible: true,
    announcementText: 'Shiprocket Pan-India Delivery · Dispatched in 3–4 Days',
    announcementPromoCode: 'DASARA10',
    codEnabled: true,
    codExtraFee: 25,
    freeShippingAbove: 0,
    lowStockAlertEnabled: true,
    updatedAt: nowIso,
  };

  return { products, orders, reviews, inquiries, coupons, settings };
}

const globalForDb = globalThis as unknown as { __nutriElanDb?: BackendDatabase };

async function kvGet(): Promise<BackendDatabase | null> {
  const cfg = getKvConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/get/${encodeURIComponent(KV_STORAGE_KEY)}`, {
      headers: { Authorization: `Bearer ${cfg.token}` },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | BackendDatabase | null };
    if (!json.result) return null;
    return typeof json.result === 'string'
      ? (JSON.parse(json.result) as BackendDatabase)
      : json.result;
  } catch {
    return null;
  }
}

async function kvSet(db: BackendDatabase): Promise<void> {
  const cfg = getKvConfig();
  if (!cfg) return;
  try {
    await fetch(`${cfg.url}/set/${encodeURIComponent(KV_STORAGE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(db)),
    });
  } catch {
    // ignore transient kv error
  }
}

export async function readDatabase(): Promise<BackendDatabase> {
  // 1. Primary Production Database: PostgreSQL
  if (isPostgresConfigured()) {
    try {
      const pool = await getActivePool(false);
      if (pool) {
        const pgData = await readFullDatabaseFromPg(pool, buildSeedDatabase);
        globalForDb.__nutriElanDb = pgData;
        return pgData;
      }
    } catch (err) {
      console.error('PostgreSQL read failed, falling back gracefully:', err);
    }
  }

  // 2. Secondary Cloud Option: Upstash / Vercel KV
  const kvCfg = getKvConfig();
  if (kvCfg) {
    const remote = await kvGet();
    if (remote && Array.isArray(remote.products) && Array.isArray(remote.orders)) {
      remote.coupons = (remote.coupons || []).map((c) => normalizeCoupon(c));
      globalForDb.__nutriElanDb = remote;
      return remote;
    }
    const seeded = buildSeedDatabase();
    await kvSet(seeded);
    globalForDb.__nutriElanDb = seeded;
    return seeded;
  }

  // 3. Local / tmp JSON file (always check disk before warm RAM so routes sharing /tmp or data/store.json see latest writes)
  const storePath = getLocalStorePath();
  try {
    if (fs.existsSync(storePath)) {
      const raw = fs.readFileSync(storePath, 'utf8');
      const parsed = JSON.parse(raw) as BackendDatabase;
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.orders)) {
        parsed.coupons = (parsed.coupons || []).map((c) => normalizeCoupon(c));
        globalForDb.__nutriElanDb = parsed;
        return parsed;
      }
    }
  } catch {
    // fall through
  }

  // 4. Warm in-memory cache fallback (if filesystem was unavailable)
  if (globalForDb.__nutriElanDb) {
    globalForDb.__nutriElanDb.coupons = (globalForDb.__nutriElanDb.coupons || []).map((c) =>
      normalizeCoupon(c)
    );
    return globalForDb.__nutriElanDb;
  }

  const seeded = buildSeedDatabase();
  await writeDatabase(seeded);
  return seeded;
}

export async function writeDatabase(db: BackendDatabase): Promise<void> {
  globalForDb.__nutriElanDb = db;

  // 1. Primary Production Database: PostgreSQL
  if (isPostgresConfigured()) {
    try {
      const pool = await getActivePool(false);
      if (pool) {
        await writeFullDatabaseToPg(pool, db);
        return;
      }
    } catch (err) {
      console.error('PostgreSQL write failed, preserving warm fallback:', err);
    }
  }

  // 2. Cloud KV fallback
  if (getKvConfig()) {
    await kvSet(db);
    return;
  }

  // 3. Local / tmp JSON fallback
  const storePath = getLocalStorePath();
  try {
    const dir = path.dirname(storePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(storePath, JSON.stringify(db, null, 2), 'utf8');
  } catch {
    // keep warm in-memory state
  }
}
