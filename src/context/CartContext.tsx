import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Product } from '../types/product';
import {
  CartItem,
  CartContextType,
  CartToastItem,
  AppliedCoupon,
  ShippingQuote,
} from '../types/cart';
import { PRODUCTS } from '../data/products';
import { useAuth } from './AuthContext';
import { useStorefront } from './StorefrontContext';
import { MAX_PACK_QTY } from '../utils/validation';

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_PREFIX = 'nutrielan_cart_v2_';
const COUPON_STORAGE_KEY = 'nutrielan_coupon_v1';
const PIN_STORAGE_KEY = 'nutrielan_shiprocket_pin_v1';

const VALID_COUPONS: Record<string, AppliedCoupon> = {
  DASARA10: {
    code: 'DASARA10',
    percentOff: 10,
    minSubtotal: 399,
    description: '10% OFF on orders above ₹399',
  },
  WELCOME10: {
    code: 'WELCOME10',
    percentOff: 10,
    minSubtotal: 399,
    description: '10% OFF first family order above ₹399',
  },
  FAMILY10: {
    code: 'FAMILY10',
    percentOff: 10,
    minSubtotal: 399,
    description: '10% OFF family tiffin box above ₹399',
  },
};

export const COUPON_MIN_SUBTOTAL = 399;

function parsePackWeightGrams(netQty: string): number {
  const match = netQty.match(/(\d+(?:\.\d+)?)\s*(kg|g)/i);
  if (!match) return 50;
  const val = parseFloat(match[1]);
  return match[2].toLowerCase() === 'kg' ? val * 1000 : val;
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, isAuthReady, requireLoginForCart, consumePendingCartAction } =
    useAuth();
  const { products: liveProducts, coupons: liveCoupons, settings } = useStorefront();
  const catalogProducts = liveProducts.length > 0 ? liveProducts : PRODUCTS;

  const couponDirectory: Record<string, AppliedCoupon> = React.useMemo(() => {
    const map: Record<string, AppliedCoupon> = {};
    if (liveCoupons.length > 0) {
      for (const c of liveCoupons) {
        if (!c.active) continue;
        map[c.code.toUpperCase()] = {
          code: c.code.toUpperCase(),
          percentOff: c.percentOff,
          minSubtotal: c.minSubtotal,
          description: c.description,
        };
      }
      return map;
    }
    return VALID_COUPONS;
  }, [liveCoupons]);
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartHydrated, setIsCartHydrated] = useState(false);
  const [activeToast, setActiveToast] = useState<CartToastItem | null>(null);
  const [shippingQuote, setShippingQuote] = useState<ShippingQuote | null>(null);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const userCartKey = user ? `${CART_STORAGE_PREFIX}${user.email.toLowerCase()}` : null;

  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setActiveToast(null);
  };

  const triggerToast = (product: Product, quantityAdded: number, customLabel?: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setActiveToast({ id: Date.now(), product, quantityAdded, customLabel });
    toastTimerRef.current = setTimeout(() => {
      setActiveToast(null);
    }, 3600);
  };

  // Load user-scoped cart on auth ready / login, clear in-memory cart when logged out
  useEffect(() => {
    if (!isAuthReady) return;

    if (!user || !userCartKey) {
      setItems([]);
      setIsCartHydrated(true);
      try {
        const storedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
        if (storedCoupon && VALID_COUPONS[storedCoupon]) {
          setAppliedCoupon(VALID_COUPONS[storedCoupon]);
        }
      } catch {
        // ignore
      }
      return;
    }

    let loadedItems: CartItem[] = [];
    try {
      const stored = localStorage.getItem(userCartKey);
      if (stored) {
        loadedItems = JSON.parse(stored);
      }
      const storedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (storedCoupon && VALID_COUPONS[storedCoupon]) {
        setAppliedCoupon(VALID_COUPONS[storedCoupon]);
      }
    } catch {
      loadedItems = [];
    }

    // Automatically fulfill any pending add-to-cart action saved right before login
    const pending = consumePendingCartAction();
    if (pending) {
      if (pending.type === 'single' && pending.productId) {
        const prod = catalogProducts.find((p) => p.id === pending.productId);
        if (prod) {
          const existingIdx = loadedItems.findIndex((i) => i.product.id === prod.id);
          if (existingIdx >= 0) {
            loadedItems[existingIdx] = {
              ...loadedItems[existingIdx],
              quantity: Math.min(MAX_PACK_QTY, loadedItems[existingIdx].quantity + pending.quantity),
            };
          } else {
            loadedItems = [...loadedItems, { product: prod, quantity: pending.quantity }];
          }
          if (!pending.silent) {
            triggerToast(prod, pending.quantity);
          }
        }
      } else if (pending.type === 'bundle' && pending.productIds && pending.productIds.length > 0) {
        const bundleProds = pending.productIds
          .map((id) => catalogProducts.find((p) => p.id === id))
          .filter((p): p is Product => Boolean(p));
        for (const prod of bundleProds) {
          const idx = loadedItems.findIndex((i) => i.product.id === prod.id);
          if (idx >= 0) {
            loadedItems[idx] = {
              ...loadedItems[idx],
              quantity: Math.min(MAX_PACK_QTY, loadedItems[idx].quantity + pending.quantity),
            };
          } else {
            loadedItems = [...loadedItems, { product: prod, quantity: pending.quantity }];
          }
        }
        if (bundleProds.length > 0) {
          triggerToast(
            bundleProds[0],
            bundleProds.length * pending.quantity,
            pending.label || `${bundleProds.length * pending.quantity}× Family Taster Bundle`
          );
        }
      }
      try {
        localStorage.setItem(userCartKey, JSON.stringify(loadedItems));
      } catch {
        // ignore
      }
    }

    setItems(loadedItems);
    setIsCartHydrated(true);
  }, [isAuthReady, user, userCartKey, consumePendingCartAction]);

  // Persist user's cart whenever it updates
  useEffect(() => {
    if (!isCartHydrated || !userCartKey) return;
    try {
      localStorage.setItem(userCartKey, JSON.stringify(items));
    } catch {
      // Ignore storage write error
    }
  }, [items, isCartHydrated, userCartKey]);

  useEffect(() => {
    if (!isCartHydrated) return;
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, appliedCoupon.code);
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write error
    }
  }, [appliedCoupon, isCartHydrated]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);

  // Total parcel weight in kg (item net weights + protective outer box allowance, min 0.25kg)
  const rawNetGrams = items.reduce(
    (sum, item) => sum + parsePackWeightGrams(item.product.netQty) * item.quantity,
    0
  );
  const parcelWeightKg =
    items.length === 0 ? 0.5 : Math.max(0.25, Math.round(((rawNetGrams + 85) / 1000) * 100) / 100);

  const calculateShippingByPincode = useCallback(
    async (rawPincode: string, cod = false): Promise<ShippingQuote | null> => {
      const cleanPin = rawPincode.replace(/\D/g, '').slice(0, 6);
      if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
        setShippingQuote(null);
        setShippingError('Enter a valid 6-digit Indian PIN code (e.g. 560050).');
        return null;
      }

      setShippingLoading(true);
      setShippingError(null);
      try {
        const res = await fetch('/api/shiprocket/rates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pincode: cleanPin,
            weightKg: parcelWeightKg,
            cod,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.serviceable) {
          setShippingQuote(null);
          setShippingError(data.error || 'Could not calculate delivery for this PIN code.');
          return null;
        }
        const quote: ShippingQuote = {
          pincode: data.pincode,
          charge: data.charge,
          courierName: data.courierName,
          etd: data.etd,
          zoneLabel: data.zoneLabel,
          weightKg: data.weightKg,
          cod: Boolean(data.cod),
          serviceable: true,
          source: data.source,
        };
        setShippingQuote(quote);
        try {
          sessionStorage.setItem(PIN_STORAGE_KEY, cleanPin);
        } catch {
          // ignore
        }
        return quote;
      } catch {
        setShippingError('Network issue checking Shiprocket rates. Please try again.');
        return null;
      } finally {
        setShippingLoading(false);
      }
    },
    [parcelWeightKg]
  );

  // Auto-restore previously checked PIN once cart has items
  useEffect(() => {
    if (!isCartHydrated || items.length === 0 || shippingQuote) return;
    try {
      const savedPin = sessionStorage.getItem(PIN_STORAGE_KEY);
      if (savedPin && /^[1-9][0-9]{5}$/.test(savedPin)) {
        calculateShippingByPincode(savedPin, false);
      }
    } catch {
      // ignore
    }
  }, [isCartHydrated, items.length, shippingQuote, calculateShippingByPincode]);

  // Re-quote automatically when cart parcel weight changes significantly for an active PIN
  useEffect(() => {
    if (!shippingQuote || items.length === 0) return;
    if (Math.abs(shippingQuote.weightKg - parcelWeightKg) >= 0.15) {
      calculateShippingByPincode(shippingQuote.pincode, shippingQuote.cod);
    }
  }, [parcelWeightKg, items.length, shippingQuote, calculateShippingByPincode]);

  const clearShippingQuote = useCallback(() => {
    setShippingQuote(null);
    setShippingError(null);
    try {
      sessionStorage.removeItem(PIN_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const addToCart = (
    product: Product,
    quantity = 1,
    options?: { openDrawer?: boolean; silent?: boolean }
  ): boolean => {
    if (!isAuthenticated) {
      setIsCartOpen(false);
      requireLoginForCart({
        type: 'single',
        productId: product.id,
        quantity,
        label: product.name,
        image: product.primaryImage,
        openDrawer: options?.openDrawer,
        silent: options?.silent,
      });
      return false;
    }

    setItems((prev) => {
      const safeAdd = Math.max(1, Math.min(MAX_PACK_QTY, Math.floor(quantity) || 1));
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(MAX_PACK_QTY, item.quantity + safeAdd) }
            : item
        );
      }
      return [...prev, { product, quantity: safeAdd }];
    });

    if (options?.openDrawer) {
      dismissToast();
      setIsCartOpen(true);
      return true;
    }

    if (!options?.silent) {
      triggerToast(product, quantity);
    }
    return true;
  };

  const addBundle = (
    products: Product[],
    qtyPerItem = 1,
    options?: { openDrawer?: boolean; label?: string }
  ): boolean => {
    if (products.length === 0) return false;

    if (!isAuthenticated) {
      setIsCartOpen(false);
      requireLoginForCart({
        type: 'bundle',
        productIds: products.map((p) => p.id),
        quantity: qtyPerItem,
        label: options?.label || `${products.length * qtyPerItem}× Family Taster Bundle`,
        image: products[0]?.primaryImage,
        openDrawer: options?.openDrawer,
      });
      return false;
    }

    setItems((prev) => {
      const next = [...prev];
      for (const product of products) {
        const idx = next.findIndex((i) => i.product.id === product.id);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: Math.min(MAX_PACK_QTY, next[idx].quantity + qtyPerItem),
          };
        } else {
          next.push({ product, quantity: qtyPerItem });
        }
      }
      return next;
    });

    if (options?.openDrawer) {
      dismissToast();
      setIsCartOpen(true);
      return true;
    }

    triggerToast(
      products[0],
      products.length * qtyPerItem,
      options?.label || `${products.length * qtyPerItem}× Family Taster Bundle`
    );
    return true;
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const clamped = Math.min(MAX_PACK_QTY, Math.floor(quantity));
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: clamped } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const isCouponEligible =
    appliedCoupon !== null && subtotal >= appliedCoupon.minSubtotal;
  const discountAmount = isCouponEligible
    ? Math.round((subtotal * appliedCoupon.percentOff) / 100)
    : 0;
  const freeShippingThreshold = settings?.freeShippingAbove || 0;
  const qualifiesForFreeShipping =
    freeShippingThreshold > 0 && subtotal >= freeShippingThreshold;
  const shippingCost =
    items.length === 0
      ? 0
      : qualifiesForFreeShipping
      ? 0
      : shippingQuote
      ? shippingQuote.charge
      : null;
  const grandTotal = Math.max(0, subtotal - discountAmount + (shippingCost ?? 0));

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Enter a coupon code (try DASARA10).' };
    }
    const found = couponDirectory[code];
    if (!found) {
      const sampleCodes = Object.keys(couponDirectory).slice(0, 2).join(' or ') || 'DASARA10';
      return { ok: false, message: `Code "${code}" is invalid or inactive. Try ${sampleCodes}.` };
    }
    if (subtotal < found.minSubtotal) {
      setAppliedCoupon(found);
      return {
        ok: true,
        message: `${found.code} saved! Add ₹${found.minSubtotal - subtotal} more to unlock ${found.percentOff}% OFF.`,
      };
    }
    setAppliedCoupon(found);
    return {
      ok: true,
      message: `${found.code} applied — saving ₹${Math.round((subtotal * found.percentOff) / 100)}!`,
    };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        addBundle,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        parcelWeightKg,
        appliedCoupon,
        discountAmount,
        shippingQuote,
        shippingLoading,
        shippingError,
        shippingCost,
        grandTotal,
        calculateShippingByPincode,
        clearShippingQuote,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        activeToast,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
