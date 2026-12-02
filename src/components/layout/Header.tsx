import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from './Logo';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { Search, ShoppingBag, Menu, X, ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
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
    { label: 'Our Story', href: '/story' },
    { label: 'Brand Film', href: '/#brand-film', isFilm: true },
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

      <div className="fixed top-0 left-0 right-0 z-40">
        {/* Quiet Announcement Strip — collapses on scroll */}
        <div
          className={`bg-forest-900 text-oat-100 overflow-hidden transition-all duration-300 ${
            isScrolled ? 'max-h-0 opacity-0' : 'max-h-9 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-center gap-3 text-[11px] font-medium tracking-wide text-oat-200/95">
            <span>Free Shipping on Orders Above ₹499</span>
            <span className="text-harvest-400" aria-hidden="true">·</span>
            <span className="hidden sm:inline">Zero Maida &amp; Preservatives</span>
            <span className="hidden sm:inline text-harvest-400" aria-hidden="true">·</span>
            <span className="hidden md:inline">FSSAI Certified · Bengaluru</span>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <header
          className={`w-full transition-all duration-300 border-b ${
            isScrolled
              ? 'bg-oat-100/92 backdrop-blur-md border-forest-900/12 shadow-[0_4px_24px_rgba(20,51,38,0.06)] h-16'
              : 'bg-oat-100/95 backdrop-blur-sm border-forest-900/8 h-[72px]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex items-center justify-between h-full gap-4">
              {/* Brand Logo */}
              <Link
                href="/"
                className="inline-flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 rounded-lg"
                aria-label="Nutri Elan Home"
              >
                <Logo variant="dark" size="md" />
              </Link>

              {/* Desktop Navigation */}
              <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => {
                  const isActive = router.pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative text-[13px] font-semibold tracking-wide transition-colors py-1.5 inline-flex items-center gap-1.5 group ${
                        isActive
                          ? 'text-forest-900'
                          : 'text-[#231F1D]/75 hover:text-forest-900'
                      }`}
                    >
                      {link.isFilm && (
                        <Play className="w-3 h-3 fill-terracotta-500 text-terracotta-500" />
                      )}
                      <span>{link.label}</span>
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-terracotta-500 transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Right Controls */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search products"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold text-[#231F1D]/80 hover:text-forest-900 hover:bg-oat-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                >
                  <Search className="w-4 h-4 stroke-[2]" />
                  <span className="hidden xl:inline">Search</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  aria-label={`Open shopping bag, ${totalItems} items`}
                  className="inline-flex items-center gap-2 pl-3.5 pr-3 py-2 rounded-full bg-forest-900 text-oat-100 text-xs font-semibold hover:bg-terracotta-500 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500"
                >
                  <ShoppingBag className="w-3.5 h-3.5 stroke-[2.2]" />
                  <span>Bag</span>
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-oat-100 text-forest-900 font-mono text-[11px] font-bold">
                    {totalItems}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open menu"
                  className="lg:hidden p-2 rounded-full text-forest-900 hover:bg-oat-200 transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>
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
            className="w-full max-w-xl bg-oat-50 rounded-3xl shadow-2xl border border-forest-900/12 p-6 space-y-5"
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-forest-950/50 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="w-4/5 max-w-sm h-full bg-oat-50 border-l border-forest-900/10 p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-forest-900/10">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Nutri Elan Home">
                  <Logo variant="dark" size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full text-forest-900 hover:bg-oat-200 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="py-8 space-y-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-2xl font-serif font-medium text-forest-900 hover:text-terracotta-500 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-2xl font-serif font-medium text-forest-900 hover:text-terracotta-500 transition-colors"
                >
                  <span>Contact</span>
                  <ArrowRight className="w-4 h-4 opacity-40" />
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-forest-900/10 space-y-3">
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
                Free shipping across India on orders above ₹499
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
