import React, { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { useFrameSequence } from './useFrameSequence';
import { FrameCanvas } from './FrameCanvas';
import { SequenceOverlays } from './SequenceOverlays';

interface CinematicSequenceProps {
  onThemeChange?: (theme: 'dark' | 'light') => void;
  onPinnedChange?: (isPinned: boolean) => void;
}

export const CinematicSequence: React.FC<CinematicSequenceProps> = ({
  onThemeChange,
  onPinnedChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [saveDataEnabled, setSaveDataEnabled] = useState(false);

  const lastProgressRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  const { variant, variantType, requestFrame, getFrameUrl, frameVersion } = useFrameSequence();

  // Check accessibility preferences
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(motionQuery.matches);
      const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      motionQuery.addEventListener('change', handleChange);
      const connection = (navigator as unknown as { connection?: { saveData?: boolean } })
        .connection;
      if (connection?.saveData) setSaveDataEnabled(true);
      return () => motionQuery.removeEventListener('change', handleChange);
    }
  }, []);

  // Scroll progress from container bounds
  const updateScrollProgress = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const windowH = window.innerHeight;
    const totalTravel = rect.height - windowH;
    if (totalTravel <= 0) return;

    const scrolledDistance = -rect.top;
    const rawProgress = scrolledDistance / totalTravel;
    const clampedProgress = Math.max(0, Math.min(1, rawProgress));

    const isPinned = rect.top <= 0 && rect.bottom >= windowH;
    onPinnedChange?.(isPinned);

    const direction = clampedProgress >= lastProgressRef.current ? 1 : -1;
    lastProgressRef.current = clampedProgress;

    const frameIndex = Math.round(clampedProgress * (variant.frameCount - 1)) + 1;
    requestFrame(frameIndex, direction);
    setProgress(clampedProgress);

    const isLight = clampedProgress > 0.68;
    onThemeChange?.(isLight ? 'light' : 'dark');
  }, [variant.frameCount, requestFrame, onThemeChange, onPinnedChange]);

  // Native scroll listener with rAF coalescing
  useEffect(() => {
    const handleScroll = () => {
      if (animFrameRef.current) return;
      animFrameRef.current = requestAnimationFrame(() => {
        updateScrollProgress();
        animFrameRef.current = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollProgress();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [updateScrollProgress]);

  const handleSkipToCollection = useCallback(() => {
    const target = document.getElementById('collection');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Compute the current frame URL — use getFrameUrl which is fast/synchronous
  const currentFrameIndex = Math.round(progress * (variant.frameCount - 1)) + 1;
  const currentFrameUrl = getFrameUrl(currentFrameIndex);

  const initialPoster =
    variantType === 'mobile'
      ? '/nutrielan/frames/mobile/frame_0001.webp'
      : '/nutrielan/frames/desktop/frame_0001.webp';

  // Smooth background color: deep plum → warm ivory
  const getBgColor = () => {
    if (progress < 0.46) return 'rgb(34,14,22)';
    if (progress > 0.68) return 'rgb(247,238,223)';
    const t = (progress - 0.46) / (0.68 - 0.46);
    const ease = t * t * (3 - 2 * t);
    const r = Math.round(34 + (247 - 34) * ease);
    const g = Math.round(14 + (238 - 14) * ease);
    const b = Math.round(22 + (223 - 22) * ease);
    return `rgb(${r},${g},${b})`;
  };
  const bgColor = getBgColor();

  // Reduced motion / save-data fallback
  if (prefersReducedMotion || saveDataEnabled) {
    return (
      <section className="relative w-full min-h-[85vh] bg-[#F7EEDF] flex flex-col items-center justify-center p-6 text-center pt-24 pb-16">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="relative w-full aspect-video max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-[rgba(53,16,29,0.2)]">
            <Image
              src="/images/hero-plum-composition.jpg"
              alt="Nutri Elan Product Collection"
              fill
              className="object-contain bg-brand-plum"
              priority
            />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-plum">
            Little rituals.{' '}
            <span className="italic font-normal">Extraordinary flavour.</span>
          </h1>
          <p className="text-base text-brand-body/90 max-w-xl mx-auto">
            Wholesome snacks and mixes crafted with thoughtful ingredients, for everyday moments
            that feel special.
          </p>
          <div className="pt-2">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-plum text-[#F7EEDF] text-xs uppercase tracking-widest font-semibold shadow-md hover:bg-brand-burgundy transition-colors"
            >
              Shop the collection
            </a>
          </div>
        </div>
      </section>
    );
  }

  const wrapperHeightClass = variantType === 'mobile' ? 'h-[450svh]' : 'h-[650svh]';

  return (
    <section
      ref={containerRef}
      className={`relative w-full ${wrapperHeightClass}`}
      style={{ backgroundColor: bgColor }}
      aria-label="Cinematic product scroll sequence"
    >
      {/* Sticky viewport */}
      <div
        className="sticky top-0 left-0 w-full h-[100svh] max-h-screen overflow-hidden select-none"
        style={{ backgroundColor: bgColor }}
      >
        {/* Frame display — simple img tag, browser-cached, no canvas */}
        <FrameCanvas
          currentFrameImage={null}
          currentFrameUrl={currentFrameUrl}
          posterUrl={initialPoster}
          variant={variant}
          progress={progress}
          frameVersion={frameVersion}
        />

        {/* Editorial overlays */}
        <SequenceOverlays
          progress={progress}
          onSkipToCollection={handleSkipToCollection}
        />

        {/* Bottom blend into CategoryStrip */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-30 transition-opacity duration-300"
          style={{
            opacity: Math.max(0, (progress - 0.85) / 0.15),
            background: 'linear-gradient(to bottom, rgba(247, 238, 223, 0), rgba(247, 238, 223, 1))',
          }}
        />
      </div>
    </section>
  );
};
