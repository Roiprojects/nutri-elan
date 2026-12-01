import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#F7EEDF] text-brand-body relative overflow-hidden">
      {/* Fine top divider */}
      <div className="w-full h-px bg-[rgba(53,16,29,0.18)]" />

      {/* Soft ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #DDD0B5 0%, transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Logo + divider */}
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Nutri Elan Home">
              <Logo variant="dark" size="sm" />
            </Link>
            <span className="hidden sm:inline-block w-px h-6 bg-[rgba(53,16,29,0.2)]" />
          </div>

          {/* Nav links */}
          <nav aria-label="Footer Navigation" className="flex items-center gap-8 text-sm font-serif font-medium text-brand-plum">
            <Link href="/shop" className="hover:text-brand-burgundy transition-colors duration-200 relative group">
              Shop
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-brand-burgundy scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link href="/story" className="hover:text-brand-burgundy transition-colors duration-200 relative group">
              Our story
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-brand-burgundy scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link href="/contact" className="hover:text-brand-burgundy transition-colors duration-200 relative group">
              Contact
              <span className="absolute -bottom-0.5 left-0 w-full h-px bg-brand-burgundy scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
          </nav>

          {/* Policy links */}
          <div className="flex items-center gap-4 text-xs font-sans text-brand-body/60">
            <Link href="/shipping" className="hover:text-brand-burgundy transition-colors duration-200">Shipping</Link>
            <span aria-hidden>·</span>
            <Link href="/privacy" className="hover:text-brand-burgundy transition-colors duration-200">Privacy</Link>
            <span aria-hidden>·</span>
            <Link href="/terms" className="hover:text-brand-burgundy transition-colors duration-200">Terms</Link>
          </div>
        </div>

        {/* Bottom rule + copyright */}
        <div className="mt-8 pt-6 border-t border-[rgba(53,16,29,0.12)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-brand-body/50">
          <span>© {year} Nutri Elan Foods Pvt. Ltd. Bengaluru, Karnataka.</span>
          <span>FSSAI Lic No: 11224999000111 &amp; 11225334001585</span>
        </div>
      </motion.div>
    </footer>
  );
};
