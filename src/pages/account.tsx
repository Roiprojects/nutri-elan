import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { OrderReviewCard } from '../components/reviews/OrderReviewCard';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import {
  Package,
  Heart,
  ShieldCheck,
  ArrowRight,
  LogOut,
  ShoppingBag,
  Phone,
  Mail,
  Sparkles,
  Tag,
  Star,
} from 'lucide-react';

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isAuthReady, orders, logout } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const { totalItems, setIsCartOpen } = useCart();
  const [reviewingOrderId, setReviewingOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthReady && !isAuthenticated) {
      router.replace('/login?next=/account');
    }
  }, [isAuthReady, isAuthenticated, router]);

  if (!isAuthReady || !user) {
    return (
      <>
        <Head>
          <title>My Account | Nutri Elan Foods</title>
        </Head>
        <Header />
        <main className="pt-36 pb-24 min-h-screen bg-gradient-to-b from-[#EBF5FE] to-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <span className="inline-block w-8 h-8 rounded-full border-2 border-[#1565C0] border-t-transparent animate-spin" />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#557494]">
              Loading your family profile...
            </p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const initial = user.name.trim().charAt(0).toUpperCase() || 'N';

  const handleSignOut = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      <Head>
        <title>{user.name} | My Nutri Elan Account</title>
      </Head>

      <Header />

      <main
        id="main-content"
        className="pt-32 sm:pt-36 pb-20 sm:pb-28 bg-gradient-to-b from-[#EBF5FE] via-[#F7FBFF] to-[#FFFFFF] min-h-screen"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Luminous Account Profile Banner */}
          <div className="rounded-[2.25rem] bg-white border border-[#CBE4FC] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(21,101,192,0.22)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1662C4] to-[#3894F0] text-white font-serif text-3xl font-bold flex items-center justify-center shadow-md flex-shrink-0">
                {initial}
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#1565C0] block">
                  Nutri Elan Family Member
                </span>
                <h1 className="editorial-display text-2xl sm:text-4xl text-[#0E2A47] leading-tight">
                  {user.name}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#557494] mt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#1565C0]" />
                    <span>{user.email}</span>
                  </span>
                  {user.phone && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Phone className="w-3.5 h-3.5 text-[#1565C0]" />
                      <span>{user.phone}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EBF5FE] hover:bg-[#DCEEFB] border border-[#CBE4FC] text-xs font-bold text-[#1565C0] transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag ({totalItems})</span>
              </button>
              <Link
                href="/wishlist"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#0E2A47] transition-colors"
              >
                <Heart className="w-3.5 h-3.5 text-[#E5484D]" />
                <span>Wishlist ({wishlistCount})</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFF1F2] hover:bg-[#FFE4E6] border border-[#FECDD3] text-xs font-bold text-[#B42318] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Orders & Perks Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 8 Cols: Order History */}
            <div className="lg:col-span-8 bg-white rounded-[2rem] p-6 sm:p-8 border border-[#CBE4FC] shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-[#EFF6FC] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
                    <Package className="w-4 h-4" />
                  </div>
                  <h2 className="font-sans text-lg font-extrabold text-[#0E2A47]">
                    Your Orders
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-[#557494]">
                  {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <p className="text-sm text-[#4A647E] max-w-sm mx-auto">
                    You haven&apos;t placed an order yet. Explore our four zero-maida millet &amp;
                    ragi snacks and enjoy 10% OFF ₹399+ with <strong>DASARA10</strong>.
                  </p>
                  <Link
                    href="/shop"
                    className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] text-white text-xs font-bold shadow-sm"
                  >
                    <span>Explore All 4 Snacks</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => {
                    const isReviewOpen = reviewingOrderId === ord.id;
                    return (
                      <div
                        key={ord.id}
                        className="p-5 rounded-2xl bg-[#F7FBFF] border border-[#DCEEFB] space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-extrabold text-[#1565C0]">
                                {ord.id}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ECF9F2] text-[#1E6B47] border border-[#BBE5CE]">
                                {ord.status}
                              </span>
                              {ord.occasion && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white text-[#557494] border border-[#DCEEFB]">
                                  {ord.occasion}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-bold text-[#0E2A47]">{ord.itemsSummary}</p>
                            <p className="text-[11px] text-[#557494] font-mono">
                              {ord.date} · {ord.city} · {ord.paymentMethod}
                            </p>
                          </div>

                          <div className="sm:text-right flex flex-wrap sm:flex-col items-center sm:items-end justify-between gap-2">
                            <span className="font-mono text-lg font-extrabold text-[#0E2A47]">
                              ₹{ord.total}
                            </span>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setReviewingOrderId(isReviewOpen ? null : ord.id)
                                }
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF4DF] hover:bg-[#FDE7BA] text-[#9A6310] text-[11px] font-bold transition-colors"
                              >
                                <Star className="w-3 h-3 fill-current" />
                                <span>{isReviewOpen ? 'Close Review' : 'Rate & Review'}</span>
                              </button>
                              <Link
                                href="/shop"
                                className="text-xs font-bold text-[#1565C0] hover:underline"
                              >
                                Reorder →
                              </Link>
                            </div>
                          </div>
                        </div>

                        {isReviewOpen && (
                          <OrderReviewCard
                            orderId={ord.id}
                            reviewerName={user.name}
                            compact
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right 4 Cols: Active Rewards & Bengaluru Care Desk */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-[2rem] bg-gradient-to-br from-[#1662C4] via-[#247BE0] to-[#3B95F0] text-white p-6 space-y-3 shadow-md">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FEF4DF] font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  <Tag className="w-3 h-3" />
                  <span>Active Member Perk</span>
                </div>
                <h3 className="editorial-display text-2xl text-white leading-snug">
                  10% OFF with <span className="italic font-normal text-[#FEF4DF]">DASARA10</span>
                </h3>
                <p className="text-xs text-[#E3F2FD] leading-relaxed">
                  Valid on all orders above ₹399 — freshly dispatched in 3–4 days via Shiprocket.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FEF4DF] hover:bg-white text-[#0E2A47] text-xs font-extrabold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B47010]" />
                  <span>Shop Snack Box</span>
                </Link>
              </div>

              <div className="bg-white rounded-[2rem] p-6 border border-[#CBE4FC] space-y-3">
                <div className="flex items-center gap-2 text-[#1565C0]">
                  <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                  <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                    Bengaluru Customer Care
                  </h3>
                </div>
                <p className="text-xs text-[#4A647E] leading-relaxed">
                  Questions about allergens, school boxes, or bulk gifting? Reach our kitchen desk
                  at <strong className="font-mono text-[#0E2A47]">+91 99723 87879</strong> or{' '}
                  <strong className="font-mono text-[#0E2A47]">nutrielanfoods@gmail.com</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
