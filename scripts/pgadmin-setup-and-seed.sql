-- ============================================================================
-- Nutri Elan Foods — Complete PostgreSQL Schema + Initial Seed Script
-- Database: nutr79910_nutrielan
-- Safe to run repeatedly (idempotent: IF NOT EXISTS + ON CONFLICT DO NOTHING)
-- Paste & execute inside https://pgadmin.roiclients.co.in/ (Query Tool -> F5)
-- or run via `npm run db:init` once TCP port 5432 is reachable.
-- ============================================================================

-- 1. PRODUCTS
CREATE TABLE IF NOT EXISTS products (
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
);

-- 2. ORDERS
CREATE TABLE IF NOT EXISTS orders (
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
);

-- 3. ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  slug TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  net_qty TEXT NOT NULL DEFAULT '30 g',
  unit_price INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  line_total INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- 4. REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL,
  reviewer_name TEXT NOT NULL,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  comment TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);

-- 5. INQUIRIES
CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  admin_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);

-- 6. COUPONS
CREATE TABLE IF NOT EXISTS coupons (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  percent_off INTEGER NOT NULL CHECK (percent_off BETWEEN 1 AND 90),
  min_subtotal INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  usage_count INTEGER NOT NULL DEFAULT 0,
  rules JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE coupons ADD COLUMN IF NOT EXISTS rules JSONB NOT NULL DEFAULT '{}'::jsonb;

-- 7. STORE SETTINGS
CREATE TABLE IF NOT EXISTS store_settings (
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
);

ALTER TABLE store_settings ADD COLUMN IF NOT EXISTS extras JSONB NOT NULL DEFAULT '{}'::jsonb;

-- 8. CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- SEED DATA (Idempotent — Safe if tables already have rows)
-- ============================================================================

INSERT INTO store_settings (
  id, company_name, support_phone, support_email, street_address,
  dispatch_timeline, pickup_pincode, fssai_marketing, fssai_manufacturing,
  whatsapp_number, extras
) VALUES (
  1,
  'Nutri Elan Foods',
  '+91 99723 87879',
  'nutrielanfoods@gmail.com',
  '#3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050',
  '3–4 days',
  '560050',
  '11225334001585',
  '11224999000111',
  '919972387879',
  '{
    "businessHours": "Mon – Sat · 9:30 AM – 6:30 PM IST",
    "gstNumber": "",
    "announcementVisible": true,
    "announcementText": "Shiprocket Pan-India Delivery · Dispatched in 3–4 Days",
    "announcementPromoCode": "DASARA10",
    "codEnabled": true,
    "codExtraFee": 25,
    "freeShippingAbove": 0,
    "lowStockAlertEnabled": true
  }'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO coupons (id, code, percent_off, min_subtotal, description, active, usage_count, rules)
VALUES
  ('cp-dasara', 'DASARA10', 10, 399, '10% OFF on orders above ₹399', TRUE, 24, '{"couponType":"all_orders","discountType":"percent"}'::jsonb),
  ('cp-welcome', 'WELCOME10', 10, 399, '10% OFF first family order above ₹399', TRUE, 18, '{"couponType":"first_time_user","discountType":"percent"}'::jsonb),
  ('cp-family', 'FAMILY10', 10, 399, '10% OFF family tiffin box (4+ packs above ₹399)', TRUE, 9, '{"couponType":"min_quantity","discountType":"percent","minQuantity":4}'::jsonb)
ON CONFLICT (code) DO NOTHING;

INSERT INTO products (
  id, slug, name, tagline, category, net_qty, mrp, stock_units, low_stock_threshold,
  batch_no, in_stock, featured, rating, review_count, primary_image,
  short_description, full_description, raw_ingredients_text, payload
) VALUES
  (
    'choco-millet-nutri-bar',
    'choco-millet-nutri-bar',
    'Choco Millet Nutri Bar',
    'Delicious & Healthy for Kids • No Junk Just Crunch',
    'Nutri Bars',
    '30 g',
    65,
    185,
    40,
    'NE-2612-01',
    TRUE,
    TRUE,
    4.9,
    38,
    '/products/studio/choco-millet-hero.webp',
    'Rich velvety cocoa blended with ancient crunchy millets, premium almonds, and naturally sweetened with dates. Dipped in chocolatey goodness.',
    'Our Choco Millet Nutri Bar combines rich velvety cocoa with crunchy millets, almonds, and naturally sweet dates — zero maida, zero preservatives.',
    'Dates, Cocoa Extract Liquid, Cocoa Powder, Dates Syrup, Honey, Little Millet, Cardamom, Almonds, Pumpkin Seeds, Ghee, Jaggery, Jowar Millet, Crisp Rolled Oats, Guar Gum, Yellow Raisins, Cashews.',
    '{"mfdDate":"2026-11-22","expiryDate":"2027-05-22","galleryImages":["/products/studio/choco-millet-hero.webp","/products/studio/choco-millet-back.webp"],"videoUrl":"/nutrielan/videos/choco-millet-nutri-bar.mp4","videoFocusClass":"object-[66%_50%]","fssaiNumber":"11224999000111","marketingFssai":"11225334001585","nutrition":{"servingSize":"100 g","energyKcal":356.4,"proteinG":8.95,"carbsG":56.61,"totalSugarsG":35.44,"addedSugarsG":16.84,"dietaryFibreG":4.54,"totalFatG":15.9,"saturatedFatG":3.11,"transFatG":0.05,"cholesterolMg":6.0,"sodiumMg":26.87}}'::jsonb
  ),
  (
    'millet-nutri-bar',
    'millet-nutri-bar',
    'Millet Nutri Bar',
    'Delicious & Healthy for Kids • Wholesome Ancient Grains',
    'Nutri Bars',
    '30 g',
    55,
    220,
    40,
    'NE-2612-02',
    TRUE,
    TRUE,
    4.8,
    42,
    '/products/studio/millet-bar-hero.webp',
    'Handcrafted power snack of little millet, jowar, dates, almonds, honey, and iron-rich jaggery. Zero refined sugar or preservatives.',
    'Specially crafted for growing kids with ancient millets, naturally sweet dates, almonds, and iron-rich jaggery.',
    'Dates, Dates Syrup, Honey, Little Millet, Cardamom, Almonds, Pumpkin Seeds, Ghee, Jaggery, Jowar Millet, Crisp Rolled Oats, Guar Gum, Yellow Raisins, Cashews.',
    '{"mfdDate":"2026-11-10","expiryDate":"2027-05-10","galleryImages":["/products/studio/millet-bar-hero.webp","/products/studio/millet-bar-back.webp"],"videoUrl":"/nutrielan/videos/millet-nutri-bar.mp4","videoFocusClass":"object-[65%_50%]","fssaiNumber":"11224999000111","marketingFssai":"11225334001585","nutrition":{"servingSize":"100 g","energyKcal":471.17,"proteinG":11.38,"carbsG":46.3,"totalSugarsG":31.57,"addedSugarsG":15.42,"dietaryFibreG":6.31,"totalFatG":26.48,"saturatedFatG":6.72,"transFatG":0.08,"cholesterolMg":3.67,"sodiumMg":16.03}}'::jsonb
  ),
  (
    'nutri-ragi-mix',
    'nutri-ragi-mix',
    'Nutri Ragi Mix',
    'Delicious & Healthy for Kids • Suitable for 1+ Year Age',
    'Porridge & Health Mix',
    '75 g',
    55,
    28,
    40,
    'NE-2612-03',
    TRUE,
    TRUE,
    4.9,
    51,
    '/products/studio/nutri-ragi-mix-hero.webp',
    'Traditional heritage blend of sprouted ragi, rice, wheat, wholesome lentils, warming spices, flax seeds, almonds, walnuts & cashews. 100% natural, No Maida.',
    'Traditional sprouted ragi porridge & health drink mix crafted with slow-roasted dals, walnuts, almonds, and flax seeds. Ready in 5 minutes.',
    'Ragi, Rice, Wheat, Toor Dal, Urad Dal, Chana Dal, Jeera, Pepper, Methi, Mustard Seeds, Curry Leaves, Flax Seeds, Almonds, Cashews, Walnuts, Peanuts.',
    '{"mfdDate":"2026-07-01","expiryDate":"2026-12-29","galleryImages":["/products/studio/nutri-ragi-mix-hero.webp","/products/studio/nutri-ragi-mix-back.webp"],"videoUrl":"/nutrielan/videos/nutri-ragi-mix.mp4","videoFocusClass":"object-center","fssaiNumber":"11225334001585","marketingFssai":"11225334001585","preparation":["Step 1: Add 1/2 cup of freshly boiled & cooled water (or milk) to a clean pan.","Step 2: Add 3 scoops (approx. 20 g) of Nutri Ragi Mix powder.","Step 3: Stir continuously on medium heat & cook for 5 minutes until smooth and feed warm."],"nutrition":{"servingSize":"100 g","energyKcal":378.08,"proteinG":11.11,"carbsG":73.78,"totalSugarsG":1.45,"addedSugarsG":0.0,"dietaryFibreG":7.38,"totalFatG":4.28,"saturatedFatG":0.83,"transFatG":0.0,"cholesterolMg":0.0,"sodiumMg":13.45}}'::jsonb
  ),
  (
    'ragi-bhel',
    'ragi-bhel',
    'Ragi Bhel',
    'Khatta Meetha • Yummy & Crunchy Snack • Kids Approved',
    'Crunchy Snacks',
    '30 g',
    55,
    195,
    40,
    'NE-2612-04',
    TRUE,
    TRUE,
    4.8,
    46,
    '/products/studio/ragi-bhel-hero.webp',
    'Crunchy party in a bowl! Crispy ragi murmura, roasted peanuts, fried gram, coconut slices, and curry leaves tossed in tangy chatpata seasoning.',
    'Crispy ragi murmura tossed with roasted peanuts, cashews, real coconut slices, and tangy Khatta Meetha seasoning. Zero maida.',
    'Ragi Murmura, Peanuts, Fried Gram, Fried Curry Leaves, Cashews, Coconut Slices, Sunflower Oil, Sugar & Chaat Masala.',
    '{"mfdDate":"2026-10-17","expiryDate":"2027-04-17","galleryImages":["/products/studio/ragi-bhel-hero.webp","/products/studio/ragi-bhel-back.webp"],"videoUrl":"/nutrielan/videos/ragi-bhel.mp4","videoFocusClass":"object-[60%_50%]","fssaiNumber":"11224999000111","marketingFssai":"11225334001585","nutrition":{"servingSize":"100 g","energyKcal":462.4,"proteinG":11.2,"carbsG":46.8,"totalSugarsG":6.4,"addedSugarsG":4.8,"dietaryFibreG":7.6,"totalFatG":26.3,"saturatedFatG":8.4,"transFatG":0.2,"cholesterolMg":0.0,"sodiumMg":520.0}}'::jsonb
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO reviews (id, order_id, reviewer_name, rating, tags, comment, status, featured)
VALUES
  ('rev-seed-1', 'NE-842190', 'Priya Sharma', 5, '["Kids loved it","Super fresh","Easy checkout"]'::jsonb, 'My 6-year-old finished the Choco Millet Bar in school tiffin and asked for two more packs! Love that there is zero maida.', 'approved', TRUE),
  ('rev-seed-2', 'NE-841904', 'Ananya Rao', 5, '["Clean ingredients","Fast delivery"]'::jsonb, 'Nutri Ragi Mix prepares in 5 minutes and smells freshly roasted like homemade porridge. Reordering for sure.', 'approved', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Verify all 8 tables & row counts
SELECT
  table_name,
  (xpath('/row/cnt/text()', query_to_xml(format('SELECT count(*) AS cnt FROM %I.%I', table_schema, table_name), false, true, '')))[1]::text::int AS row_count
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
