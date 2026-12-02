import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Home, Store, Package, Heart, ShoppingBag } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const router = useRouter();
  const { totalItems, setIsCartOpen } = useCart();
  const { count: wishlistCount } = useWishlist();

  const isHome = router.pathname === '/';
  const isShop = router.pathname === '/shop' || router.pathname.startsWith('/products');
  const isWishlist = router.pathname === '/wishlist';

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-xl border-t border-[#0C458F]/15 shadow-[0_-10px_30px_rgba(12,69,143,0.10)] px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isHome ? 'text-[#0C458F]' : 'text-[#4A5B72]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isShop ? 'text-[#0C458F]' : 'text-[#4A5B72]'
          }`}
        >
          <Store className="w-5 h-5" />
          <span className="text-[10px] font-bold">Shop</span>
        </Link>

        <Link
          href="/#tiffin-builder"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[#0C458F]"
        >
          <span className="w-9 h-7 rounded-full bg-[#E3F1FC] flex items-center justify-center">
            <Package className="w-4 h-4" />
          </span>
          <span className="text-[10px] font-bold">Tiffin Box</span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isWishlist ? 'text-[#0C458F]' : 'text-[#4A5B72]'
          }`}
        >
          <span className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#E5484D] text-white text-[9px] font-mono font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-bold">Saved</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[#0C458F]"
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#0C458F] text-white text-[9px] font-mono font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </span>
          <span className="text-[10px] font-bold">Bag</span>
        </button>
      </div>
    </nav>
  );
};
