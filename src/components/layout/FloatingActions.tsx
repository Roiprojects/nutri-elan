import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Official WhatsApp Floating Care Button — Positioned Cleanly on the Left-Hand Side */}
      <div className="fixed bottom-20 lg:bottom-6 left-4 sm:left-6 z-30 pointer-events-none">
        <a
          href="https://wa.me/919972387879?text=Hi%20Nutri%20Elan!%20I%20would%20love%20to%20know%20more%20about%20your%20wholesome%20millet%20and%20ragi%20snacks."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Nutri Elan Parent Care on WhatsApp"
          title="Chat on WhatsApp"
          className="pointer-events-auto group w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_14px_34px_-6px_rgba(37,211,102,0.58)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center ring-2 ring-white/95"
        >
          {/* Authentic Official WhatsApp Logo SVG */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            className="w-6 h-6 transition-transform duration-300 group-hover:scale-105"
          >
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.348.613 4.64 1.778 6.662L2.56 29.44l6.947-1.822A13.275 13.275 0 0 0 16.004 29.333c7.364 0 13.33-5.97 13.33-13.333 0-7.36-5.966-13.333-13.33-13.333zm0 24.39c-2.094 0-4.142-.562-5.928-1.624l-.425-.252-4.123 1.081 1.1-4.018-.277-.44a11.005 11.005 0 0 1-1.693-5.804c0-6.093 4.956-11.05 11.052-11.05 2.952 0 5.727 1.15 7.813 3.24a10.978 10.978 0 0 1 3.234 7.813c0 6.094-4.957 11.054-11.053 11.054zm6.06-8.278c-.332-.167-1.965-.97-2.27-1.08-.305-.112-.526-.167-.748.166-.222.332-.858 1.08-1.052 1.302-.194.222-.388.25-.72.083-.332-.166-1.402-.517-2.671-1.648-.988-.88-1.655-1.968-1.849-2.3-.194-.333-.02-.513.146-.678.15-.149.332-.388.499-.582.166-.194.221-.333.332-.554.11-.222.055-.416-.028-.582-.083-.167-.748-1.802-1.025-2.467-.27-.648-.544-.56-.748-.57-.193-.01-.415-.012-.637-.012-.222 0-.582.083-.886.416-.305.332-1.163 1.136-1.163 2.771s1.191 3.215 1.357 3.437c.166.222 2.344 3.578 5.678 5.018.793.342 1.412.547 1.895.7.796.253 1.52.217 2.093.132.639-.095 1.965-.803 2.242-1.58.277-.776.277-1.441.194-1.58-.083-.138-.305-.221-.637-.388z" />
          </svg>
        </a>
      </div>

      {/* Compact Back-to-Top Circle — Right-Hand Side */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-30 pointer-events-none">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/95 backdrop-blur-md text-[#1565C0] border border-[#CBE4FC] shadow-[0_10px_28px_rgba(14,42,71,0.16)] hover:bg-[#1565C0] hover:text-white flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.2]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
