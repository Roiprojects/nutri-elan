import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SCENE_OVERLAYS } from '../../data/sequence';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { isSequenceLightTone } from '../../utils/sequenceTheme';

interface SequenceOverlaysProps {
  progress: number;
  onSkipToCollection?: () => void;
}

export const SequenceOverlays: React.FC<SequenceOverlaysProps> = ({
  progress,
  onSkipToCollection,
}) => {
  // Find current active scene for the individual product features (0.16 to 0.76)
  const isFeatureScene = progress >= 0.16 && progress < 0.76;
  const activeOverlay =
    SCENE_OVERLAYS.find(
      (scene) => progress >= scene.startProgress && progress < scene.endProgress
    ) || SCENE_OVERLAYS[2]; // Default to Choco Millet feature

  // Motion calculations for the initial hero copy and ivory curve
  // As user scrolls past 0, the curve cleanly slides left like a luxury curtain opening
  const curveSlidePct = Math.min(105, (progress / 0.15) * 105);
  const heroTextOpacity = Math.max(0, 1 - progress * 7.5);
  const heroTextTranslateY = -progress * 70;

  // Active scene index for bottom-right indicator (e.g. "01 /", "02 /")
  let sceneIndex = 1;
  let sceneName = 'SCROLL TO EXPLORE';
  if (progress < 0.15) {
    sceneIndex = 1;
    sceneName = 'SCROLL TO EXPLORE';
  } else if (progress < 0.35) {
    sceneIndex = 2;
    sceneName = 'CHOCO MILLET';
  } else if (progress < 0.50) {
    sceneIndex = 3;
    sceneName = 'MILLET NUTRI BAR';
  } else if (progress < 0.64) {
    sceneIndex = 4;
    sceneName = 'NUTRI RAGI MIX';
  } else if (progress < 0.76) {
    sceneIndex = 5;
    sceneName = 'RAGI BHEL';
  } else {
    sceneIndex = 6;
    sceneName = 'THE COLLECTION';
  }

  const isLightTone = isSequenceLightTone(progress);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between overflow-hidden">
      {/* 1. Organic Flowing Ivory Curve Mask (Desktop) - Slides cleanly to the left */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none transition-transform duration-100 ease-out z-10"
        style={{
          transform: `translateX(-${curveSlidePct}%)`,
        }}
      >
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Organic S-Curve separating left text from product composition */}
          <path
            d="M 0,0 L 620,0 C 560,180 480,340 510,520 C 540,680 380,820 0,870 L 0,900 Z"
            fill="#F7EEDF"
          />
        </svg>
      </div>

      {/* 2. Initial Editorial Headline, Supporting Text & CTA matching reference screenshot */}
      <div
        className="relative z-20 w-full h-full flex flex-col justify-between p-6 sm:p-12 lg:p-20 pt-24 sm:pt-28 lg:pt-32"
        style={{
          opacity: heroTextOpacity,
          transform: `translateY(${heroTextTranslateY}px)`,
          pointerEvents: heroTextOpacity > 0.08 ? 'auto' : 'none',
        }}
      >
        {/* Left-Aligned Headline & Copy */}
        <div className="max-w-lg space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] leading-[1.02] tracking-tight text-brand-plum">
              Little rituals.
              <br />
              <span className="italic font-normal">Extraordinary</span>
              <br />
              <span className="italic font-normal">flavour.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-brand-body/90 font-sans leading-relaxed max-w-sm pt-1"
          >
            Wholesome snacks and mixes crafted with thoughtful ingredients, for everyday moments that
            feel special.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pt-4"
          >
            <a
              href="#collection"
              onClick={(e) => {
                if (onSkipToCollection) {
                  e.preventDefault();
                  onSkipToCollection();
                }
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-plum text-[#F7EEDF] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-brand-burgundy transition-all duration-200 group shadow-md"
            >
              <span>Shop the collection</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* 3. In-Sequence Cinematic Captions: Placed in the upper-left safe area so it NEVER overlaps products */}
      {/* Automatically hidden during initial hero (<0.16) and finale collection (>=0.76) */}
      <div
        className="absolute top-24 sm:top-28 left-6 sm:left-14 lg:left-20 z-20 pointer-events-none transition-all duration-300"
        style={{
          opacity: isFeatureScene ? 1 : 0,
          transform: isFeatureScene ? 'translateY(0)' : 'translateY(-8px)',
        }}
      >
        <AnimatePresence>
          {isFeatureScene && activeOverlay && (
            <motion.div
              key={activeOverlay.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className={`max-w-sm sm:max-w-md p-5 sm:p-6 rounded-2xl shadow-xl space-y-2 pointer-events-auto transition-colors duration-300 ${
                isLightTone
                  ? 'bg-[#F7EEDF]/90 backdrop-blur-md text-brand-body border border-[rgba(53,16,29,0.18)]'
                  : 'bg-[#220914]/80 backdrop-blur-md text-[#F7EEDF] border border-white/15'
              }`}
            >
              <span
                className={`text-[10px] font-mono font-bold tracking-widest uppercase block ${
                  isLightTone ? 'text-brand-burgundy' : 'text-[#d7b872]'
                }`}
              >
                {activeOverlay.badge || 'Nutri Elan Bengaluru'}
              </span>
              <h2
                className={`font-serif text-2xl sm:text-3xl font-bold leading-tight ${
                  isLightTone ? 'text-brand-plum' : 'text-white'
                }`}
              >
                {activeOverlay.title}
              </h2>
              <p
                className={`text-xs sm:text-sm leading-relaxed font-sans ${
                  isLightTone ? 'text-brand-body/90' : 'text-white/90'
                }`}
              >
                {activeOverlay.subtitle}
              </p>
              {activeOverlay.description && (
                <p
                  className={`text-[11px] font-mono pt-1 ${
                    isLightTone ? 'text-brand-burgundy/80' : 'text-[#e3cc98]'
                  }`}
                >
                  {activeOverlay.description}
                </p>
              )}
              <div className="pt-1.5">
                <a
                  href="#collection"
                  onClick={(e) => {
                    if (onSkipToCollection) {
                      e.preventDefault();
                      onSkipToCollection();
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 text-xs font-serif font-bold transition-colors ${
                    isLightTone
                      ? 'text-brand-burgundy hover:text-brand-plum'
                      : 'text-[#d7b872] hover:text-white'
                  }`}
                >
                  <span>Explore Collection Below</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Bottom-Right Scroll Indicator matching screenshot ("01 / SCROLL TO EXPLORE ↓") */}
      <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-12 z-30 pointer-events-none flex flex-col items-end text-right">
        <div
          className={`font-serif text-lg sm:text-xl font-bold leading-none transition-colors duration-300 ${
            isLightTone ? 'text-brand-plum' : 'text-white/95'
          }`}
        >
          0{sceneIndex} /
        </div>
        <div
          className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] uppercase font-bold mt-1 transition-colors duration-300 ${
            isLightTone ? 'text-brand-plum/80' : 'text-white/80'
          }`}
        >
          <span>{sceneName}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
};
