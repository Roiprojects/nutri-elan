import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-b from-[#E3F2FD] via-[#D8ECFD] to-[#CFE7FC] text-[#0E2A47] border-t border-[#9CCBF7]/70 relative overflow-hidden">
      {/* Soft Cloud-White & Sky-Blue Ambient Glow */}
      <div
        className="absolute -top-28 right-0 w-[480px] h-[480px] rounded-full pointer-events-none opacity-65 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #B6DCFC 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        {/* Top Editorial Signature Strip */}
        <div className="pb-12 mb-12 border-b border-[#1565C0]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <Link href="/" aria-label="Nutri Elan Home" className="inline-block">
              <Logo variant="auto" size="md" />
            </Link>
            <p className="editorial-display text-2xl sm:text-3xl text-[#0E2A47] leading-[1.2]">
              Wholesome ancient-grain snacks crafted with{' '}
              <span className="italic font-normal text-[#1565C0]">zero shortcuts</span> for growing
              little ones.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/85 backdrop-blur-md border border-[#9CCBF7] text-[11px] font-mono font-semibold text-[#1565C0] shadow-xs self-start lg:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
            <span>FSSAI Certified · 0% Maida · Bengaluru</span>
          </div>
        </div>

        {/* Clean 4-Column Light-Blue Flagship Navigation & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#1565C0]/15">
          {/* Column 1: Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              Our Philosophy
            </h3>
            <p className="text-sm text-[#2B4C6F] leading-[1.8] max-w-sm">
              Founded by two mothers in Bengaluru, Nutri Elan pairs sprouted ragi, whole millets,
              roasted nuts, and sun-ripened dates into honest everyday snacks families trust.
            </p>
            <p className="font-mono text-[11px] text-[#1565C0]">
              Use code <strong className="font-extrabold">DASARA10</strong> for 10% OFF ₹399+ · Free
              Shipping ₹499+
            </p>
          </div>

          {/* Column 2: The Collection */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              The Collection
            </h3>
            <ul className="space-y-2.5 text-sm text-[#1E3F63]">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-[#1565C0] font-bold transition-colors inline-flex items-center gap-1 group"
                >
                  <span>Shop All 4 Packs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1565C0] opacity-75 group-hover:opacity-100" />
                </Link>
              </li>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="hover:text-[#1565C0] transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#1E3F63]">
              <li>
                <Link href="/story" className="hover:text-[#1565C0] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="hover:text-[#1565C0] transition-colors">
                  Ingredient Lab
                </Link>
              </li>
              <li>
                <Link href="/#brand-film" className="hover:text-[#1565C0] transition-colors">
                  Brand Film
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#1565C0] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1565C0] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Bengaluru Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              Bengaluru Desk
            </h3>
            <ul className="space-y-3.5 text-sm text-[#1E3F63]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#1565C0] flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a
                    href="tel:+919972387879"
                    className="block font-bold text-[#0E2A47] hover:text-[#1565C0] transition-colors"
                  >
                    +91 99723 87879
                  </a>
                  <a
                    href="tel:+919606966558"
                    className="block text-xs text-[#2B4C6F] hover:text-[#1565C0] transition-colors"
                  >
                    +91 96069 66558
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#1565C0] flex-shrink-0" />
                <a
                  href="mailto:nutrielanfoods@gmail.com"
                  className="hover:text-[#1565C0] transition-colors break-all"
                >
                  nutrielanfoods@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1565C0] flex-shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-[#2B4C6F]">
                  #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright, FSSAI Licenses & Policy Links */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#2B4C6F]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {year} Nutri Elan Foods Pvt. Ltd. All Rights Reserved.</span>
            <span className="hidden sm:inline opacity-40">·</span>
            <span className="font-mono text-[11px] font-semibold text-[#1565C0]">
              FSSAI Lic: 11224999000111 &amp; 11225334001585
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <Link href="/shipping" className="hover:text-[#1565C0] transition-colors">
              Shipping &amp; Returns
            </Link>
            <Link href="/privacy" className="hover:text-[#1565C0] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1565C0] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
