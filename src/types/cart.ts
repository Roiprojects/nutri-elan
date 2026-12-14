import { Product } from './product';
import { CouponDiscountType, CouponType } from './admin';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartToastItem {
  id: number;
  product: Product;
  quantityAdded: number;
  customLabel?: string;
}

export interface AppliedCoupon {
  code: string;
  couponType: CouponType;
  discountType: CouponDiscountType;
  percentOff: number;
  flatAmount?: number;
  maxDiscount?: number;
  minSubtotal: number;
  productIds?: string[];
  category?: string;
  minQuantity?: number;
  expiresAt?: string;
  maxUses?: number;
  usageCount?: number;
  active?: boolean;
  description: string;
}

export interface ShippingQuote {
  pincode: string;
  charge: number;
  courierName: string;
  etd: string;
  zoneLabel: string;
  weightKg: number;
  cod: boolean;
  serviceable: boolean;
  source: 'shiprocket_live' | 'shiprocket_zone_estimate';
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    options?: { openDrawer?: boolean; silent?: boolean }
  ) => boolean;
  addBundle: (
    products: Product[],
    qtyPerItem?: number,
    options?: { openDrawer?: boolean; label?: string }
  ) => boolean;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  parcelWeightKg: number;
  appliedCoupon: AppliedCoupon | null;
  discountAmount: number;
  couponEligible: boolean;
  couponStatusMessage: string | null;
  shippingQuote: ShippingQuote | null;
  shippingLoading: boolean;
  shippingError: string | null;
  shippingCost: number | null;
  grandTotal: number;
  calculateShippingByPincode: (pincode: string, cod?: boolean) => Promise<ShippingQuote | null>;
  clearShippingQuote: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activeToast: CartToastItem | null;
  dismissToast: () => void;
}
