import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    clearCart,
  } = useCart();

  const shippingCost = subtotal >= 499 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + shippingCost;

  return (
    <>
      <Head>
        <title>Your Shopping Bag | Nutri Elan</title>
      </Head>

      <Header theme="light" />

      <main className="pt-36 pb-24 bg-transparent min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-aubergine-950">
              Shopping Bag ({totalItems})
            </h1>
            <p className="text-sm text-aubergine-800/80 mt-1">
              Review your wholesome picks before checkout.
            </p>
          </div>

          {items.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 border border-ivory-300 text-center max-w-lg mx-auto shadow-sm space-y-4">
              <ShoppingBag className="w-12 h-12 text-champagne-600 mx-auto" />
              <h2 className="font-serif text-2xl font-bold text-aubergine-950">
                Your Bag is Currently Empty
              </h2>
              <p className="text-sm text-aubergine-800/80">
                Explore our collection of clean, handcrafted children’s nutrition.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-aubergine-950 text-ivory-50 text-xs font-bold rounded-full hover:bg-champagne-500 hover:text-aubergine-950 transition-colors shadow-sm"
                >
                  <span>Explore the Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              {/* Items List */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm divide-y divide-ivory-200">
                {items.map((item) => (
                  <div key={item.product.id} className="py-6 first:pt-0 last:pb-0 flex gap-6">
                    <div className="relative w-24 h-24 bg-[#F0E5D3] rounded-2xl overflow-hidden border border-[rgba(53,16,29,0.12)] p-2 flex-shrink-0 flex items-center justify-center">
                      <Image
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        fill
                        className="object-contain p-1 drop-shadow-xs"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link href={`/products/${item.product.slug}`}>
                            <h3 className="font-serif text-base font-bold text-aubergine-950 hover:text-elan-blue transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <span className="text-xs text-gray-500 block">
                            {item.product.netQty} • ₹{item.product.mrp} each
                          </span>
                        </div>
                        <span className="font-mono text-base font-bold text-aubergine-950">
                          ₹{item.product.mrp * item.quantity}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-ivory-300 rounded-full bg-ivory-50 px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1 hover:text-elan-blue text-aubergine-900 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-mono text-xs font-bold text-aubergine-950">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1 hover:text-elan-blue text-aubergine-900 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors text-xs flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-sm space-y-6">
                <h2 className="font-serif text-xl font-bold text-aubergine-950 border-b border-ivory-200 pb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm text-aubergine-900">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="font-mono font-semibold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Standard Shipping</span>
                    <span className="font-mono font-semibold">
                      {shippingCost === 0 ? (
                        <span className="text-elan-green font-bold">FREE</span>
                      ) : (
                        `₹${shippingCost}`
                      )}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-[11px] text-champagne-600">
                      Add ₹{499 - subtotal} more for Free Shipping across India!
                    </p>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated GST (included)</span>
                    <span className="font-mono text-gray-500">₹{(subtotal * 0.05).toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-ivory-200 flex justify-between items-baseline">
                  <span className="font-serif text-lg font-bold text-aubergine-950">
                    Grand Total
                  </span>
                  <span className="font-serif text-2xl font-bold text-aubergine-950 font-mono">
                    ₹{grandTotal}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-3.5 px-6 bg-aubergine-950 text-ivory-50 text-center text-xs font-bold rounded-full shadow-lg hover:bg-champagne-500 hover:text-aubergine-950 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <div className="pt-2 text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-elan-green" />
                  <span>Secure 256-Bit SSL Checkout</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
