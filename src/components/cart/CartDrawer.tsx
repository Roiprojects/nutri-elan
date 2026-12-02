import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 499;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-[#0A2652]/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-[#0C458F]/15">
          {/* Header */}
          <div className="px-6 py-5 bg-[#F2F8FD] border-b border-[#0C458F]/15 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#0C458F]" />
              <h2
                id="slide-over-title"
                className="font-sans text-lg font-bold text-[#0F223D]"
              >
                Your Shopping Bag ({totalItems})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close shopping bag"
              className="p-2 text-[#4A5B72] hover:text-[#0C458F] rounded-full hover:bg-[#E3F1FC] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          {items.length > 0 && (
            <div className="px-6 py-3 bg-[#E3F1FC]/60 border-b border-[#0C458F]/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0F223D]">
                <Truck className="w-3.5 h-3.5 text-[#0C458F] flex-shrink-0" />
                {remainingForFree > 0 ? (
                  <span>
                    Add <strong className="font-mono text-[#0C458F]">₹{remainingForFree}</strong> more for{' '}
                    <strong>Free Shipping</strong>
                  </span>
                ) : (
                  <span className="text-[#2E9E52] font-bold">
                    You&apos;ve unlocked Free Shipping across India!
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#0C458F]/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0C458F] to-[#2E9E52] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#0C458F]/10">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#EEF6FC] flex items-center justify-center text-[#0C458F] mb-4">
                  <ShoppingBag className="w-7 h-7 stroke-[1.8]" />
                </div>
                <h3 className="font-sans text-xl font-bold text-[#0F223D]">
                  Your bag is empty
                </h3>
                <p className="text-sm text-[#4A5B72] mt-1.5 max-w-xs mb-6">
                  Fill your family pantry with wholesome millet bars, sprouted ragi mix, and crunchy ragi bhel.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-[#0C458F] text-white text-xs font-bold rounded-full hover:bg-[#083269] transition-colors shadow-sm"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="py-4 first:pt-0 flex gap-4">
                  <div className="relative w-20 h-20 bg-[#F4F9FD] rounded-2xl overflow-hidden border border-[#0C458F]/10 flex-shrink-0 p-1.5">
                    <Image
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      fill
                      className="object-contain p-1 drop-shadow-sm"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-sans text-sm font-bold text-[#0F223D] hover:text-[#0C458F] leading-tight truncate"
                        >
                          {item.product.name}
                        </Link>
                        <span className="font-mono text-sm font-bold text-[#0C458F] flex-shrink-0">
                          ₹{item.product.mrp * item.quantity}
                        </span>
                      </div>
                      <span className="text-xs text-[#4A5B72]">
                        {item.product.netQty} · ₹{item.product.mrp} each
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#0C458F]/15 rounded-full overflow-hidden bg-[#F7FAFD]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:bg-[#E3F1FC] text-[#0C458F] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-[#0F223D]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:bg-[#E3F1FC] text-[#0C458F] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#6D7D92] hover:text-red-600 transition-colors p-1.5 rounded-full hover:bg-red-50"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && (
            <div className="p-6 bg-[#F2F8FD] border-t border-[#0C458F]/15 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#4A5B72]">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold text-[#0F223D]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs text-[#4A5B72]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#0C458F]">
                    {remainingForFree === 0 ? 'FREE' : '₹50 (Free above ₹499)'}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#0C458F]/15 flex justify-between items-baseline">
                <span className="font-sans text-base font-bold text-[#0F223D]">
                  Estimated Total
                </span>
                <span className="font-mono text-2xl font-bold text-[#0C458F]">
                  ₹{subtotal + (remainingForFree === 0 ? 0 : 50)}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 px-6 bg-[#0C458F] text-white text-center text-sm font-bold rounded-full shadow-md hover:bg-[#083269] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 px-6 bg-white text-[#0C458F] border border-[#0C458F]/20 text-center text-xs font-bold rounded-full hover:bg-[#E3F1FC] transition-colors"
                >
                  View Full Bag
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
