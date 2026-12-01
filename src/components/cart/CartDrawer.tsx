import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Background backdrop */}
      <div
        className="fixed inset-0 bg-aubergine-950/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 bg-ivory-100 border-b border-ivory-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-aubergine-950" />
              <h2
                id="slide-over-title"
                className="font-serif text-lg font-bold text-aubergine-950"
              >
                Shopping Bag ({totalItems})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-aubergine-800 hover:text-aubergine-950 rounded-full hover:bg-ivory-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-ivory-200">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-ivory-200 flex items-center justify-center text-aubergine-700 mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-aubergine-950">
                  Your bag is empty
                </h3>
                <p className="text-sm text-aubergine-800/70 mt-1 max-w-xs mb-6">
                  Add some delicious & healthy Nutri Elan favorites to get started!
                </p>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-aubergine-950 text-ivory-50 text-sm font-semibold rounded-full hover:bg-aubergine-900 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 bg-[#F0E5D3] rounded-xl overflow-hidden border border-[rgba(53,16,29,0.12)] flex-shrink-0 p-1.5 flex items-center justify-center">
                    <Image
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      fill
                      className="object-contain p-1 drop-shadow-xs"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif text-sm font-semibold text-aubergine-950 leading-tight">
                          {item.product.name}
                        </h4>
                        <span className="font-mono text-sm font-bold text-aubergine-950 ml-2">
                          ₹{item.product.mrp * item.quantity}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {item.product.netQty} • ₹{item.product.mrp} each
                      </span>
                    </div>

                    {/* Quantity modifier and delete */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-ivory-300 rounded-lg overflow-hidden bg-ivory-50">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-ivory-200 text-aubergine-900 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-semibold text-aubergine-950">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-ivory-200 text-aubergine-900 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with subtotal and Checkout */}
          {items.length > 0 && (
            <div className="p-6 bg-ivory-100 border-t border-ivory-300 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-aubergine-800">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Shipping & Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="pt-2 border-t border-ivory-300 flex justify-between items-baseline">
                <span className="font-serif text-base font-bold text-aubergine-950">
                  Estimated Total
                </span>
                <span className="font-serif text-2xl font-bold text-aubergine-950 font-mono">
                  ₹{subtotal}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 px-6 bg-aubergine-950 text-ivory-50 text-center text-sm font-semibold rounded-full shadow-lg hover:bg-champagne-500 hover:text-aubergine-950 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 px-6 bg-white text-aubergine-900 border border-ivory-300 text-center text-xs font-semibold rounded-full hover:bg-ivory-200 transition-colors"
                >
                  View Full Cart
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
