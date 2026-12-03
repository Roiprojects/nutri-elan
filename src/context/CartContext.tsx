import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Product } from '../types/product';
import { CartItem, CartContextType, CartToastItem, AppliedCoupon } from '../types/cart';
import { PRODUCTS } from '../data/products';
import { useAuth } from './AuthContext';
import { MAX_PACK_QTY } from '../utils/validation';

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_PREFIX = 'nutrielan_cart_v2_';
const COUPON_STORAGE_KEY = 'nutrielan_coupon_v1';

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

export const FREE_SHIPPING_THRESHOLD = 499;
export const FLAT_SHIPPING_FEE = 50;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, isAuthReady, requireLoginForCart, consumePendingCartAction } =
    useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartHydrated, setIsCartHydrated] = useState(false);
  const [activeToast, setActiveToast] = useState<CartToastItem | null>(null);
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

    // Automatically fulfill any pending add-to-cart action saved right before login!
    const pending = consumePendingCartAction();
    if (pending) {
      if (pending.type === 'single' && pending.productId) {
        const prod = PRODUCTS.find((p) => p.id === pending.productId);
        if (prod) {
          const existingIdx = loadedItems.findIndex((i) => i.product.id === prod.id);
          if (existingIdx >= 0) {
            loadedItems[existingIdx] = {
              ...loadedItems[existingIdx],
              quantity: loadedItems[existingIdx].quantity + pending.quantity,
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
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter((p): p is Product => Boolean(p));
        for (const prod of bundleProds) {
          const idx = loadedItems.findIndex((i) => i.product.id === prod.id);
          if (idx >= 0) {
            loadedItems[idx] = {
              ...loadedItems[idx],
              quantity: loadedItems[idx].quantity + pending.quantity,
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
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qtyPerItem };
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

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);

  const isCouponEligible =
    appliedCoupon !== null && subtotal >= appliedCoupon.minSubtotal;
  const discountAmount = isCouponEligible
    ? Math.round((subtotal * appliedCoupon.percentOff) / 100)
    : 0;
  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Enter a coupon code (try DASARA10).' };
    }
    const found = VALID_COUPONS[code];
    if (!found) {
      return { ok: false, message: `Code "${code}" is invalid. Try DASARA10 or WELCOME10.` };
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
        appliedCoupon,
        discountAmount,
        shippingCost,
        grandTotal,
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
