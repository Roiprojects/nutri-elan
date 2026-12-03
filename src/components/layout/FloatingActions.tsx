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
    <div className="fixed bottom-20 lg:bottom-5 right-4 sm:right-5 z-30 flex flex-col items-end gap-2 pointer-events-none">
      {/* Compact Back-to-Top Circle */}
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
            className="pointer-events-auto w-10 h-10 rounded-full bg-white/95 backdrop-blur-md text-[#061836] border border-[#0C458F]/15 shadow-[0_10px_28px_rgba(6,24,54,0.18)] hover:bg-[#061836] hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.2]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Discreet Circular WhatsApp Care Button (Never Obstructs Page Controls) */}
      <a
        href="https://wa.me/919972387879?text=Hi%20Nutri%20Elan!%20I%20would%20love%20to%20know%20more%20about%20your%20wholesome%20millet%20and%20ragi%20snacks."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nutri Elan Parent Care on WhatsApp"
        title="WhatsApp Parent Care"
        className="pointer-events-auto group w-11 h-11 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white shadow-[0_12px_30px_rgba(46,158,82,0.38)] transition-all duration-300 hover:scale-105 flex items-center justify-center ring-2 ring-white/90"
      >
        <MessageCircle className="w-5 h-5 stroke-[2.2]" />
      </a>
    </div>
  );
};
