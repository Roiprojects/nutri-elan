import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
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
  announcementText: 'Small-Batch Bengaluru · Dispatched in 3–4 Days',
  announcementPromoCode: '',
  codEnabled: true,
  codExtraFee: 25,
  freeShippingAbove: 0,
  lowStockAlertEnabled: true,
  updatedAt: '',
};

interface StorefrontContextValue {
  products: Product[];
  reviews: StoreReview[];
  coupons: StoreCoupon[];
  settings: PublicStoreSettings;
  synced: boolean;
  refreshStorefront: () => Promise<void>;
}

const StorefrontContext = createContext<StorefrontContextValue>({
  products: PRODUCTS,
  reviews: [],
  coupons: [],
  settings: DEFAULT_SETTINGS,
  synced: false,
  refreshStorefront: async () => {},
});

export const StorefrontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [coupons, setCoupons] = useState<StoreCoupon[]>([]);
  const [settings, setSettings] = useState<PublicStoreSettings>(DEFAULT_SETTINGS);
  const [synced, setSynced] = useState(false);

  const refreshStorefront = useCallback(async () => {
    try {
      const res = await fetch('/api/storefront', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data) return;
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
    } catch {
      // Gracefully retain last known data if offline
    }
  }, []);

  // Fetch on mount and whenever navigating between pages (e.g. Admin -> Cart/Checkout)
  useEffect(() => {
    refreshStorefront();
  }, [refreshStorefront, router.asPath]);

  // Re-sync live Admin changes when returning to tab or receiving in-app refresh event
  useEffect(() => {
    const onFocus = () => {
      refreshStorefront();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshStorefront();
      }
    };
    const onCustomRefresh = () => {
      refreshStorefront();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('nutrielan:storefront-refresh', onCustomRefresh);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('nutrielan:storefront-refresh', onCustomRefresh);
    };
  }, [refreshStorefront]);

  return (
    <StorefrontContext.Provider
      value={{ products, reviews, coupons, settings, synced, refreshStorefront }}
    >
      {children}
    </StorefrontContext.Provider>
  );
};

export const useStorefront = () => useContext(StorefrontContext);
