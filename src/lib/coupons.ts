import { CouponDiscountType, CouponType, StoreCoupon } from '../types/admin';
import { AppliedCoupon } from '../types/cart';

export const COUPON_TYPES: ReadonlyArray<{
  value: CouponType;
  label: string;
  shortLabel: string;
  hint: string;
}> = [
  {
    value: 'all_orders',
    label: 'All Orders',
    shortLabel: 'Storewide',
    hint: 'Applies to any order meeting the minimum subtotal',
  },
  {
    value: 'first_time_user',
    label: 'First-Time Users',
    shortLabel: 'First Order',
    hint: 'Valid only for customers placing their very first order',
  },
  {
    value: 'selected_products',
    label: 'Selected Products',
    shortLabel: 'Selected Items',
    hint: 'Discounts only the specific products you pick below',
  },
  {
    value: 'all_products',
    label: 'Buy All Products',
    shortLabel: 'Full Catalog',
    hint: 'Unlocks when the customer adds every active product in your catalog',
  },
  {
    value: 'category',
    label: 'Selected Category',
    shortLabel: 'Category',
    hint: 'Discounts products belonging to a chosen category',
  },
  {
    value: 'min_quantity',
    label: 'Minimum Packs',
    shortLabel: 'Bundle Qty',
    hint: 'Unlocks when the cart has at least the specified number of packs',
  },
];

export const VALID_COUPON_TYPES: ReadonlySet<CouponType> = new Set(
  COUPON_TYPES.map((t) => t.value)
);

export function getCouponTypeMeta(type?: CouponType) {
  return COUPON_TYPES.find((t) => t.value === type) || COUPON_TYPES[0];
}

export function normalizeCoupon(raw: Partial<StoreCoupon> & { code: string }): StoreCoupon {
  const couponType: CouponType =
    raw.couponType && VALID_COUPON_TYPES.has(raw.couponType)
      ? raw.couponType
      : 'all_orders';
  const discountType: CouponDiscountType = raw.discountType === 'flat' ? 'flat' : 'percent';
  const percentOff = Math.max(1, Math.min(80, Math.round(Number(raw.percentOff) || 10)));
  const flatAmount =
    discountType === 'flat' && Number.isFinite(Number(raw.flatAmount)) && Number(raw.flatAmount) > 0
      ? Math.round(Number(raw.flatAmount))
      : undefined;
  const maxDiscount =
    discountType === 'percent' &&
    Number.isFinite(Number(raw.maxDiscount)) &&
    Number(raw.maxDiscount) > 0
      ? Math.round(Number(raw.maxDiscount))
      : undefined;
  const minSubtotal = Math.max(0, Math.round(Number(raw.minSubtotal) || 0));
  const productIds =
    couponType === 'selected_products' && Array.isArray(raw.productIds)
      ? Array.from(
          new Set(raw.productIds.map((id) => String(id || '').trim()).filter(Boolean))
        )
      : undefined;
  const category =
    couponType === 'category' && typeof raw.category === 'string' && raw.category.trim()
      ? raw.category.trim()
      : undefined;
  const minQuantity =
    couponType === 'min_quantity'
      ? Math.max(2, Math.round(Number(raw.minQuantity) || 2))
      : undefined;
  const expiresAt =
    typeof raw.expiresAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.expiresAt.trim())
      ? raw.expiresAt.trim()
      : undefined;
  const maxUses =
    Number.isFinite(Number(raw.maxUses)) && Number(raw.maxUses) > 0
      ? Math.round(Number(raw.maxUses))
      : undefined;

  return {
    id: raw.id || `cpn-${raw.code.toLowerCase()}`,
    code: raw.code.trim().toUpperCase(),
    couponType,
    discountType,
    percentOff,
    flatAmount,
    maxDiscount,
    minSubtotal,
    productIds,
    category,
    minQuantity,
    expiresAt,
    maxUses,
    description:
      (raw.description || '').trim() ||
      buildDefaultCouponDescription({
        couponType,
        discountType,
        percentOff,
        flatAmount,
        maxDiscount,
        minSubtotal,
        category,
        minQuantity,
      }),
    active: raw.active !== false,
    usageCount: Math.max(0, Math.round(Number(raw.usageCount) || 0)),
    createdAt: raw.createdAt || new Date().toISOString(),
  };
}

export function formatCouponDiscountLabel(
  coupon: Pick<StoreCoupon, 'discountType' | 'percentOff' | 'flatAmount' | 'maxDiscount'>
): string {
  if (coupon.discountType === 'flat' && coupon.flatAmount && coupon.flatAmount > 0) {
    return `₹${coupon.flatAmount} OFF`;
  }
  const base = `${coupon.percentOff}% OFF`;
  if (coupon.maxDiscount && coupon.maxDiscount > 0) {
    return `${base} (up to ₹${coupon.maxDiscount})`;
  }
  return base;
}

export function formatCouponShortDiscount(
  coupon: Pick<StoreCoupon, 'discountType' | 'percentOff' | 'flatAmount'>
): { headline: string; sub: string } {
  if (coupon.discountType === 'flat' && coupon.flatAmount && coupon.flatAmount > 0) {
    return { headline: `₹${coupon.flatAmount}`, sub: 'FLAT OFF' };
  }
  return { headline: `${coupon.percentOff}%`, sub: 'OFF' };
}

export function buildDefaultCouponDescription(params: {
  couponType: CouponType;
  discountType: CouponDiscountType;
  percentOff: number;
  flatAmount?: number;
  maxDiscount?: number;
  minSubtotal: number;
  category?: string;
  minQuantity?: number;
}): string {
  const disc = formatCouponDiscountLabel(params);
  const minPart = params.minSubtotal > 0 ? ` above ₹${params.minSubtotal}` : '';

  switch (params.couponType) {
    case 'first_time_user':
      return `${disc} on your first Nutri Elan order${minPart}`;
    case 'selected_products':
      return `${disc} on selected Nutri Elan products${minPart}`;
    case 'all_products':
      return `${disc} when you purchase all products in our catalog${minPart}`;
    case 'category':
      return `${disc} on ${params.category || 'selected category'} products${minPart}`;
    case 'min_quantity':
      return `${disc} when you order ${params.minQuantity || 2}+ packs${minPart}`;
    default:
      return `${disc} on orders${minPart || ' storewide'}`;
  }
}

export function isCouponExpired(expiresAt?: string, now = new Date()): boolean {
  if (!expiresAt || !/^\d{4}-\d{2}-\d{2}$/.test(expiresAt)) return false;
  // End of day IST (+05:30)
  const endMs = new Date(`${expiresAt}T23:59:59.999+05:30`).getTime();
  if (Number.isNaN(endMs)) return false;
  return now.getTime() > endMs;
}

export function isCouponLimitReached(
  coupon: Pick<StoreCoupon, 'maxUses' | 'usageCount'>
): boolean {
  return Boolean(coupon.maxUses && coupon.maxUses > 0 && coupon.usageCount >= coupon.maxUses);
}

export interface CouponCartItem {
  productId: string;
  slug?: string;
  name: string;
  category?: string;
  unitPrice: number;
  quantity: number;
}

export interface CouponCatalogProduct {
  id: string;
  slug?: string;
  name: string;
  category?: string;
  inStock?: boolean;
}

export interface CouponEvalContext {
  items: CouponCartItem[];
  catalogProducts: CouponCatalogProduct[];
  isReturningCustomer?: boolean;
  now?: Date;
}

export interface CouponEvalResult {
  eligible: boolean;
  /** True when the customer cannot satisfy this coupon just by editing cart items. */
  hardBlock: boolean;
  discountAmount: number;
  eligibleSubtotal: number;
  discountLabel: string;
  reason: string | null;
}

function formatNameList(names: string[], maxShown = 2): string {
  if (names.length === 0) return 'selected products';
  if (names.length <= maxShown) {
    return names.length === 2 ? `${names[0]} & ${names[1]}` : names[0];
  }
  const head = names.slice(0, maxShown).join(', ');
  return `${head} +${names.length - maxShown} more`;
}

export function evaluateCoupon(
  coupon: AppliedCoupon | StoreCoupon,
  ctx: CouponEvalContext
): CouponEvalResult {
  const discountLabel = formatCouponDiscountLabel(coupon);
  const now = ctx.now || new Date();

  if (coupon.active === false) {
    return {
      eligible: false,
      hardBlock: true,
      discountAmount: 0,
      eligibleSubtotal: 0,
      discountLabel,
      reason: `Coupon ${coupon.code} is currently paused.`,
    };
  }

  if (isCouponExpired(coupon.expiresAt, now)) {
    return {
      eligible: false,
      hardBlock: true,
      discountAmount: 0,
      eligibleSubtotal: 0,
      discountLabel,
      reason: `Coupon ${coupon.code} expired on ${coupon.expiresAt}.`,
    };
  }

  if (
    coupon.maxUses &&
    coupon.maxUses > 0 &&
    typeof coupon.usageCount === 'number' &&
    coupon.usageCount >= coupon.maxUses
  ) {
    return {
      eligible: false,
      hardBlock: true,
      discountAmount: 0,
      eligibleSubtotal: 0,
      discountLabel,
      reason: `Coupon ${coupon.code} has reached its maximum redemptions.`,
    };
  }

  if (coupon.couponType === 'first_time_user' && ctx.isReturningCustomer) {
    return {
      eligible: false,
      hardBlock: true,
      discountAmount: 0,
      eligibleSubtotal: 0,
      discountLabel,
      reason: `${coupon.code} is valid for first-time Nutri Elan Foods customers only.`,
    };
  }

  const subtotal = ctx.items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const totalQty = ctx.items.reduce((sum, it) => sum + it.quantity, 0);
  let eligibleSubtotal = subtotal;

  if (ctx.items.length === 0 || subtotal <= 0) {
    return {
      eligible: false,
      hardBlock: false,
      discountAmount: 0,
      eligibleSubtotal: 0,
      discountLabel,
      reason: `Add items to your bag to unlock ${discountLabel}.`,
    };
  }

  if (coupon.couponType === 'selected_products') {
    const targetIds = new Set(coupon.productIds || []);
    const matchingItems = ctx.items.filter(
      (it) => targetIds.has(it.productId) || (it.slug ? targetIds.has(it.slug) : false)
    );
    eligibleSubtotal = matchingItems.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);

    if (matchingItems.length === 0) {
      const targetNames = ctx.catalogProducts
        .filter((p) => targetIds.has(p.id) || (p.slug ? targetIds.has(p.slug) : false))
        .map((p) => p.name);
      return {
        eligible: false,
        hardBlock: false,
        discountAmount: 0,
        eligibleSubtotal: 0,
        discountLabel,
        reason: `Add ${formatNameList(targetNames)} to your bag to unlock ${discountLabel}.`,
      };
    }
  } else if (coupon.couponType === 'all_products') {
    const activeCatalog = ctx.catalogProducts.filter((p) => p.inStock !== false);
    const requiredProducts = activeCatalog.length > 0 ? activeCatalog : ctx.catalogProducts;
    const cartKeys = new Set<string>();
    for (const it of ctx.items) {
      cartKeys.add(it.productId);
      if (it.slug) cartKeys.add(it.slug);
    }
    const missing = requiredProducts.filter(
      (p) => !cartKeys.has(p.id) && !(p.slug && cartKeys.has(p.slug))
    );
    if (requiredProducts.length === 0 || missing.length > 0) {
      const missingNames = missing.map((p) => p.name);
      return {
        eligible: false,
        hardBlock: false,
        discountAmount: 0,
        eligibleSubtotal: 0,
        discountLabel,
        reason: `Buy all ${requiredProducts.length} products to unlock — add ${formatNameList(missingNames)}.`,
      };
    }
  } else if (coupon.couponType === 'category') {
    const targetCat = (coupon.category || '').trim().toLowerCase();
    const matchingItems = ctx.items.filter((it) => {
      const cat =
        it.category ||
        ctx.catalogProducts.find((p) => p.id === it.productId || (it.slug && p.slug === it.slug))
          ?.category ||
        '';
      return cat.trim().toLowerCase() === targetCat;
    });
    eligibleSubtotal = matchingItems.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
    if (matchingItems.length === 0) {
      return {
        eligible: false,
        hardBlock: false,
        discountAmount: 0,
        eligibleSubtotal: 0,
        discountLabel,
        reason: `Add a ${coupon.category || 'qualifying'} item to unlock ${discountLabel}.`,
      };
    }
  } else if (coupon.couponType === 'min_quantity') {
    const minQty = Math.max(2, coupon.minQuantity || 2);
    if (totalQty < minQty) {
      const need = minQty - totalQty;
      return {
        eligible: false,
        hardBlock: false,
        discountAmount: 0,
        eligibleSubtotal: 0,
        discountLabel,
        reason: `Add ${need} more ${need === 1 ? 'pack' : 'packs'} (min ${minQty} packs) to unlock ${discountLabel}.`,
      };
    }
  }

  if (coupon.minSubtotal > 0 && subtotal < coupon.minSubtotal) {
    const remaining = coupon.minSubtotal - subtotal;
    return {
      eligible: false,
      hardBlock: false,
      discountAmount: 0,
      eligibleSubtotal,
      discountLabel,
      reason: `Add ₹${remaining} more to unlock ${discountLabel}.`,
    };
  }

  let discountAmount = 0;
  if (coupon.discountType === 'flat' && coupon.flatAmount && coupon.flatAmount > 0) {
    discountAmount = Math.min(eligibleSubtotal, Math.round(coupon.flatAmount));
  } else {
    const rawPct = Math.round((eligibleSubtotal * coupon.percentOff) / 100);
    const capped =
      coupon.maxDiscount && coupon.maxDiscount > 0
        ? Math.min(rawPct, coupon.maxDiscount)
        : rawPct;
    discountAmount = Math.min(eligibleSubtotal, Math.max(0, capped));
  }

  return {
    eligible: discountAmount > 0,
    hardBlock: false,
    discountAmount,
    eligibleSubtotal,
    discountLabel,
    reason: null,
  };
}

export function couponToApplied(c: StoreCoupon): AppliedCoupon {
  return {
    code: c.code.toUpperCase(),
    couponType: c.couponType,
    discountType: c.discountType,
    percentOff: c.percentOff,
    flatAmount: c.flatAmount,
    maxDiscount: c.maxDiscount,
    minSubtotal: c.minSubtotal,
    productIds: c.productIds,
    category: c.category,
    minQuantity: c.minQuantity,
    expiresAt: c.expiresAt,
    maxUses: c.maxUses,
    usageCount: c.usageCount,
    active: c.active,
    description: c.description,
  };
}

export function normalizePhoneDigits(raw?: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}
