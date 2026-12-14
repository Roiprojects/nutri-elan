import { Product } from './product';

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface OrderLineItem {
  productId: string;
  slug: string;
  name: string;
  netQty: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface StoreOrder {
  id: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  addressType: 'Home' | 'Work' | 'Other';
  address: string;
  city: string;
  state: string;
  pincode: string;
  occasion: string;
  kitchenNote?: string;
  items: OrderLineItem[];
  subtotal: number;
  couponCode?: string | null;
  discountAmount: number;
  shippingCharge: number;
  shippingCourier: string;
  shippingEtd: string;
  parcelWeightKg: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: 'paid' | 'cod_pending' | 'refunded';
  status: OrderStatus;
  shiprocketOrderId?: string;
  shiprocketAwb?: string;
  adminNotes?: string;
}

export interface ManagedProduct extends Product {
  stockUnits: number;
  lowStockThreshold: number;
  batchNo: string;
  mfdDate?: string;
  expiryDate?: string;
  updatedAt: string;
}

export interface StoreReview {
  id: string;
  orderId: string;
  reviewerName: string;
  rating: number;
  tags: string[];
  comment: string;
  status: 'pending' | 'approved' | 'hidden';
  featured: boolean;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved';
  adminNote?: string;
  createdAt: string;
}

export type CouponType =
  | 'all_orders'
  | 'first_time_user'
  | 'selected_products'
  | 'all_products'
  | 'category'
  | 'min_quantity';

export type CouponDiscountType = 'percent' | 'flat';

export interface StoreCoupon {
  id: string;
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
  description: string;
  active: boolean;
  usageCount: number;
  createdAt: string;
}

export interface StoreSettings {
  companyName: string;
  supportPhone: string;
  supportEmail: string;
  streetAddress: string;
  dispatchTimeline: string;
  pickupPincode: string;
  fssaiMarketing: string;
  fssaiManufacturing: string;
  whatsappNumber: string;
  businessHours: string;
  gstNumber: string;
  announcementVisible: boolean;
  announcementText: string;
  announcementPromoCode: string;
  codEnabled: boolean;
  codExtraFee: number;
  freeShippingAbove: number;
  lowStockAlertEnabled: boolean;
  adminPasswordHash?: string;
  updatedAt: string;
}

export interface BackendDatabase {
  products: ManagedProduct[];
  orders: StoreOrder[];
  reviews: StoreReview[];
  inquiries: ContactInquiry[];
  coupons: StoreCoupon[];
  settings: StoreSettings;
}
