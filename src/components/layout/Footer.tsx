import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-forest-900 text-oat-100 relative overflow-hidden">
      {/* Subtle top warm hairline */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-harvest-400/40 to-transparent" />

      {/* Soft ambient botanical glow */}
      <div
        className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C2592B 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-oat-100/15">
          {/* Column 1: Brand Statement */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="Nutri Elan Home" className="inline-block">
              <Logo variant="light" size="md" />
            </Link>
            <p className="text-sm text-oat-200/75 leading-relaxed max-w-sm">
              Parent-first millet &amp; ragi nutrition crafted in Bengaluru. Combining traditional
              Indian grain wisdom with modern food science for everyday growing milestones.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-oat-100/10 border border-oat-100/15 text-[11px] font-mono text-oat-200/90">
              <ShieldCheck className="w-3.5 h-3.5 text-harvest-300" />
              <span>FSSAI Certified · Zero Maida</span>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-harvest-300">
              The Pantry
            </h3>
            <ul className="space-y-2.5 text-sm text-oat-200/80">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors inline-flex items-center gap-1 group">
                  <span>Shop All Products</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Discover */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-harvest-300">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-oat-200/80">
              <li>
                <Link href="/story" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-white transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/#brand-film" className="hover:text-white transition-colors">
                  Brand Film
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Reach Us (Verified real details from nutrielan.com & packaging) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-harvest-300">
              Reach Us
            </h3>
            <ul className="space-y-3 text-sm text-oat-200/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-harvest-300 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href="tel:+919972387879" className="block hover:text-white transition-colors">
                    +91 99723 87879
                  </a>
                  <a href="tel:+919606966558" className="block text-xs text-oat-200/60 hover:text-white transition-colors">
                    +91 96069 66558
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-harvest-300 flex-shrink-0" />
                <a
                  href="mailto:nutrielanfoods@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  nutrielanfoods@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-harvest-300 flex-shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-oat-200/70">
                  #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Policies Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-oat-200/60">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {year} Nutri Elan Foods Pvt. Ltd.</span>
            <span className="hidden sm:inline opacity-40">·</span>
            <span className="font-mono text-[11px]">
              FSSAI Lic: 11224999000111 &amp; 11225334001585
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs">
            <Link href="/shipping" className="hover:text-white transition-colors">
              Shipping
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
