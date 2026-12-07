import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface ShowcaseSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'lineup',
    title: 'Complete Bengaluru Lineup',
    subtitle: 'Millet Bars · Sprouted Ragi Mix · Crunchy Bhel',
    badge: '0% Maida · FSSAI',
    image: '/products/studio/nutri-elan-lineup.webp',
  },
  {
    id: 'choco',
    title: 'Choco Millet Nutri Bar',
    subtitle: 'Velvety Cocoa · Dates · Roasted Almonds',
    badge: 'Kids #1 Favorite',
    image: '/products/studio/choco-millet-hero.webp',
  },
  {
    id: 'ragi-mix',
    title: 'Sprouted Nutri Ragi Mix',
    subtitle: '5-Min Nourishing Health Drink & Porridge',
    badge: '100% Natural',
    image: '/products/studio/nutri-ragi-mix-hero.webp',
  },
  {
    id: 'ragi-bhel',
    title: 'Crunchy Ragi Bhel',
    subtitle: 'Roasted Peanuts · Tangy Khatta Meetha',
    badge: 'Zero Palm Oil',
    image: '/products/studio/ragi-bhel-hero.webp',
  },
];

interface InteractiveBrandStageProps {
  statusLabel?: string;
}

/**
 * Interactive 3D tilt & cursor-spotlight product stage for Login pages.
 * Automatically cycles across signature Nutri Elan studio photographs
 * and responds to hover/cursor movement with tactile spring perspective.
 */
export const InteractiveBrandStage: React.FC<InteractiveBrandStageProps> = ({
  statusLabel = 'Live Storefront Sync Active',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActiveIdx((i) => (i + 1) % SLIDES.length);
    }, 3800);
    return () => clearInterval(t);
  }, [paused]);

  const current = SLIDES[activeIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
    setPaused(false);
  };

  return (
    <div className="space-y-3">
      <div
        style={{ perspective: 1000 }}
        onMouseEnter={() => setPaused(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        className="relative"
      >
        <motion.div
          animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/25 shadow-[0_22px_50px_-14px_rgba(4,16,38,0.6)] bg-[#0A254D] cursor-pointer"
          onClick={() => setActiveIdx((i) => (i + 1) % SLIDES.length)}
          title="Click to cycle signature packs"
        >
          {/* Seamless Preloaded Stacked Cross-Fade (Zero Blank Flash Between Slides) */}
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.04,
                }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="absolute inset-0 pointer-events-none"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                  priority={idx === 0}
                />
              </motion.div>
            );
          })}

          {/* Interactive Cursor Spotlight Sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.28), transparent 68%)`,
            }}
          />

          {/* Bottom Gradient Scrim + Live Caption */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#071833]/85 via-[#071833]/15 to-transparent pointer-events-none" />

          {/* Floating Glass Top Pill */}
          <motion.div
            key={`badge-${current.id}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-3 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-[#FEF4DF]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
            <span>{statusLabel}</span>
          </motion.div>

          <motion.div
            key={`pill-${current.id}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-3 right-3.5 px-2.5 py-1 rounded-full bg-white/90 text-[#0E2A47] text-[10px] font-mono font-extrabold shadow-sm"
          >
            {current.badge}
          </motion.div>

          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={`cap-${current.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="min-w-0"
              >
                <p className="text-xs sm:text-sm font-extrabold leading-tight truncate">
                  {current.title}
                </p>
                <p className="text-[10px] sm:text-[11px] text-[#D6EBFE] truncate">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Interactive Pack Switcher Progress Pills */}
      <div className="flex items-center gap-1.5">
        {SLIDES.map((s, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Preview ${s.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active ? 'flex-[2.2] bg-[#FEF4DF]' : 'flex-1 bg-white/25 hover:bg-white/45'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
