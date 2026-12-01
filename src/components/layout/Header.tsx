import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from './Logo';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { Search, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface HeaderProps {
  theme?: 'dark' | 'light' | 'auto';
  isPinnedStage?: boolean;
}

export const Header: React.FC<HeaderProps> = () => {
  const router = useRouter();
  const { totalItems, setIsCartOpen, addToCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Our Story', href: '/story' },
    { label: 'Ingredients', href: '/ingredients' },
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
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-plum text-brand-ivory text-xs font-semibold tracking-wider uppercase rounded-md shadow-lg outline-none"
      >
        Skip to main content
      </a>

      {/* Main Header matching approved reference */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-[#F7EEDF] border-b border-[rgba(53,16,29,0.22)] transition-all duration-300 ${
          isScrolled ? 'h-16 shadow-sm' : 'h-20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Left: Original Blue Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="inline-block" aria-label="Nutri Elan Home">
                <Logo variant="dark" size="md" />
              </Link>
            </div>

            {/* Center: Centered Primary Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center space-x-10"
            >
              {navLinks.map((link) => {
                const isActive = router.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-sm font-medium tracking-wide text-brand-body transition-colors hover:text-brand-burgundy py-1 group ${
                      isActive ? 'font-semibold text-brand-plum' : ''
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[1px] bg-brand-plum transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search | Divider | Bag (0) */}
            <div className="flex items-center space-x-4 sm:space-x-5">
              {/* Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="p-1.5 text-brand-body hover:text-brand-burgundy transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-plum"
              >
                <Search className="w-4 h-4 stroke-[2]" />
              </button>

              {/* Fine vertical divider matching screenshot */}
              <span className="hidden sm:inline-block w-[1px] h-4 bg-[rgba(53,16,29,0.25)]" />

              {/* Shopping Bag Button: "Bag (0)" */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping bag, ${totalItems} items`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-body hover:text-brand-burgundy transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-plum"
              >
                <ShoppingBag className="w-4 h-4 stroke-[2]" />
                <span className="text-sm">Bag ({totalItems})</span>
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open mobile menu"
                className="md:hidden p-1.5 text-brand-body hover:text-brand-plum transition-colors"
              >
                <Menu className="w-5 h-5 stroke-[2]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Accessible Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-brand-plum/40 backdrop-blur-sm animate-fade-in"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#F7EEDF] rounded-2xl shadow-2xl border border-[rgba(53,16,29,0.25)] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(53,16,29,0.2)]">
              <div className="flex items-center gap-2 flex-1">
                <Search className="w-4 h-4 text-brand-plum stroke-[2]" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search millets, bars, ragi bhel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-brand-body placeholder:text-brand-body/50 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-full text-brand-body hover:text-brand-burgundy transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results or Suggested */}
            <div className="max-h-80 overflow-y-auto space-y-3 pt-1">
              {searchQuery.trim() === '' ? (
                <div className="py-4 text-center">
                  <span className="text-xs uppercase tracking-widest text-brand-body/60 block mb-2">
                    Popular Searches
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {PRODUCTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          router.push(`/products/${p.slug}`);
                          setSearchOpen(false);
                        }}
                        className="px-3 py-1 rounded-full bg-brand-ivoryCard text-xs font-serif text-brand-body hover:bg-brand-burgundy hover:text-white transition-colors border border-[rgba(53,16,29,0.15)]"
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                searchResults.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      router.push(`/products/${prod.slug}`);
                      setSearchOpen(false);
                    }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-ivoryCard/80 cursor-pointer transition-colors border border-transparent hover:border-[rgba(53,16,29,0.15)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 bg-white rounded-lg overflow-hidden flex items-center justify-center p-1">
                        <Image
                          src={prod.primaryImage}
                          alt={prod.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-bold text-brand-body">
                          {prod.name}
                        </h4>
                        <span className="text-[11px] text-brand-body/70 font-mono">
                          ₹{prod.mrp} • {prod.netQty}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-body/50" />
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-xs text-brand-body/70">
                  No products found matching &quot;{searchQuery}&quot;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-brand-plum/40 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-4/5 max-w-sm h-full bg-[#F7EEDF] border-l border-[rgba(53,16,29,0.22)] p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[rgba(53,16,29,0.2)]">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Nutri Elan Home">
                  <Logo variant="dark" size="md" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full text-brand-body hover:text-brand-burgundy transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="py-8 space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xl font-serif text-brand-body hover:text-brand-burgundy transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-xl font-serif text-brand-body hover:text-brand-burgundy transition-colors"
                >
                  Contact
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-[rgba(53,16,29,0.2)]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-brand-plum text-brand-ivory font-serif text-sm tracking-wider uppercase rounded-md shadow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Open Bag ({totalItems})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
