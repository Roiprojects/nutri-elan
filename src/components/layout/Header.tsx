import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { PRODUCTS } from '../../data/products';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Play,
  Sparkles,
  ChevronDown,
  FileText,
  Lock,
  RotateCcw,
  HelpCircle,
  Plus,
  Check,
  Heart,
} from 'lucide-react';

interface HeaderProps {
  theme?: 'dark' | 'light' | 'auto';
  isPinnedStage?: boolean;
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
  { label: 'About Us — Our Story', href: '/story', tag: 'Brand' },
  { label: 'Ingredient Transparency Lab', href: '/ingredients', tag: 'Nutrition' },
  { label: 'Build Your Family Tiffin Box', href: '/#tiffin-builder', tag: 'Bundle' },
  { label: 'Contact Bengaluru Support', href: '/contact', tag: 'Care' },
  { label: 'Return & Refund Policy', href: '/shipping', tag: 'Policy' },
  { label: 'Frequently Asked Questions', href: '/faqs', tag: 'Help' },
];

export const Header: React.FC<HeaderProps> = () => {
  const router = useRouter();
  const { totalItems, setIsCartOpen, addToCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);
  const [bagPulse, setBagPulse] = useState(false);
  const prevTotalRef = useRef(totalItems);
  const policiesTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (totalItems > prevTotalRef.current) {
      setBagPulse(true);
      const t = setTimeout(() => setBagPulse(false), 550);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);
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
        setPoliciesOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navLinks = [
    { label: 'Products', href: '/shop' },
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'About Us', href: '/story' },
    { label: 'Film', href: '/#brand-film', isFilm: true },
    { label: 'Contact', href: '/contact' },
  ];

  const isPolicyActive = ['/terms', '/privacy', '/shipping', '/faqs'].includes(router.pathname);

  const openPolicies = () => {
    if (policiesTimerRef.current) clearTimeout(policiesTimerRef.current);
    setPoliciesOpen(true);
    setHoveredHref('policies');
  };

  const closePoliciesDelayed = () => {
    policiesTimerRef.current = setTimeout(() => {
      setPoliciesOpen(false);
      setHoveredHref((prev) => (prev === 'policies' ? null : prev));
    }, 150);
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
    addToCart(prod, 1);
    setQuickAddedId(prod.id);
    setTimeout(() => setQuickAddedId((curr) => (curr === prod.id ? null : curr)), 1400);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#0C458F] text-white text-xs font-semibold rounded-full shadow-lg"
      >
        Skip to main content
      </a>

      {/* Floating Island Navigation Container */}
      <div className="fixed top-3.5 sm:top-5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none flex flex-col items-center">
        <header
          className={`pointer-events-auto relative w-full rounded-full transition-all duration-500 ease-out ${
            isScrolled
              ? 'max-w-4xl bg-white/95 backdrop-blur-xl shadow-[0_18px_48px_rgba(12,69,143,0.18)] ring-1 ring-[#0C458F]/20 py-2 px-3 sm:px-4'
              : 'max-w-5xl bg-white/95 backdrop-blur-lg shadow-[0_12px_36px_rgba(12,69,143,0.10)] ring-1 ring-[#0C458F]/15 py-2.5 px-3.5 sm:px-5'
          }`}
        >
          {/* Inner Rounded Clip for Bottom Scroll Progress Hairline (keeps dropdown unclipped!) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#0C458F] via-[#3D78C9] to-[#2E9E52] transition-[width] duration-100 ease-out"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>

          <div className="relative z-10 flex items-center justify-between gap-3">
            {/* Left: Authentic Blue Nutri Elan Logo */}
            <Link
              href="/"
              aria-label="Nutri Elan Home"
              className="inline-flex items-center pl-1.5 pr-2 py-0.5 rounded-full hover:bg-[#EEF6FC] transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F]"
            >
              <Logo variant="auto" size="sm" />
            </Link>

            {/* Center: Sky-Ice Sliding Pill Track (Desktop) */}
            <nav
              aria-label="Primary Navigation"
              onMouseLeave={() => {
                if (!policiesOpen) setHoveredHref(null);
              }}
              className="hidden lg:flex items-center gap-0.5 bg-[#EEF6FC] p-1 rounded-full border border-[#0C458F]/10"
            >
              {navLinks.map((link) => {
                const isActive = router.pathname === link.href;
                const isHighlighted = hoveredHref === link.href || (!hoveredHref && isActive);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => {
                      setPoliciesOpen(false);
                      setHoveredHref(link.href);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors inline-flex items-center gap-1.5 ${
                      isActive ? 'text-[#0C458F]' : 'text-[#0F223D]/80 hover:text-[#0C458F]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="floatingNavHoverPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(12,69,143,0.12)] ring-1 ring-[#0C458F]/10"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {link.isFilm && (
                        <Play className="w-3 h-3 fill-[#2E9E52] text-[#2E9E52]" />
                      )}
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0C458F]" />}
                    </span>
                  </Link>
                );
              })}

              {/* Policies Dropdown Pill (matching nutrielan.com's Policies dropdown, elevated 20x) */}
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
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors inline-flex items-center gap-1 ${
                    isPolicyActive || policiesOpen
                      ? 'text-[#0C458F]'
                      : 'text-[#0F223D]/80 hover:text-[#0C458F]'
                  }`}
                >
                  {(hoveredHref === 'policies' || (!hoveredHref && isPolicyActive)) && (
                    <motion.span
                      layoutId="floatingNavHoverPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(12,69,143,0.12)] ring-1 ring-[#0C458F]/10"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <span>Policies</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        policiesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence>
                  {policiesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      role="menu"
                      className="absolute right-0 top-full mt-3 w-72 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#0C458F]/15 shadow-[0_24px_60px_rgba(12,69,143,0.22)] p-2.5 space-y-1 z-50"
                    >
                      {POLICY_LINKS.map((item) => {
                        const Icon = item.icon;
                        const active = router.pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setPoliciesOpen(false)}
                            className={`flex items-start gap-3 p-2.5 rounded-2xl transition-all group ${
                              active
                                ? 'bg-[#E3F1FC] text-[#0C458F]'
                                : 'hover:bg-[#F2F8FD] text-[#0F223D]'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                active
                                  ? 'bg-[#0C458F] text-white'
                                  : 'bg-[#EEF6FC] text-[#0C458F] group-hover:bg-[#0C458F] group-hover:text-white'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-extrabold leading-tight">
                                {item.label}
                              </span>
                              <span className="block text-[11px] text-[#4A5B72] mt-0.5 leading-snug">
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

            {/* Right: Command Search Pill + Wishlist Heart + Royal Cobalt Bag Pill + Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products and ingredients (Ctrl+K)"
                className="h-9 px-2.5 sm:px-3 rounded-full bg-[#EEF6FC] hover:bg-[#0C458F] hover:text-white text-[#0C458F] flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F] group"
              >
                <Search className="w-4 h-4 stroke-[2.2]" />
                <span className="hidden xl:inline text-[11px] font-mono font-semibold opacity-70 group-hover:opacity-100">
                  ⌘K
                </span>
              </button>

              <Link
                href="/wishlist"
                aria-label={`Open wishlist, ${wishlistCount} saved items`}
                className="relative hidden sm:flex w-9 h-9 rounded-full bg-[#EEF6FC] hover:bg-[#0C458F] hover:text-white text-[#0C458F] items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F]"
              >
                <Heart
                  className={`w-4 h-4 stroke-[2.2] ${
                    wishlistCount > 0 ? 'fill-[#E5484D] text-[#E5484D]' : ''
                  }`}
                />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E5484D] text-white font-mono text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <motion.button
                type="button"
                animate={bagPulse ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping bag, ${totalItems} items`}
                className="btn-shimmer inline-flex items-center gap-2 pl-3.5 pr-2 py-1.5 rounded-full bg-[#0C458F] text-white text-xs font-semibold hover:bg-[#083269] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C458F]"
              >
                <ShoppingBag className="w-3.5 h-3.5 stroke-[2.2]" />
                <span className="hidden sm:inline">Bag</span>
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-white text-[#0C458F] font-mono text-[11px] font-bold">
                  {totalItems}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-9 h-9 rounded-full bg-[#EEF6FC] hover:bg-[#0C458F] hover:text-white text-[#0C458F] flex items-center justify-center transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Subtle Floating Offer & Shipping Pill (vanishes cleanly on scroll) */}
        <AnimatePresence>
          {!isScrolled && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto mt-2 hidden sm:inline-flex items-center gap-2.5 px-4 py-1 rounded-full bg-[#0C458F]/95 backdrop-blur-md text-white text-[11px] font-medium tracking-wide shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-[#FDE7BA]" />
              <span>Free Shipping on Orders Above ₹499</span>
              <span className="text-white/40">·</span>
              <span>100% Natural &amp; Zero Maida</span>
              <span className="text-white/40">·</span>
              <Link
                href="/#tiffin-builder"
                className="font-bold text-[#FEF4DF] hover:underline underline-offset-2"
              >
                Build a Tiffin Box →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Upgraded Command Search Modal (Products + Instant Add + Quick Pages) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0A2652]/55 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Search Nutri Elan products and pages"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#0C458F]/15 p-5 sm:p-6 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#0C458F]/10">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-4 h-4 text-[#0C458F]" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search ragi bhel, millet bar, dates, maida, refund policy..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-[#0F223D] placeholder:text-[#6D7D92] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 rounded-full text-[#4A5B72] hover:bg-[#EEF6FC] hover:text-[#0C458F] transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto space-y-4">
                {trimmed === '' ? (
                  <>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A5B72] block mb-3">
                        All 4 Signature Packs · Tap + to Add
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
                              className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-[#F5F9FD] hover:bg-[#E3F1FC] border border-[#0C458F]/10 text-left transition-colors group cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="relative w-12 h-12 rounded-xl bg-white flex-shrink-0 p-1 shadow-xs">
                                  <Image
                                    src={p.primaryImage}
                                    alt={p.name}
                                    fill
                                    sizes="48px"
                                    className="object-contain p-0.5"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <span className="font-sans text-sm font-bold text-[#0F223D] block truncate group-hover:text-[#0C458F]">
                                    {p.name}
                                  </span>
                                  <span className="text-[11px] font-mono text-[#4A5B72]">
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
                                    : 'bg-[#0C458F] text-white hover:bg-[#083269]'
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
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A5B72] block mb-2.5">
                        Quick Shortcuts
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
                            className="px-3.5 py-1.5 rounded-full bg-white border border-[#0C458F]/15 hover:border-[#0C458F] hover:text-[#0C458F] text-xs font-semibold text-[#0F223D] transition-colors"
                          >
                            {pg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : searchResults.length > 0 || matchedPages.length > 0 ? (
                  <div className="space-y-4">
                    {searchResults.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A5B72] block">
                          Products ({searchResults.length})
                        </span>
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
                              className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#EEF6FC] transition-colors border border-transparent hover:border-[#0C458F]/15 text-left cursor-pointer"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className="relative w-12 h-12 bg-[#F5F9FD] rounded-xl overflow-hidden flex-shrink-0 p-1">
                                  <Image
                                    src={prod.primaryImage}
                                    alt={prod.name}
                                    fill
                                    sizes="48px"
                                    className="object-contain p-1"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h4 className="font-sans text-sm font-bold text-[#0F223D] truncate">
                                    {prod.name}
                                  </h4>
                                  <span className="text-[11px] text-[#4A5B72] font-mono">
                                    ₹{prod.mrp} · {prod.netQty} · {prod.category}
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
                                      : 'bg-[#0C458F] text-white hover:bg-[#083269]'
                                  }`}
                                >
                                  {isAdded ? 'Added ✓' : '+ Add'}
                                </button>
                                <ArrowRight className="w-4 h-4 text-[#0C458F]" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {matchedPages.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A5B72] block">
                          Pages &amp; Policies
                        </span>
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
                            <span className="text-xs font-bold text-[#0F223D]">{pg.label}</span>
                            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E3F1FC] text-[#0C458F] font-bold">
                              {pg.tag}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-8 text-center text-xs text-[#4A5B72]">
                    No products or pages found matching &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Rounded Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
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
              className="w-full max-w-xs h-full bg-white rounded-3xl border border-[#0C458F]/15 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#0C458F]/10">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Nutri Elan Home"
                  >
                    <Logo variant="auto" size="sm" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-[#EEF6FC] text-[#0C458F] flex items-center justify-center hover:bg-[#0C458F] hover:text-white transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="py-5 space-y-1.5">
                  {navLinks.map((link) => {
                    const isActive = router.pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#0C458F] text-white'
                            : 'text-[#0F223D] hover:bg-[#EEF6FC]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          {link.isFilm && (
                            <Play className="w-3.5 h-3.5 fill-[#2E9E52] text-[#2E9E52]" />
                          )}
                          <span>{link.label}</span>
                        </span>
                        <ArrowRight className="w-4 h-4 opacity-50" />
                      </Link>
                    );
                  })}

                  <div className="pt-3 mt-3 border-t border-[#0C458F]/10">
                    <span className="px-4 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#4A5B72] block mb-2">
                      Policies &amp; Help
                    </span>
                    {POLICY_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                          router.pathname === item.href
                            ? 'bg-[#E3F1FC] text-[#0C458F]'
                            : 'text-[#4A5B72] hover:bg-[#F2F8FD] hover:text-[#0C458F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="pt-5 border-t border-[#0C458F]/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0C458F] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-md hover:bg-[#083269] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Open Bag ({totalItems})</span>
                </button>
                <p className="text-[11px] text-center text-[#4A5B72]">
                  Free shipping across India on orders above ₹499
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
