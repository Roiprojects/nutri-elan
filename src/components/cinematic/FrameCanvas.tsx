import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SequenceVariant } from '../../types/sequence';

interface FrameCanvasProps {
  currentFrameImage: ImageBitmap | HTMLImageElement | null;
  posterUrl: string;
  variant: SequenceVariant;
  progress: number;
  frameVersion?: number;
  className?: string;
  // Direct URL prop — simpler and faster than passing decoded bitmaps
  currentFrameUrl?: string;
}

export const FrameCanvas: React.FC<FrameCanvasProps> = ({
  posterUrl,
  progress,
  className = '',
  currentFrameUrl,
}) => {
  const [displayUrl, setDisplayUrl] = useState<string>(posterUrl);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Update displayed frame URL
  useEffect(() => {
    if (currentFrameUrl && currentFrameUrl !== displayUrl) {
      setDisplayUrl(currentFrameUrl);
    }
  }, [currentFrameUrl, displayUrl]);

  // Fade-in on first load
  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  // Background color interpolated from deep plum to warm ivory
  const bgColor =
    progress < 0.46
      ? `rgb(34,14,22)` // deep plum
      : progress > 0.68
      ? `rgb(247,238,223)` // warm ivory
      : (() => {
          const t = (progress - 0.46) / (0.68 - 0.46);
          const ease = t * t * (3 - 2 * t); // smoothstep
          const r = Math.round(34 + (247 - 34) * ease);
          const g = Math.round(14 + (238 - 14) * ease);
          const b = Math.round(22 + (223 - 22) * ease);
          return `rgb(${r},${g},${b})`;
        })();

  return (
    <div
      className={`relative w-full h-full overflow-hidden transition-colors duration-150 ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={displayUrl}
        alt=""
        aria-hidden="true"
        onLoad={handleLoad}
        className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 80ms linear',
          willChange: 'opacity',
        }}
        draggable={false}
      />
      {/* Poster shown until first img loads */}
      {!loaded && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={posterUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
          draggable={false}
        />
      )}
    </div>
  );
};
