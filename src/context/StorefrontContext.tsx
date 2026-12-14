import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '../types/product';
import { StoreCoupon, StoreReview, StoreSettings } from '../types/admin';
import { PRODUCTS } from '../data/products';
import { normalizeCoupon } from '../lib/coupons';

export type PublicStoreSettings = Omit<StoreSettings, 'adminPasswordHash'>;

const DEFAULT_SETTINGS: PublicStoreSettings = {
  companyName: 'Nutri Elan Foods',
  supportPhone: '+91 99723 87879',
  supportEmail: 'nutrielanfoods@gmail.com',
  streetAddress: '#3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050',
  dispatchTimeline: '3–4 days',
  pickupPincode: '560050',
  fssaiMarketing: '11224999000111',
  fssaiManufacturing: '11225334001585',
  whatsappNumber: '919972387879',
  businessHours: 'Mon – Sat · 9:30 AM – 6:30 PM IST',
  gstNumber: '',
  announcementVisible: true,
  announcementText: 'Small-Batch Bengaluru · Dispatched in 3–4 Days · 10% OFF ₹399+ with',
  announcementPromoCode: 'DASARA10',
  codEnabled: true,
  codExtraFee: 25,
  freeShippingAbove: 0,
  lowStockAlertEnabled: true,
  updatedAt: '',
};

const DEFAULT_COUPONS: StoreCoupon[] = [
  {
    id: 'cp-dasara',
    code: 'DASARA10',
    couponType: 'all_orders',
    discountType: 'percent',
    percentOff: 10,
    minSubtotal: 399,
    description: '10% OFF on orders above ₹399',
    active: true,
    usageCount: 0,
    createdAt: '',
  },
  {
    id: 'cp-welcome',
    code: 'WELCOME10',
    couponType: 'first_time_user',
    discountType: 'percent',
    percentOff: 10,
    minSubtotal: 399,
    description: '10% OFF first family order above ₹399',
    active: true,
    usageCount: 0,
    createdAt: '',
  },
  {
    id: 'cp-family',
    code: 'FAMILY10',
    couponType: 'min_quantity',
    discountType: 'percent',
    percentOff: 10,
    minSubtotal: 399,
    minQuantity: 4,
    description: '10% OFF family tiffin box (4+ packs above ₹399)',
    active: true,
    usageCount: 0,
    createdAt: '',
  },
];

interface StorefrontContextValue {
  products: Product[];
  reviews: StoreReview[];
  coupons: StoreCoupon[];
  settings: PublicStoreSettings;
  synced: boolean;
}

const StorefrontContext = createContext<StorefrontContextValue>({
  products: PRODUCTS,
  reviews: [],
  coupons: DEFAULT_COUPONS,
  settings: DEFAULT_SETTINGS,
  synced: false,
});

export const StorefrontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [coupons, setCoupons] = useState<StoreCoupon[]>(DEFAULT_COUPONS);
  const [settings, setSettings] = useState<PublicStoreSettings>(DEFAULT_SETTINGS);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/storefront')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
        if (Array.isArray(data.coupons)) {
          setCoupons(data.coupons.map((c: StoreCoupon) => normalizeCoupon(c)));
        }
        if (data.settings && typeof data.settings === 'object') {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
        setSynced(true);
      })
      .catch(() => {
        // Gracefully retain static fallback data if offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <StorefrontContext.Provider value={{ products, reviews, coupons, settings, synced }}>
      {children}
    </StorefrontContext.Provider>
  );
};

export const useStorefront = () => useContext(StorefrontContext);
