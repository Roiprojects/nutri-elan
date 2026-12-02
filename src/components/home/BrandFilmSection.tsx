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
      className="relative bg-mint-radiant text-[#0F223D] overflow-hidden"
    >
      {/* Top Soft Organic Wave Transition */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,0 L1440,0 L1440,22 C1180,62 920,0 640,34 C380,64 180,14 0,36 Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
        {/* Iconic Mint-Teal Banner Header echoing nutrielan.com's Crunchy · Tasty · Nutritious */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 border border-[#0C458F]/15 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-3 shadow-xs">
              <Film className="w-3.5 h-3.5" />
              <span>Brand Film · 01:00</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C458F] leading-[1.08]">
              Crunchy · Tasty ·{' '}
              <span className="font-serif italic font-semibold text-[#0F223D]">Nutritious</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#1A3548] max-w-md leading-relaxed font-medium">
            Experience the goodness of millet-based snacks crafted in motion for modern families.
            Tap any chapter below to jump directly to a product.
          </p>
        </motion.div>

        {/* Sleek Deep-Navy Cinema Frame inside the Mint Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2rem] overflow-hidden bg-[#0A2652] p-2 sm:p-3 shadow-[0_32px_85px_rgba(10,38,82,0.32)] ring-1 ring-white/50"
        >
          <div className="relative aspect-video w-full rounded-[1.5rem] overflow-hidden bg-black">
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

            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play brand film"
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white text-[#0C458F] flex items-center justify-center shadow-2xl hover:scale-105 hover:bg-[#FEF4DF] transition-all duration-200"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
            )}

            {/* Cinema Controls */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 60}
                  step={0.1}
                  value={currentTime}
                  onChange={handleScrub}
                  aria-label="Seek brand film timeline"
                  className="w-full h-1.5 accent-[#3D78C9] bg-white/30 rounded-full cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart video"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <span className="font-mono text-xs text-white/90 pl-1">
                    {formatTime(currentTime)} <span className="text-white/50">/</span>{' '}
                    {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={activeChapter.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0C458F] text-xs font-bold hover:bg-[#FEF4DF] transition-colors shadow-sm"
                  >
                    <span>{activeChapter.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Fullscreen video"
                    className="hidden sm:flex w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white items-center justify-center transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Crisp White & Royal Cobalt Chapter Cards */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {CHAPTERS.map((chap) => {
            const isCurrent = activeChapter.id === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => seekTo(chap.startSec + 0.2)}
                className={`text-left p-3.5 rounded-2xl border transition-all duration-200 ${
                  isCurrent
                    ? 'bg-[#0C458F] text-white border-[#0C458F] shadow-lg -translate-y-0.5'
                    : 'bg-white/85 text-[#0F223D] border-white/80 hover:bg-white hover:border-[#0C458F]/35 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className={isCurrent ? 'text-[#FDE7BA] font-bold' : 'text-[#0C458F] font-bold'}>
                    {chap.num}
                  </span>
                  <span className={isCurrent ? 'text-white/75' : 'text-[#4A5B72]'}>
                    {formatTime(chap.startSec)}
                  </span>
                </div>
                <span className="font-sans text-xs sm:text-sm font-bold block truncate">
                  {chap.label}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#0F223D]/85 text-center font-medium">
          <span className="font-mono font-bold text-[#0C458F] mr-2">
            Now Playing · {activeChapter.label}:
          </span>
          {activeChapter.caption}
        </p>
      </div>

      {/* Bottom Soft Organic Wave Transition */}
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,26 C260,64 520,2 820,34 C1080,62 1280,14 1440,28 L1440,56 L0,56 Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
        </svg>
      </div>
    </section>
  );
};
