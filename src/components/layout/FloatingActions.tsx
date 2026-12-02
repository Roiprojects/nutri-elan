import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';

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
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-30 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Smooth Back-to-Top Glass Pill */}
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
            className="pointer-events-auto w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#0C458F] border border-[#0C458F]/20 shadow-[0_12px_30px_rgba(12,69,143,0.18)] hover:bg-[#0C458F] hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.4]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Luxury Floating WhatsApp Parent Care Pill (echoing nutrielan.com's WhatsApp button, elevated 20x) */}
      <a
        href="https://wa.me/919972387879?text=Hi%20Nutri%20Elan!%20I%20would%20love%20to%20know%20more%20about%20your%20wholesome%20millet%20and%20ragi%20snacks."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nutri Elan on WhatsApp"
        className="pointer-events-auto group inline-flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white shadow-[0_14px_34px_rgba(46,158,82,0.38)] hover:shadow-[0_18px_40px_rgba(34,125,64,0.45)] transition-all duration-300 hover:-translate-y-0.5 ring-2 ring-white"
      >
        <span className="relative flex items-center justify-center">
          <MessageCircle className="w-5 h-5 stroke-[2.2]" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FEF4DF]" />
        </span>
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          Parent Care
        </span>
      </a>
    </div>
  );
};
