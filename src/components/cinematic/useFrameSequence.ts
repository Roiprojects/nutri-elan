import { useEffect, useRef, useState, useCallback } from 'react';
import { SEQUENCE_MANIFEST } from '../../data/sequence';
import { SequenceVariant } from '../../types/sequence';

interface UseFrameSequenceOptions {
  onVariantChange?: (variant: 'desktop' | 'mobile') => void;
}

export function useFrameSequence(options: UseFrameSequenceOptions = {}) {
  const [variantType, setVariantType] = useState<'desktop' | 'mobile'>('desktop');
  const [frameVersion, setFrameVersion] = useState(0);

  const variant: SequenceVariant = SEQUENCE_MANIFEST.variants[variantType];

  // Simple LRU image cache: index → HTMLImageElement (browser-cached)
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const activeRef = useRef<Set<number>>(new Set());
  const lastTargetRef = useRef(1);
  const maxCache = variantType === 'desktop' ? 120 : 60;

  // Build frame URL (1-based, zero-padded to 4 digits)
  const getFrameUrl = useCallback(
    (index: number, vt = variantType) => {
      const padded = String(index).padStart(4, '0');
      return `/nutrielan/frames/${vt}/frame_${padded}.webp`;
    },
    [variantType]
  );

  // Detect responsive variant
  useEffect(() => {
    const checkVariant = () => {
      const isMobile = window.innerWidth < 768;
      const newType: 'desktop' | 'mobile' = isMobile ? 'mobile' : 'desktop';
      setVariantType((prev) => {
        if (prev !== newType) {
          cacheRef.current.clear();
          activeRef.current.clear();
          options.onVariantChange?.(newType);
          return newType;
        }
        return prev;
      });
    };
    checkVariant();
    window.addEventListener('resize', checkVariant, { passive: true });
    return () => window.removeEventListener('resize', checkVariant);
  }, [options]);

  // Evict frames far from current
  const evict = useCallback(() => {
    const cache = cacheRef.current;
    if (cache.size <= maxCache) return;
    const current = lastTargetRef.current;
    const keys = Array.from(cache.keys()).sort(
      (a, b) => Math.abs(b - current) - Math.abs(a - current)
    );
    while (cache.size > maxCache) {
      const far = keys.shift();
      if (far !== undefined) cache.delete(far);
    }
  }, [maxCache]);

  // Preload a single frame by index
  const preloadFrame = useCallback(
    (index: number) => {
      const clamped = Math.max(1, Math.min(variant.frameCount, index));
      if (cacheRef.current.has(clamped) || activeRef.current.has(clamped)) return;

      activeRef.current.add(clamped);
      const img = new Image();
      img.onload = () => {
        cacheRef.current.set(clamped, img);
        activeRef.current.delete(clamped);
        evict();
        // Trigger reactive re-render if this frame is near the active frame
        if (Math.abs(clamped - lastTargetRef.current) <= 10) {
          setFrameVersion((v) => v + 1);
        }
      };
      img.onerror = () => {
        activeRef.current.delete(clamped);
      };
      img.src = getFrameUrl(clamped);
    },
    [variant.frameCount, getFrameUrl, evict]
  );

  // Request a frame + prefetch window around it
  const requestFrame = useCallback(
    (targetIndex: number, direction = 1) => {
      const clamped = Math.max(1, Math.min(variant.frameCount, targetIndex));
      lastTargetRef.current = clamped;

      // Prioritise the target
      preloadFrame(clamped);

      // Look-ahead: 20 frames forward in scroll direction
      const lookahead = variantType === 'desktop' ? 20 : 10;
      const step = direction >= 0 ? 1 : -1;
      let concurrent = 0;
      for (
        let offset = step;
        Math.abs(offset) <= lookahead && concurrent < 6;
        offset += step
      ) {
        const next = clamped + offset;
        if (next >= 1 && next <= variant.frameCount && !cacheRef.current.has(next)) {
          preloadFrame(next);
          concurrent++;
        }
      }
      // Small buffer in opposite direction
      for (let offset = -step; Math.abs(offset) <= 4; offset -= step) {
        const back = clamped + offset;
        if (back >= 1 && back <= variant.frameCount && !cacheRef.current.has(back)) {
          preloadFrame(back);
        }
      }
    },
    [variant.frameCount, variantType, preloadFrame]
  );

  // Get image from cache (or nearest neighbour)
  const getFrameImage = useCallback(
    (targetIndex: number): HTMLImageElement | null => {
      const clamped = Math.max(1, Math.min(variant.frameCount, targetIndex));
      if (cacheRef.current.has(clamped)) return cacheRef.current.get(clamped)!;
      for (let d = 1; d <= 15; d++) {
        const prev = clamped - d;
        if (prev >= 1 && cacheRef.current.has(prev)) return cacheRef.current.get(prev)!;
        const next = clamped + d;
        if (next <= variant.frameCount && cacheRef.current.has(next))
          return cacheRef.current.get(next)!;
      }
      return null;
    },
    [variant.frameCount]
  );

  // Preload initial batch on mount — staggered to avoid hammering the server
  useEffect(() => {
    const count = variantType === 'desktop' ? 16 : 8;
    let i = 1;
    const timer = setInterval(() => {
      if (i <= count) {
        preloadFrame(i);
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50); // 50ms between each fetch = ~0.8s for 16 frames
    return () => clearInterval(timer);
  }, [variantType, preloadFrame]);

  return {
    variant,
    variantType,
    requestFrame,
    getFrameImage,
    getFrameUrl,
    frameVersion,
  };
}
