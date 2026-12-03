import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#061836] text-[#DCEBFA] relative overflow-hidden">
      {/* Subtle Top Champagne-Gold Architectural Hairline */}
      <div className="w-full h-[1px] hairline-gold opacity-75" aria-hidden="true" />

      {/* Quiet Ambient Deep Cobalt & Warm Champagne Radial Depth */}
      <div
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #1B5EB5 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full pointer-events-none opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D9B46A 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        {/* Top Editorial Signature Strip */}
        <div className="pb-14 mb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <Link href="/" aria-label="Nutri Elan Home" className="inline-block">
              <Logo variant="light" size="md" />
            </Link>
            <p className="editorial-display text-2xl sm:text-3xl lg:text-[2.1rem] text-white leading-[1.2]">
              Wholesome ancient-grain snacks crafted with{' '}
              <span className="italic font-normal text-[#FEF4DF]">zero shortcuts</span> for growing
              little ones.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/5 border border-[#FEF4DF]/20 text-[11px] font-mono text-[#FEF4DF]">
              <ShieldCheck className="w-4 h-4 text-[#A3D1C2]" />
              <span>FSSAI Certified · 0% Maida · Bengaluru</span>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Flagship Navigation & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#D9B46A]">
              Our Philosophy
            </h3>
            <p className="text-sm text-[#B7CFE8] leading-[1.8] max-w-sm">
              Founded by two mothers in Bengaluru, Nutri Elan pairs sprouted ragi, whole millets,
              roasted nuts, and sun-ripened dates into honest everyday snacks families trust.
            </p>
            <p className="font-mono text-[11px] text-[#A3D1C2]/90">
              Use code <strong className="text-[#FEF4DF]">DASARA10</strong> for 10% OFF ₹399+ · Free
              Shipping ₹499+
            </p>
          </div>

          {/* Column 2: The Collection */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#D9B46A]">
              The Collection
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCEBFA]">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-[#FEF4DF] font-semibold transition-colors inline-flex items-center gap-1 group"
                >
                  <span>Shop All 4 Packs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D9B46A] opacity-75 group-hover:opacity-100" />
                </Link>
              </li>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-[#B7CFE8] hover:text-white transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#D9B46A]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7CFE8]">
              <li>
                <Link href="/story" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-white transition-colors">
                  Ingredient Lab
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

          {/* Column 4: Bengaluru Desk (Verified Contact Info) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#D9B46A]">
              Bengaluru Desk
            </h3>
            <ul className="space-y-3.5 text-sm text-[#DCEBFA]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D9B46A] flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a
                    href="tel:+919972387879"
                    className="block font-semibold text-white hover:text-[#FEF4DF] transition-colors"
                  >
                    +91 99723 87879
                  </a>
                  <a
                    href="tel:+919606966558"
                    className="block text-xs text-[#B7CFE8] hover:text-white transition-colors"
                  >
                    +91 96069 66558
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9B46A] flex-shrink-0" />
                <a
                  href="mailto:nutrielanfoods@gmail.com"
                  className="text-[#B7CFE8] hover:text-white transition-colors break-all"
                >
                  nutrielanfoods@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9B46A] flex-shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-[#B7CFE8]">
                  #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright, FSSAI Licenses & Policy Links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9BB6D3]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {year} Nutri Elan Foods Pvt. Ltd. All Rights Reserved.</span>
            <span className="hidden sm:inline opacity-35">·</span>
            <span className="font-mono text-[11px] text-[#FEF4DF]/80">
              FSSAI Lic: 11224999000111 &amp; 11225334001585
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium">
            <Link href="/shipping" className="hover:text-white transition-colors">
              Shipping &amp; Returns
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
