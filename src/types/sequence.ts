export interface SequenceVariant {
  frameCount: number;
  width: number;
  height: number;
  fps: number;
  startNumber: number;
  urlPattern: string;
  totalBytes: number;
}

export interface SequenceManifest {
  durationSeconds: number;
  aspectRatio: string;
  variants: {
    desktop: SequenceVariant;
    mobile: SequenceVariant;
  };
  poster: string;
  endStill: string;
  indexing: string;
}

export interface SceneOverlay {
  id: string;
  startSec: number;
  endSec: number;
  startProgress: number;
  endProgress: number;
  title: string;
  subtitle: string;
  description?: string;
  badge?: string;
  actionText?: string;
  actionHref?: string;
  theme: 'aubergine' | 'ivory';
  alignment: 'center' | 'left' | 'right';
  productId?: string;
}
