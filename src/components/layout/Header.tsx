import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { Search, ShoppingBag, Menu, X, ArrowRight, Play, Sparkles } from 'lucide-react';

interface HeaderProps {
  theme?: 'dark' | 'light' | 'auto';
  isPinnedStage?: boolean;
}

export const Header: React.FC<HeaderProps> = () => {
  const router = useRouter();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'Story', href: '/story' },
    { label: 'Film', href: '/#brand-film', isFilm: true },
    { label: 'FAQs', href: '/faqs' },
  ];

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.rawIngredientsText.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-forest-900 text-oat-100 text-xs font-semibold rounded-full shadow-lg"
      >
        Skip to main content
      </a>

      {/* Floating Island Navigation Container */}
      <div className="fixed top-3.5 sm:top-5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none flex flex-col items-center">
        <header
          className={`pointer-events-auto relative w-full rounded-full transition-all duration-500 ease-out overflow-hidden ${
            isScrolled
              ? 'max-w-4xl bg-[#FFFDF9]/82 backdrop-blur-xl shadow-[0_18px_48px_rgba(17,43,32,0.14)] ring-1 ring-forest-900/12 py-2 px-3 sm:px-4'
              : 'max-w-5xl bg-[#FFFDF9]/78 backdrop-blur-lg shadow-[0_12px_36px_rgba(17,43,32,0.08)] ring-1 ring-forest-900/10 py-2.5 px-3.5 sm:px-5'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Brand Logo inside soft tactile pill */}
            <Link
              href="/"
              aria-label="Nutri Elan Home"
              className="inline-flex items-center pl-1.5 pr-2 py-0.5 rounded-full hover:bg-forest-900/[0.04] transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
            >
              <Logo variant="dark" size="sm" />
            </Link>

            {/* Center: Magnetic Sliding Pill Track (Desktop) */}
            <nav
              aria-label="Primary Navigation"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden lg:flex items-center gap-0.5 bg-forest-900/[0.045] p-1 rounded-full border border-forest-900/[0.06]"
            >
              {navLinks.map((link) => {
                const isActive = router.pathname === link.href;
                const isHighlighted = hoveredHref === link.href || (!hoveredHref && isActive);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredHref(link.href)}
                    className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'text-forest-900'
                        : 'text-[#231F1D]/75 hover:text-forest-900'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="floatingNavHoverPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_rgba(20,51,38,0.09)] ring-1 ring-forest-900/[0.06]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {link.isFilm && (
                        <Play className="w-3 h-3 fill-terracotta-500 text-terracotta-500" />
                      )}
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500" />
                      )}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search Circle + Forest Capsule Bag + Mobile Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="w-9 h-9 rounded-full bg-forest-900/[0.05] hover:bg-forest-900 hover:text-oat-100 text-forest-900 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
              >
                <Search className="w-4 h-4 stroke-[2]" />
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping bag, ${totalItems} items`}
                className="inline-flex items-center gap-2 pl-3.5 pr-2 py-1.5 rounded-full bg-forest-900 text-oat-100 text-xs font-semibold hover:bg-terracotta-500 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500"
              >
                <ShoppingBag className="w-3.5 h-3.5 stroke-[2.2]" />
                <span className="hidden sm:inline">Bag</span>
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-oat-100 text-forest-900 font-mono text-[11px] font-bold">
                  {totalItems}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-9 h-9 rounded-full bg-forest-900/[0.05] hover:bg-forest-900 hover:text-oat-100 text-forest-900 flex items-center justify-center transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Scroll Progress Hairline along Bottom of Floating Pill */}
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-forest-700 via-terracotta-500 to-harvest-400 transition-[width] duration-100 ease-out"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            aria-hidden="true"
          />
        </header>

        {/* Floating Subtle Shipping Micro-Badge — vanishes gently on scroll */}
        <AnimatePresence>
          {!isScrolled && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto mt-2 hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-900/90 backdrop-blur-md text-oat-100 text-[10px] font-mono tracking-wide shadow-sm"
            >
              <Sparkles className="w-3 h-3 text-harvest-300" />
              <span>Free Shipping Above ₹499</span>
              <span className="text-harvest-300/60">·</span>
              <span>0% Maida &amp; Preservatives</span>
              <span className="text-harvest-300/60">·</span>
              <span>Bengaluru Kitchen</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-forest-950/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Nutri Elan products"
        >
          <div
            className="w-full max-w-xl bg-oat-50/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-forest-900/12 p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-forest-900/10">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-4 h-4 text-forest-700" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search ragi, millet bar, dates, almonds..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#231F1D] placeholder:text-[#635B55]/60 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-full text-[#635B55] hover:bg-oat-200 hover:text-forest-900 transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-2">
              {searchQuery.trim() === '' ? (
                <div className="py-2">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#635B55] block mb-3">
                    Quick Picks
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRODUCTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          router.push(`/products/${p.slug}`);
                          setSearchOpen(false);
                        }}
                        className="flex items-center gap-3 p-2.5 rounded-2xl bg-oat-100 hover:bg-oat-200 border border-forest-900/8 text-left transition-colors group"
                      >
                        <div className="relative w-11 h-11 rounded-xl bg-oat-200/80 flex-shrink-0 p-1">
                          <Image src={p.primaryImage} alt={p.name} fill className="object-contain p-0.5" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-serif text-sm font-semibold text-forest-900 block truncate group-hover:text-terracotta-600">
                            {p.name}
                          </span>
                          <span className="text-[11px] font-mono text-[#635B55]">
                            ₹{p.mrp} · {p.netQty}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                searchResults.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => {
                      router.push(`/products/${prod.slug}`);
                      setSearchOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-oat-200/75 transition-colors border border-transparent hover:border-forest-900/10 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-12 h-12 bg-oat-200 rounded-xl overflow-hidden flex-shrink-0 p-1">
                        <Image src={prod.primaryImage} alt={prod.name} fill className="object-contain p-1" />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-forest-900">
                          {prod.name}
                        </h4>
                        <span className="text-[11px] text-[#635B55] font-mono">
                          ₹{prod.mrp} · {prod.netQty} · {prod.category}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-forest-700" />
                  </button>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-[#635B55]">
                  No products found matching &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Floating Rounded Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end p-3 bg-forest-950/50 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="w-full max-w-xs h-full bg-oat-50/95 backdrop-blur-xl rounded-3xl border border-forest-900/12 p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-forest-900/10">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Nutri Elan Home">
                  <Logo variant="dark" size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-forest-900/8 text-forest-900 flex items-center justify-center hover:bg-forest-900 hover:text-oat-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="py-7 space-y-2">
                {navLinks.map((link) => {
                  const isActive = router.pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xl font-serif font-medium transition-colors ${
                        isActive
                          ? 'bg-forest-900 text-oat-100'
                          : 'text-forest-900 hover:bg-oat-200/80'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {link.isFilm && <Play className="w-4 h-4 fill-terracotta-500 text-terracotta-500" />}
                        <span>{link.label}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-50" />
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-xl font-serif font-medium text-forest-900 hover:bg-oat-200/80 transition-colors"
                >
                  <span>Contact</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              </nav>
            </div>

            <div className="pt-5 border-t border-forest-900/10 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-forest-900 text-oat-100 text-xs font-semibold tracking-wider uppercase rounded-full shadow-md hover:bg-terracotta-500 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Open Bag ({totalItems})</span>
              </button>
              <p className="text-[11px] text-center text-[#635B55]">
                Free shipping on orders above ₹499
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
