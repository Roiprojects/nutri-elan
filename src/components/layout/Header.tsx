import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { PRODUCTS } from '../../data/products';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  FileText,
  Lock,
  RotateCcw,
  HelpCircle,
  Plus,
  Check,
  Heart,
  Sparkles,
  Truck,
  Copy,
  User,
  LogOut,
  Package,
} from 'lucide-react';

interface HeaderProps {
  theme?: 'dark' | 'light' | 'auto';
  transparentOnTop?: boolean;
}

const POLICY_LINKS = [
  {
    label: 'Terms & Conditions',
    desc: 'Orders, allergens & transparent store terms',
    href: '/terms',
    icon: FileText,
  },
  {
    label: 'Privacy Policy',
    desc: 'How we keep your family data safe',
    href: '/privacy',
    icon: Lock,
  },
  {
    label: 'Return & Refund Policy',
    desc: '48-hour reporting & pan-India shipping',
    href: '/shipping',
    icon: RotateCcw,
  },
  {
    label: 'FAQs',
    desc: 'Maida-free recipes, storage & school boxes',
    href: '/faqs',
    icon: HelpCircle,
  },
];

const QUICK_PAGES = [
  { label: 'About Us — Two Mothers Story', href: '/story', tag: 'Story' },
  { label: 'Ingredient & Nutrition Lab', href: '/ingredients', tag: 'Nutrition' },
  { label: 'Contact Bengaluru Desk', href: '/contact', tag: 'Care' },
  { label: 'Return & Refund Policy', href: '/shipping', tag: 'Policy' },
  { label: 'Frequently Asked Questions', href: '/faqs', tag: 'Help' },
];

export const Header: React.FC<HeaderProps> = ({ transparentOnTop = false }) => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems, setIsCartOpen, addToCart, applyCoupon, appliedCoupon } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [productsOpen, setProductsOpen] = useState(false);
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const [couponCopied, setCouponCopied] = useState(false);
  const [bagPulse, setBagPulse] = useState(false);
  const prevTotalRef = useRef(totalItems);
  const productsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const policiesTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accountTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const userFirstName = user?.name.trim().split(/\s+/)[0] || 'Account';
  const userInitial = userFirstName.charAt(0).toUpperCase();

  const handleApplyTopCoupon = () => {
    applyCoupon('DASARA10');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('DASARA10').catch(() => {});
    }
    setCouponCopied(true);
    setTimeout(() => setCouponCopied(false), 2600);
  };

  const isOverDarkHero = transparentOnTop && !isScrolled;

  useEffect(() => {
    if (totalItems > prevTotalRef.current) {
      setBagPulse(true);
      const t = setTimeout(() => setBagPulse(false), 500);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setProductsOpen(false);
        setPoliciesOpen(false);
        setAccountOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const secondaryNavLinks = [
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'About Us', href: '/story' },
    { label: 'Contact', href: '/contact' },
  ];

  const isProductsActive =
    router.pathname === '/shop' || router.pathname.startsWith('/products');
  const isPolicyActive = ['/terms', '/privacy', '/shipping', '/faqs'].includes(router.pathname);

  const openProducts = () => {
    if (productsTimerRef.current) clearTimeout(productsTimerRef.current);
    setPoliciesOpen(false);
    setProductsOpen(true);
  };

  const closeProductsDelayed = () => {
    productsTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 150);
  };

  const openPolicies = () => {
    if (policiesTimerRef.current) clearTimeout(policiesTimerRef.current);
    setProductsOpen(false);
    setPoliciesOpen(true);
  };

  const closePoliciesDelayed = () => {
    policiesTimerRef.current = setTimeout(() => {
      setPoliciesOpen(false);
    }, 150);
  };

  const openAccount = () => {
    if (accountTimerRef.current) clearTimeout(accountTimerRef.current);
    setProductsOpen(false);
    setPoliciesOpen(false);
    setAccountOpen(true);
  };

  const closeAccountDelayed = () => {
    accountTimerRef.current = setTimeout(() => {
      setAccountOpen(false);
    }, 150);
  };

  const handleLogout = () => {
    setAccountOpen(false);
    setMobileMenuOpen(false);
    logout();
    if (router.pathname === '/account') {
      router.push('/');
    }
  };

  const trimmed = searchQuery.trim().toLowerCase();
  const searchResults = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.rawIngredientsText.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedPages = trimmed
    ? QUICK_PAGES.filter(
        (pg) =>
          pg.label.toLowerCase().includes(trimmed) || pg.tag.toLowerCase().includes(trimmed)
      )
    : [];

  const handleQuickAdd = (e: React.MouseEvent, prod: (typeof PRODUCTS)[number]) => {
    e.stopPropagation();
    const ok = addToCart(prod, 1);
    if (!ok) {
      setSearchOpen(false);
      return;
    }
    setQuickAddedId(prod.id);
    setTimeout(() => setQuickAddedId((curr) => (curr === prod.id ? null : curr)), 1400);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#1565C0] text-white text-xs font-semibold rounded-full shadow-lg"
      >
        Skip to main content
      </a>

      {/* Polished Sky-Cerulean Announcement Ribbon with 1-Click Coupon Pill (Fades on Scroll) */}
      <div
        className={`fixed top-0 inset-x-0 z-40 h-9 transition-all duration-500 ${
          isScrolled
            ? 'opacity-0 -translate-y-full pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="relative w-full h-full bg-gradient-to-r from-[#1662C4] via-[#247BE0] to-[#3894F0] text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 55% 100% at 50% 0%, rgba(255,255,255,0.18), transparent 70%)',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-medium tracking-wide">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#E8F4FE]">
              <Sparkles className="w-3.5 h-3.5 text-[#FEF4DF]" />
              <span>Small-Batch Bengaluru</span>
            </span>

            <span className="hidden lg:inline-block h-3 w-[1px] bg-white/25" aria-hidden="true" />

            <span className="hidden sm:inline-flex items-center gap-1.5 text-white">
              <Truck className="w-3.5 h-3.5 text-[#FEF4DF]" />
              <span>
                Free Pan-India Shipping <strong className="font-bold">₹499+</strong>
              </span>
            </span>

            <span className="hidden sm:inline-block h-3 w-[1px] bg-white/25" aria-hidden="true" />

            <div className="inline-flex items-center gap-2">
              <span className="text-[#E8F4FE]">
                <span className="hidden sm:inline">10% OFF ₹399+ with</span>
                <span className="sm:hidden">10% OFF ₹399+ ·</span>
              </span>
              <button
                type="button"
                onClick={handleApplyTopCoupon}
                title="Click to copy & apply DASARA10 to your bag"
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10.5px] sm:text-[11px] font-extrabold tracking-wider transition-all shadow-2xs active:scale-95 ${
                  couponCopied || appliedCoupon?.code === 'DASARA10'
                    ? 'bg-[#2E9E52] text-white'
                    : 'bg-[#FEF4DF] hover:bg-white text-[#0E2A47]'
                }`}
              >
                {couponCopied ? (
                  <>
                    <Check className="w-3 h-3 stroke-[2.6]" />
                    <span>DASARA10 Applied</span>
                  </>
                ) : appliedCoupon?.code === 'DASARA10' ? (
                  <>
                    <Check className="w-3 h-3 stroke-[2.6]" />
                    <span>DASARA10 Active</span>
                  </>
                ) : (
                  <>
                    <span>DASARA10</span>
                    <Copy className="w-2.5 h-2.5 opacity-65" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Elevated Frosted Flagship Navigation Bar — Aligned to Grid at Top, Floating Glass Capsule on Scroll */}
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-500 ease-out ${
          isScrolled ? 'top-2.5 sm:top-3.5 px-3 sm:px-6' : 'top-9 px-0'
        }`}
      >
        <div
          className={`transition-all duration-500 ease-out relative overflow-visible ${
            isScrolled
              ? 'max-w-6xl mx-auto rounded-full bg-white/95 backdrop-blur-2xl border border-[#C6E2FC] shadow-[0_18px_46px_-16px_rgba(14,42,71,0.18)] px-4 sm:px-6 py-2.5'
              : isOverDarkHero
              ? 'w-full bg-transparent'
              : 'w-full bg-white/95 backdrop-blur-2xl border-b border-[#D8ECFD] shadow-[0_10px_30px_-20px_rgba(21,101,192,0.22)]'
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between gap-4 ${
              isScrolled ? 'w-full' : 'max-w-7xl px-4 sm:px-6 lg:px-8 py-3'
            }`}
          >
            {/* Left: Brand Wordmark + Subtle Editorial Craft Signature */}
            <div className="flex items-center gap-3.5 flex-shrink-0">
              <Link
                href="/"
                aria-label="Nutri Elan Home"
                className="inline-flex items-center focus:outline-none"
              >
                <Logo
                  variant={isOverDarkHero ? 'light' : 'auto'}
                  size={isScrolled ? 'sm' : 'md'}
                />
              </Link>
              {!isScrolled && (
                <div className="hidden xl:flex items-center gap-2.5 pl-3.5 border-l border-[#D6E8FA]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#2E9E52]"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#557494]">
                    0% Maida · Bengaluru
                  </span>
                </div>
              )}
            </div>

            {/* Center: Sculpted Ice-Blue Frosted Pill Nav Dock (Desktop) */}
            <nav
              aria-label="Primary Navigation"
              className={`hidden lg:flex items-center gap-1 p-1 rounded-full transition-colors ${
                isOverDarkHero
                  ? 'bg-white/10 backdrop-blur-md border border-white/20'
                  : 'bg-[#F2F8FE] border border-[#DCEEFB] shadow-[inset_0_1px_2px_rgba(21,101,192,0.04)]'
              }`}
            >
              {/* Products Link + Interactive 4-Pack Mini Showcase Dropdown */}
              <div
                className="relative"
                onMouseEnter={openProducts}
                onMouseLeave={closeProductsDelayed}
              >
                <Link
                  href="/shop"
                  onClick={() => setProductsOpen(false)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] transition-all ${
                    isOverDarkHero
                      ? isProductsActive || productsOpen
                        ? 'bg-white text-[#1565C0] font-bold shadow-xs'
                        : 'text-white/95 hover:bg-white/15 font-semibold'
                      : isProductsActive || productsOpen
                      ? 'bg-white text-[#1565C0] font-bold shadow-[0_2px_10px_-2px_rgba(21,101,192,0.22)] ring-1 ring-[#CBE4FC]/80'
                      : 'text-[#1E3B5A] hover:text-[#1565C0] hover:bg-white/80 font-semibold'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
                      productsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {productsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      className="absolute left-0 top-full mt-3 w-[440px] rounded-3xl bg-white border border-[#CBE4FC] shadow-[0_26px_64px_-18px_rgba(14,42,71,0.22)] p-3 z-50"
                    >
                      <div className="flex items-center justify-between px-2.5 pt-1 pb-2.5 border-b border-[#EBF4FC]">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0]">
                          All 4 Signature Snacks
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-[#557494]">
                          Zero Maida · FSSAI Certified
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 py-2.5">
                        {PRODUCTS.map((prod) => (
                          <Link
                            key={prod.id}
                            href={`/products/${prod.slug}`}
                            onClick={() => setProductsOpen(false)}
                            className="flex items-center gap-3 p-2 rounded-2xl hover:bg-[#F2F8FE] transition-colors group"
                          >
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F6FAFE] border border-[#E3F1FD] flex-shrink-0">
                              <Image
                                src={prod.primaryImage}
                                alt={prod.name}
                                fill
                                sizes="48px"
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="block text-xs font-extrabold text-[#0E2A47] group-hover:text-[#1565C0] truncate leading-tight">
                                {prod.name}
                              </span>
                              <span className="block text-[11px] font-mono font-bold text-[#1565C0] mt-0.5">
                                ₹{prod.mrp}{' '}
                                <span className="font-normal text-[#607B96]">· {prod.netQty}</span>
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>

                      <Link
                        href="/shop"
                        onClick={() => setProductsOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-[#F2F8FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-xs font-bold transition-colors group"
                      >
                        <span>Explore Full Shop &amp; 4-Pack Bundles</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {secondaryNavLinks.map((link) => {
                const isActive = router.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-1.5 rounded-full text-[13px] transition-all ${
                      isOverDarkHero
                        ? isActive
                          ? 'bg-white text-[#1565C0] font-bold shadow-xs'
                          : 'text-white/95 hover:bg-white/15 font-semibold'
                        : isActive
                        ? 'bg-white text-[#1565C0] font-bold shadow-[0_2px_10px_-2px_rgba(21,101,192,0.22)] ring-1 ring-[#CBE4FC]/80'
                        : 'text-[#1E3B5A] hover:text-[#1565C0] hover:bg-white/80 font-semibold'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Clean Policies Dropdown */}
              <div
                className="relative"
                onMouseEnter={openPolicies}
                onMouseLeave={closePoliciesDelayed}
              >
                <button
                  type="button"
                  onClick={() => setPoliciesOpen((v) => !v)}
                  aria-expanded={policiesOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-[13px] transition-all ${
                    isOverDarkHero
                      ? isPolicyActive || policiesOpen
                        ? 'bg-white text-[#1565C0] font-bold shadow-xs'
                        : 'text-white/95 hover:bg-white/15 font-semibold'
                      : isPolicyActive || policiesOpen
                      ? 'bg-white text-[#1565C0] font-bold shadow-[0_2px_10px_-2px_rgba(21,101,192,0.22)] ring-1 ring-[#CBE4FC]/80'
                      : 'text-[#1E3B5A] hover:text-[#1565C0] hover:bg-white/80 font-semibold'
                  }`}
                >
                  <span>Policies</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
                      policiesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {policiesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      className="absolute right-0 top-full mt-3 w-72 rounded-2xl bg-white border border-[#CBE4FC] shadow-[0_24px_60px_rgba(14,42,71,0.18)] p-2 space-y-0.5 z-50"
                    >
                      {POLICY_LINKS.map((item) => {
                        const Icon = item.icon;
                        const active = router.pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setPoliciesOpen(false)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors group ${
                              active
                                ? 'bg-[#E3F1FC] text-[#1565C0]'
                                : 'hover:bg-[#F5F9FD] text-[#0E2A47]'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                                active
                                  ? 'bg-[#1565C0] text-white'
                                  : 'bg-[#EEF6FC] text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-bold leading-tight">
                                {item.label}
                              </span>
                              <span className="block text-[11px] text-[#4A647E] mt-0.5 leading-snug">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right: Tactile Ice-Blue Utility Group + Gradient Sky-Cerulean Bag Pill */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products and ingredients (Ctrl+K)"
                className={`inline-flex items-center justify-center gap-2 h-9 rounded-full transition-all ${
                  isOverDarkHero
                    ? 'w-9 xl:w-auto xl:px-3.5 text-white bg-white/10 hover:bg-white/20 border border-white/20'
                    : 'w-9 xl:w-auto xl:px-3.5 bg-[#F2F8FE] hover:bg-[#E4F2FE] border border-[#D4E9FC] text-[#2B4C6F] hover:text-[#1565C0]'
                }`}
              >
                <Search className="w-4 h-4 stroke-[2.1] flex-shrink-0" />
                <span className="hidden xl:inline text-xs font-semibold">Search</span>
              </button>

              <Link
                href="/wishlist"
                aria-label={`Open wishlist, ${wishlistCount} saved items`}
                className={`relative hidden sm:flex w-9 h-9 rounded-full items-center justify-center transition-all ${
                  isOverDarkHero
                    ? 'text-white bg-white/10 hover:bg-white/20 border border-white/20'
                    : 'bg-[#F2F8FE] hover:bg-[#E4F2FE] border border-[#D4E9FC] text-[#2B4C6F] hover:text-[#1565C0]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 stroke-[2.1] ${
                    wishlistCount > 0 ? 'fill-[#E5484D] text-[#E5484D]' : ''
                  }`}
                />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E5484D] text-white font-mono text-[10px] font-bold flex items-center justify-center shadow-xs">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Account / Sign In Pill */}
              {isAuthenticated ? (
                <div
                  className="relative hidden sm:block"
                  onMouseEnter={openAccount}
                  onMouseLeave={closeAccountDelayed}
                >
                  <button
                    type="button"
                    onClick={() => setAccountOpen((v) => !v)}
                    aria-expanded={accountOpen}
                    aria-haspopup="menu"
                    className={`inline-flex items-center gap-2 pl-1.5 pr-3 h-9 rounded-full text-xs font-bold transition-all ${
                      isOverDarkHero
                        ? 'bg-white/15 hover:bg-white/25 border border-white/25 text-white'
                        : 'bg-[#F2F8FE] hover:bg-[#E4F2FE] border border-[#D4E9FC] text-[#0E2A47]'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1662C4] to-[#3894F0] text-white font-mono text-[11px] font-extrabold flex items-center justify-center">
                      {userInitial}
                    </span>
                    <span className="max-w-[78px] truncate">{userFirstName}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                        accountOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {accountOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        role="menu"
                        className="absolute right-0 top-full mt-3 w-60 rounded-2xl bg-white border border-[#CBE4FC] shadow-[0_24px_60px_rgba(14,42,71,0.18)] p-2 z-50 space-y-1"
                      >
                        <div className="px-3 py-2 border-b border-[#EFF6FC]">
                          <span className="block text-xs font-extrabold text-[#0E2A47] truncate">
                            {user?.name}
                          </span>
                          <span className="block text-[11px] text-[#557494] truncate">
                            {user?.email}
                          </span>
                        </div>
                        <Link
                          href="/account"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F2F8FE] text-xs font-bold text-[#0E2A47] hover:text-[#1565C0] transition-colors"
                        >
                          <Package className="w-4 h-4 text-[#1565C0]" />
                          <span>My Profile &amp; Orders</span>
                        </Link>
                        <Link
                          href="/wishlist"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F2F8FE] text-xs font-bold text-[#0E2A47] hover:text-[#1565C0] transition-colors"
                        >
                          <Heart className="w-4 h-4 text-[#1565C0]" />
                          <span>Saved Wishlist ({wishlistCount})</span>
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFF1F2] text-xs font-bold text-[#B42318] transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/login"
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full text-xs font-bold transition-all ${
                    isOverDarkHero
                      ? 'bg-white/15 hover:bg-white/25 border border-white/25 text-white'
                      : 'bg-[#F2F8FE] hover:bg-[#E4F2FE] border border-[#CBE4FC] text-[#1565C0]'
                  }`}
                >
                  <User className="w-3.5 h-3.5 stroke-[2.2]" />
                  <span>Sign In</span>
                </Link>
              )}

              <motion.button
                type="button"
                animate={bagPulse ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping bag, ${totalItems} items`}
                className={`inline-flex items-center gap-2 pl-4 pr-2 h-9 rounded-full text-xs font-bold transition-all ${
                  isOverDarkHero
                    ? 'bg-white text-[#1565C0] hover:bg-[#DCEEFB] shadow-sm'
                    : 'bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white shadow-[0_8px_22px_-6px_rgba(21,101,192,0.5)]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 stroke-[2.2]" />
                <span className="hidden sm:inline">Bag</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full font-mono text-[11px] font-extrabold transition-colors ${
                    isOverDarkHero
                      ? 'bg-[#1565C0] text-white'
                      : totalItems > 0
                      ? 'bg-[#FEF4DF] text-[#0E2A47]'
                      : 'bg-white text-[#1565C0]'
                  }`}
                >
                  {totalItems}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                  isOverDarkHero
                    ? 'text-white bg-white/10 hover:bg-white/20 border border-white/20'
                    : 'bg-[#F2F8FE] hover:bg-[#E4F2FE] border border-[#D4E9FC] text-[#0E2A47]'
                }`}
              >
                <Menu className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>
          </div>
        </div>

        {/* Ultra-Fine Sky-Blue Viewport Reading Progress Line */}
        {isScrolled && (
          <div
            className="fixed top-0 left-0 z-50 h-[2px] bg-gradient-to-r from-[#5CA8F6] via-[#1565C0] to-[#2E9E52] transition-[width] duration-100 ease-out pointer-events-none"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            aria-hidden="true"
          />
        )}
      </header>

      {/* Command Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0A2652]/55 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Search Nutri Elan"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#CBE4FC] p-5 sm:p-6 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#EBF4FC]">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-4 h-4 text-[#1565C0]" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search ragi bhel, millet bar, dates, refund policy..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-[#0E2A47] placeholder:text-[#6D7D92] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 rounded-full text-[#4A647E] hover:bg-[#EEF6FC] hover:text-[#1565C0] transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto space-y-4">
                {trimmed === '' ? (
                  <>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A647E] block mb-3">
                        All 4 Signature Packs
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PRODUCTS.map((p) => {
                          const isAdded = quickAddedId === p.id;
                          return (
                            <div
                              key={p.id}
                              onClick={() => {
                                router.push(`/products/${p.slug}`);
                                setSearchOpen(false);
                              }}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  router.push(`/products/${p.slug}`);
                                  setSearchOpen(false);
                                }
                              }}
                              className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[#F5F9FD] hover:bg-[#E3F1FC] border border-[#DCEEFB] text-left transition-colors group cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white flex-shrink-0 shadow-xs">
                                  <Image
                                    src={p.primaryImage}
                                    alt={p.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <span className="font-sans text-sm font-bold text-[#0E2A47] block truncate group-hover:text-[#1565C0]">
                                    {p.name}
                                  </span>
                                  <span className="text-[11px] font-mono text-[#4A647E]">
                                    ₹{p.mrp} · {p.netQty}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => handleQuickAdd(e, p)}
                                aria-label={`Quick add ${p.name}`}
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                                  isAdded
                                    ? 'bg-[#2E9E52] text-white'
                                    : 'bg-[#1565C0] text-white hover:bg-[#0C458F]'
                                }`}
                              >
                                {isAdded ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A647E] block mb-2.5">
                        Quick Links
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_PAGES.map((pg) => (
                          <button
                            key={pg.href}
                            type="button"
                            onClick={() => {
                              router.push(pg.href);
                              setSearchOpen(false);
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-white border border-[#CBE4FC] hover:border-[#1565C0] hover:text-[#1565C0] text-xs font-semibold text-[#0E2A47] transition-colors"
                          >
                            {pg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : searchResults.length > 0 || matchedPages.length > 0 ? (
                  <div className="space-y-4">
                    {searchResults.map((prod) => {
                      const isAdded = quickAddedId === prod.id;
                      return (
                        <div
                          key={prod.id}
                          onClick={() => {
                            router.push(`/products/${prod.slug}`);
                            setSearchOpen(false);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              router.push(`/products/${prod.slug}`);
                              setSearchOpen(false);
                            }
                          }}
                          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#EEF6FC] transition-colors text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="relative w-12 h-12 bg-[#F5F9FD] rounded-xl overflow-hidden flex-shrink-0">
                              <Image
                                src={prod.primaryImage}
                                alt={prod.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-sans text-sm font-bold text-[#0E2A47] truncate">
                                {prod.name}
                              </h4>
                              <span className="text-[11px] text-[#4A647E] font-mono">
                                ₹{prod.mrp} · {prod.netQty}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={(e) => handleQuickAdd(e, prod)}
                              className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors ${
                                isAdded
                                  ? 'bg-[#2E9E52] text-white'
                                  : 'bg-[#1565C0] text-white hover:bg-[#0C458F]'
                              }`}
                            >
                              {isAdded ? 'Added' : '+ Add'}
                            </button>
                            <ArrowRight className="w-4 h-4 text-[#1565C0]" />
                          </div>
                        </div>
                      );
                    })}

                    {matchedPages.map((pg) => (
                      <button
                        key={pg.href}
                        type="button"
                        onClick={() => {
                          router.push(pg.href);
                          setSearchOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#F2F8FD] text-left transition-colors"
                      >
                        <span className="text-xs font-bold text-[#0E2A47]">{pg.label}</span>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E3F1FC] text-[#1565C0] font-bold">
                          {pg.tag}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-xs text-[#4A647E]">
                    No matches found for &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end p-3 bg-[#0A2652]/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="w-full max-w-xs h-full bg-white rounded-3xl border border-[#CBE4FC] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#EBF4FC]">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                    <Logo variant="auto" size="sm" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-[#EEF6FC] text-[#1565C0] flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-4">
                  {isAuthenticated ? (
                    <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#F2F8FE] border border-[#CBE4FC]">
                      <Link
                        href="/account"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 min-w-0"
                      >
                        <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1662C4] to-[#3894F0] text-white font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                          {userInitial}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-extrabold text-[#0E2A47] truncate">
                            {user?.name}
                          </span>
                          <span className="block text-[10px] text-[#1565C0] font-semibold">
                            View Profile &amp; Orders
                          </span>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        aria-label="Sign out"
                        className="p-2 rounded-full bg-white text-[#B42318] border border-[#F4D3D6]"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#F2F8FE] border border-[#CBE4FC] text-[#1565C0] text-xs font-extrabold"
                    >
                      <span className="inline-flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>Sign In / Create Account</span>
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>

                <nav className="py-4 space-y-1">
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                      isProductsActive
                        ? 'bg-[#1565C0] text-white'
                        : 'text-[#0E2A47] hover:bg-[#EEF6FC]'
                    }`}
                  >
                    <span>Products</span>
                    <ArrowRight className="w-4 h-4 opacity-60" />
                  </Link>

                  {secondaryNavLinks.map((link) => {
                    const isActive = router.pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#1565C0] text-white'
                            : 'text-[#0E2A47] hover:bg-[#EEF6FC]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-60" />
                      </Link>
                    );
                  })}

                  <div className="pt-4 mt-3 border-t border-[#EBF4FC]">
                    <span className="px-4 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A647E] block mb-2">
                      Policies &amp; Help
                    </span>
                    {POLICY_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2 rounded-xl text-xs font-semibold text-[#4A647E] hover:bg-[#F2F8FD] hover:text-[#1565C0]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#1662C4] to-[#2B82E5] text-white text-xs font-bold rounded-full shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Open Bag ({totalItems})</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
