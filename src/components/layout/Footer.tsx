import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#F2F8FD] text-[#0F223D] border-t border-[#0C458F]/15 relative overflow-hidden">
      {/* Subtle sunlit sky glow */}
      <div
        className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full pointer-events-none opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DEEEFB 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        {/* Main 4-Column Grid matching nutrielan.com's clean light sky-ice footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#0C458F]/15">
          {/* Column 1: Brand Statement */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="Nutri Elan Home" className="inline-block">
              <Logo variant="auto" size="md" />
            </Link>
            <p className="text-sm text-[#4A5B72] leading-relaxed max-w-sm">
              Nutri Elan brings wholesome millet &amp; ragi snacks crafted with quality ingredients
              for kids and families. We believe healthy snacking can be tasty, nutritious, and
              enjoyable every day.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#0C458F]/15 text-[11px] font-mono font-semibold text-[#0C458F] shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
              <span>FSSAI Certified · 0% Maida</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C458F]">
              Our Products
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2D415B]">
              <li>
                <Link href="/shop" className="hover:text-[#0C458F] font-semibold transition-colors inline-flex items-center gap-1 group">
                  <span>Shop All Products</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </Link>
              </li>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products/${p.slug}`} className="hover:text-[#0C458F] transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies & Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C458F]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2D415B]">
              <li>
                <Link href="/story" className="hover:text-[#0C458F] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-[#0C458F] transition-colors">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/#brand-film" className="hover:text-[#0C458F] transition-colors">
                  Brand Film
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#0C458F] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0C458F] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Reach Us (Verified contact details from nutrielan.com & packaging) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0C458F]">
              Reach Us
            </h3>
            <ul className="space-y-3 text-sm text-[#2D415B]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#0C458F] flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href="tel:+919972387879" className="block font-semibold hover:text-[#0C458F] transition-colors">
                    +91 99723 87879
                  </a>
                  <a href="tel:+919606966558" className="block text-xs text-[#4A5B72] hover:text-[#0C458F] transition-colors">
                    +91 96069 66558
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0C458F] flex-shrink-0" />
                <a
                  href="mailto:nutrielanfoods@gmail.com"
                  className="hover:text-[#0C458F] transition-colors break-all"
                >
                  nutrielanfoods@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0C458F] flex-shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-[#4A5B72]">
                  #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#4A5B72]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {year} Nutri Elan Foods Pvt. Ltd. All Rights Reserved.</span>
            <span className="hidden sm:inline opacity-40">·</span>
            <span className="font-mono text-[11px] text-[#0C458F]">
              FSSAI Lic: 11224999000111 &amp; 11225334001585
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium">
            <Link href="/shipping" className="hover:text-[#0C458F] transition-colors">
              Shipping &amp; Returns
            </Link>
            <Link href="/privacy" className="hover:text-[#0C458F] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#0C458F] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
