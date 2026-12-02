import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Maximize2, ArrowRight, Film } from 'lucide-react';

interface Chapter {
  id: string;
  num: string;
  label: string;
  startSec: number;
  endSec: number;
  caption: string;
  href: string;
  ctaLabel: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'harvest',
    num: '01',
    label: 'Harvest Grains',
    startSec: 0,
    endSec: 12,
    caption: 'Starts with whole ancient millets, slow-roasted nuts, and sun-ripened dates.',
    href: '/ingredients',
    ctaLabel: 'See Ingredients',
  },
  {
    id: 'choco',
    num: '02',
    label: 'Choco Millet Bar',
    startSec: 12,
    endSec: 23,
    caption: 'Velvety cocoa & ancient millets — a treat kids crave with zero refined sugar.',
    href: '/products/choco-millet-nutri-bar',
    ctaLabel: 'Shop Choco Millet',
  },
  {
    id: 'millet',
    num: '03',
    label: 'Millet Nutri Bar',
    startSec: 23,
    endSec: 31,
    caption: 'Little millet, jaggery, honey & whole almonds for sustained school-day energy.',
    href: '/products/millet-nutri-bar',
    ctaLabel: 'Shop Millet Bar',
  },
  {
    id: 'ragi-mix',
    num: '04',
    label: 'Nutri Ragi Mix',
    startSec: 31,
    endSec: 39,
    caption: 'Sprouted ragi, dals, walnuts & almonds — gentle 5-minute porridge for 1+ year olds.',
    href: '/products/nutri-ragi-mix',
    ctaLabel: 'Shop Ragi Mix',
  },
  {
    id: 'ragi-bhel',
    num: '05',
    label: 'Ragi Bhel',
    startSec: 39,
    endSec: 46,
    caption: 'Khatta Meetha crispy ragi murmura with toasted coconut slices and peanuts.',
    href: '/products/ragi-bhel',
    ctaLabel: 'Shop Ragi Bhel',
  },
  {
    id: 'collection',
    num: '06',
    label: 'The Collection',
    startSec: 46,
    endSec: 60,
    caption: 'Four honest, FSSAI-certified everyday recipes crafted in Bengaluru.',
    href: '/shop',
    ctaLabel: 'Shop All 4',
  },
];

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const BrandFilmSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const [userPaused, setUserPaused] = useState(false);

  // Autoplay gently when scrolled into viewport; pause when out of viewport
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [userPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const seekTo = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    setCurrentTime(seconds);
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleRestart = () => seekTo(0);

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    if (!Number.isNaN(next)) {
      seekTo(next);
    }
  };

  const activeChapter =
    CHAPTERS.find((c) => currentTime >= c.startSec && currentTime < c.endSec) ||
    CHAPTERS[CHAPTERS.length - 1];

  return (
    <section
      id="brand-film"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-espresso-950 text-oat-100 overflow-hidden"
    >
      {/* Subtle warm golden cinema aura */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #C2592B 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-harvest-300 mb-3">
              <Film className="w-3.5 h-3.5" />
              <span>The Nutri Elan Film · 01:00</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]">
              Crafted in motion, from{' '}
              <span className="italic font-normal text-harvest-300">harvest to pack.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-oat-200/75 max-w-md leading-relaxed">
            See every grain, nut, and signature recipe come together. Jump to any chapter below to
            explore a specific product up close.
          </p>
        </motion.div>

        {/* Cinema Video Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden bg-black border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src="/nutrielan/brand-film.mp4"
              poster="/nutrielan/poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                  setDuration(e.currentTarget.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover cursor-pointer"
            />

            {/* Subtle bottom vignette for readable cinema controls */}
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            {/* Center Play Button Overlay when Paused */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play brand film"
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-oat-100/95 text-forest-900 flex items-center justify-center shadow-2xl hover:scale-105 hover:bg-harvest-300 transition-all duration-200"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
            )}

            {/* Minimal Floating Control Bar */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col gap-3">
              {/* Scrubber */}
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 60}
                  step={0.1}
                  value={currentTime}
                  onChange={handleScrub}
                  aria-label="Seek brand film timeline"
                  className="w-full h-1.5 accent-terracotta-500 bg-white/25 rounded-full cursor-pointer"
                />
              </div>

              {/* Control Actions + Live Chapter Caption */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart video"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white/90 flex items-center justify-center transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <span className="font-mono text-xs text-white/85 pl-1">
                    {formatTime(currentTime)} <span className="text-white/45">/</span>{' '}
                    {formatTime(duration)}
                  </span>
                </div>

                {/* Live synced product link */}
                <div className="flex items-center gap-3">
                  <Link
                    href={activeChapter.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-oat-100 text-forest-900 text-xs font-semibold hover:bg-harvest-300 transition-colors"
                  >
                    <span>{activeChapter.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Fullscreen video"
                    className="hidden sm:flex w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white/90 items-center justify-center transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Chapter Selector Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {CHAPTERS.map((chap) => {
            const isCurrent = activeChapter.id === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => seekTo(chap.startSec + 0.2)}
                className={`text-left p-3.5 rounded-2xl border transition-all duration-250 ${
                  isCurrent
                    ? 'bg-oat-100 text-forest-900 border-oat-100 shadow-lg'
                    : 'bg-white/[0.04] text-oat-200/80 border-white/10 hover:bg-white/[0.09] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className={isCurrent ? 'text-terracotta-600 font-bold' : 'text-harvest-300/80'}>
                    {chap.num}
                  </span>
                  <span className={isCurrent ? 'text-forest-900/60' : 'text-white/40'}>
                    {formatTime(chap.startSec)}
                  </span>
                </div>
                <span className="font-serif text-sm font-semibold block truncate">
                  {chap.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Description Footnote */}
        <p className="mt-4 text-xs sm:text-sm text-oat-200/70 text-center">
          <span className="font-mono text-harvest-300 mr-2">Now Playing · {activeChapter.label}:</span>
          {activeChapter.caption}
        </p>
      </div>
    </section>
  );
};
