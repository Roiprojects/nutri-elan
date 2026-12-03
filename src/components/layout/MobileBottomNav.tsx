import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Home, Store, Heart, ShoppingBag, User } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();
  const { count: wishlistCount } = useWishlist();

  const isHome = router.pathname === '/';
  const isShop = router.pathname === '/shop' || router.pathname.startsWith('/products');
  const isWishlist = router.pathname === '/wishlist';
  const isAuth = router.pathname === '/login' || router.pathname === '/account';

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-xl border-t border-[#DCEEFB] shadow-[0_-10px_30px_rgba(21,101,192,0.10)] px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isHome ? 'text-[#1565C0]' : 'text-[#4A647E]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isShop ? 'text-[#1565C0]' : 'text-[#4A647E]'
          }`}
        >
          <Store className="w-5 h-5" />
          <span className="text-[10px] font-bold">Shop</span>
        </Link>

        <Link
          href={isAuthenticated ? '/account' : '/login'}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isAuth ? 'text-[#1565C0]' : 'text-[#4A647E]'
          }`}
        >
          <span
            className={`w-9 h-7 rounded-full flex items-center justify-center ${
              isAuth ? 'bg-[#1565C0] text-white' : 'bg-[#EBF5FE] text-[#1565C0]'
            }`}
          >
            <User className="w-4 h-4" />
          </span>
          <span className="text-[10px] font-bold">
            {isAuthenticated ? 'Account' : 'Sign In'}
          </span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors ${
            isWishlist ? 'text-[#1565C0]' : 'text-[#4A647E]'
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
          className="relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl text-[#1565C0]"
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#1565C0] text-white text-[9px] font-mono font-bold flex items-center justify-center">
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
