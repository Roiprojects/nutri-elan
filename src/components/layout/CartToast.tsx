import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useStorefront } from '../../context/StorefrontContext';
import { formatCouponDiscountLabel } from '../../lib/coupons';
import { CheckCircle2, ShoppingBag, X, Truck, Sparkles } from 'lucide-react';

export const CartToast: React.FC = () => {
  const { activeToast, dismissToast, subtotal, setIsCartOpen } = useCart();
  const { settings, coupons } = useStorefront();

  const freeThreshold = settings.freeShippingAbove > 0 ? settings.freeShippingAbove : 0;
  const featuredCoupon =
    coupons.find((c) => c.active && c.code === settings.announcementPromoCode) ||
    coupons.find((c) => c.active) ||
    null;

  const targetThreshold =
    freeThreshold > 0 ? freeThreshold : featuredCoupon ? featuredCoupon.minSubtotal : 0;
  const remaining = Math.max(0, targetThreshold - subtotal);
  const pct = Math.min(100, targetThreshold > 0 ? (subtotal / targetThreshold) * 100 : 100);

  return (
    <div
      className="fixed bottom-20 lg:bottom-6 left-4 right-4 sm:right-auto z-40 pointer-events-none flex justify-center sm:justify-start"
      aria-live="polite"
    >
      <AnimatePresence>
        {activeToast && (
          <motion.div
            key={activeToast.id}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="pointer-events-auto w-full max-w-sm rounded-3xl bg-white/95 backdrop-blur-xl border border-[#0C458F]/20 shadow-[0_24px_60px_rgba(12,69,143,0.26)] p-4 space-y-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#F2F8FD] border border-[#0C458F]/10 flex-shrink-0">
                <Image
                  src={activeToast.product.primaryImage}
                  alt={activeToast.product.name}
                  fill
                  sizes="56px"
                  unoptimized={activeToast.product.primaryImage.startsWith('data:')}
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#176440]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E52]" />
                  <span>
                    Added {activeToast.quantityAdded > 1 ? `${activeToast.quantityAdded}×` : ''} to
                    Bag
                  </span>
                </div>
                <p className="font-sans text-sm font-extrabold text-[#0F223D] truncate mt-0.5">
                  {activeToast.customLabel || activeToast.product.name}
                </p>
                <p className="text-[11px] font-mono text-[#4A5B72]">
                  Bag subtotal: <strong className="text-[#0C458F]">₹{subtotal}</strong> · Shiprocket PIN delivery
                </p>
              </div>

              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="p-1.5 rounded-full text-[#4A5B72] hover:bg-[#EEF6FC] hover:text-[#0C458F] transition-colors self-start"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#0C458F]/10">
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#4A5B72] truncate">
                  {freeThreshold > 0 ? (
                    <>
                      <Truck className="w-3 h-3 text-[#0C458F] flex-shrink-0" />
                      {remaining > 0 ? (
                        <span>₹{remaining} away from FREE delivery</span>
                      ) : (
                        <span className="text-[#176440] font-bold">FREE Shipping Unlocked!</span>
                      )}
                    </>
                  ) : featuredCoupon ? (
                    <>
                      <Sparkles className="w-3 h-3 text-[#0C458F] flex-shrink-0" />
                      {remaining > 0 ? (
                        <span>
                          ₹{remaining} away from {formatCouponDiscountLabel(featuredCoupon)} (
                          {featuredCoupon.code})
                        </span>
                      ) : (
                        <span className="text-[#176440] font-bold">
                          {formatCouponDiscountLabel(featuredCoupon)} ready · Code{' '}
                          {featuredCoupon.code}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <Truck className="w-3 h-3 text-[#0C458F] flex-shrink-0" />
                      <span>Dispatched fresh in {settings.dispatchTimeline || '3–4 days'}</span>
                    </>
                  )}
                </div>
                <div className="h-1.5 rounded-full bg-[#E3F1FC] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0C458F] to-[#2E9E52] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  setIsCartOpen(true);
                }}
                className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-[11px] font-bold transition-colors shadow-xs"
              >
                <ShoppingBag className="w-3 h-3" />
                <span>View Bag</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
