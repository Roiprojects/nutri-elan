import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useStorefront } from '../../context/StorefrontContext';

export const Footer: React.FC = () => {
  const { products, settings } = useStorefront();
  const year = new Date().getFullYear();
  const cleanPhoneHref = settings.supportPhone.replace(/[^\d+]/g, '');

  return (
    <footer className="w-full bg-[#F6FAFE] text-[#0E2A47] border-t border-[#D6EAFB] relative overflow-hidden">
      {/* Bespoke Sunlit Sky-Blue & Ancient-Millet Botanical Background Photograph */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src="/products/studio/footer-botanical-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        {/* Soft Center Text-Safety Atmospheric Veil (Preserves Crisp Botanical Edges & Guarantees Legibility) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 85% at 50% 48%, rgba(255,255,255,0.72) 0%, rgba(244,250,255,0.38) 65%, rgba(244,250,255,0.08) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-16"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle Sky-Blue Top Accent Hairline */}
      <div
        className="relative z-10 w-full h-[2px] bg-gradient-to-r from-[#DCEEFB] via-[#3B95EC] to-[#DCEEFB]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        {/* Top Editorial Signature Strip */}
        <div className="pb-12 mb-12 border-b border-[#1565C0]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <Link href="/" aria-label="Nutri Elan Home" className="inline-block">
              <Logo variant="auto" size="md" />
            </Link>
            <p className="editorial-display text-2xl sm:text-3xl text-[#0E2A47] leading-[1.2]">
              Wholesome snacks &amp; health drink mixes crafted with{' '}
              <span className="italic font-normal text-[#1565C0]">zero shortcuts</span> for growing
              families.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#B9DCFA] text-[11px] font-mono font-semibold text-[#1565C0] shadow-xs self-start lg:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
            <span>FSSAI Certified · 0% Maida · Bengaluru</span>
          </div>
        </div>

        {/* Clean 4-Column Navigation & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#1565C0]/15">
          {/* Column 1: Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              Our Philosophy
            </h3>
            <p className="text-sm text-[#244261] leading-[1.8] max-w-sm font-medium">
              Founded by two mothers in Bengaluru, Nutri Elan Foods crafts sprouted ragi, whole
              millets, roasted nuts, and natural sweeteners into ready-to-eat snacks and
              powder-based health drink mixes families trust every day.
            </p>
            <p className="inline-block px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-[#CBE4FC] font-mono text-[11px] text-[#1565C0]">
              Code{' '}
              <strong className="font-extrabold">
                {settings.announcementPromoCode || 'DASARA10'}
              </strong>{' '}
              · 10% OFF ₹399+ · Shiprocket PIN Delivery
            </p>
          </div>

          {/* Column 2: The Collection */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              The Collection
            </h3>
            <ul className="space-y-2.5 text-sm text-[#173654] font-medium">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-[#1565C0] font-bold transition-colors inline-flex items-center gap-1 group"
                >
                  <span>Shop All {products.length} Packs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1565C0] opacity-75 group-hover:opacity-100" />
                </Link>
              </li>
              {products.map((p) => (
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
            <ul className="space-y-2.5 text-sm text-[#173654] font-medium">
              <li>
                <Link href="/story" className="hover:text-[#1565C0] transition-colors">
                  About Us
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

          {/* Column 4: Bengaluru Desk (Crisp Frosted Glass Card Over Botanical Art) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#1565C0]">
              Bengaluru Desk
            </h3>
            <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-[#CBE4FC] p-4 shadow-xs">
              <ul className="space-y-3 text-sm text-[#173654]">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#1565C0] flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <a
                      href={`tel:${cleanPhoneHref}`}
                      className="block font-bold text-[#0E2A47] hover:text-[#1565C0] transition-colors"
                    >
                      {settings.supportPhone}
                    </a>
                    <span className="block text-[11px] text-[#355475]">
                      {settings.businessHours || 'Call or WhatsApp · Mon – Sat'}
                    </span>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1565C0] flex-shrink-0" />
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="text-xs font-semibold hover:text-[#1565C0] transition-colors break-all"
                  >
                    {settings.supportEmail}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1565C0] flex-shrink-0 mt-0.5" />
                  <span className="text-xs leading-relaxed text-[#355475]">
                    {settings.streetAddress}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, FSSAI Licenses, Policy Links & Developer Credit */}
        <div className="pt-7 space-y-4 text-xs text-[#244261] font-medium">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <span>© {year} {settings.companyName}. All Rights Reserved.</span>
              <span className="hidden sm:inline opacity-40">·</span>
              <span className="font-mono text-[11px] font-bold text-[#1565C0]">
                FSSAI Lic: {settings.fssaiMarketing} &amp; {settings.fssaiManufacturing}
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

          <div className="pt-3 border-t border-[#1565C0]/10 flex items-center justify-center">
            <a
              href="https://wa.me/919945379333?text=Hi%20ROI%20Infotech!%20I%20visited%20the%20Nutri%20Elan%20website%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#CBE4FC] text-[11px] font-semibold text-[#2B4C6F] hover:text-[#1565C0] shadow-2xs transition-all group"
            >
              <span>Developed By</span>
              <strong className="font-extrabold text-[#1565C0] group-hover:underline underline-offset-2">
                ROI Infotech
              </strong>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#1565C0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
