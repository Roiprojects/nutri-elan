import { SequenceManifest, SceneOverlay } from '../types/sequence';

export const SEQUENCE_MANIFEST: SequenceManifest = {
  durationSeconds: 60,
  aspectRatio: '16:9',
  variants: {
    desktop: {
      frameCount: 1440,
      width: 1280,
      height: 720,
      fps: 24,
      startNumber: 1,
      urlPattern: '/nutrielan/frames/desktop/frame_{index:04d}.webp',
      totalBytes: 59226458,
    },
    mobile: {
      frameCount: 720,
      width: 640,
      height: 360,
      fps: 12,
      startNumber: 1,
      urlPattern: '/nutrielan/frames/mobile/frame_{index:04d}.webp',
      totalBytes: 11207050,
    },
  },
  poster: '/nutrielan/poster.webp',
  endStill: '/nutrielan/end.webp',
  indexing: 'File indices are one-based. index = round(progress * (frameCount - 1)) + 1.',
};

/**
 * Editorial overlays mapped across the 60-second video.
 * Refined after inspecting actual video frames and scene boundaries:
 * 0-4s: Opening harvest grains on dark surface (frames 1-96)
 * 4-12s: Goodness beautifully made, lineup emerges on dark table (frames 97-288)
 * 12-23s: Choco Millet Nutri Bar feature, cocoa and nuts swirl (frames 289-552)
 * 23-31s: Millet Nutri Bar feature, little millets, almonds, honey drip (frames 553-744)
 * 31-39s: Nutri Ragi Mix feature, sprouted ragi jar & dal spiral (frames 745-936)
 * 39-46s: Ragi Bhel feature, crunchy coconut slices & peanuts ring (frames 937-1104)
 * 46-60s: Finale, entire 4-product collection on warm ivory background (frames 1105-1440)
 */
export const SCENE_OVERLAYS: SceneOverlay[] = [
  {
    id: 'intro-grains',
    startSec: 0,
    endSec: 4.0,
    startProgress: 0.0,
    endProgress: 0.067,
    title: 'It starts with something small.',
    subtitle: 'Nourishing ancient grains, slow-roasted nuts, and sun-ripened ingredients from Indian soil.',
    theme: 'aubergine',
    alignment: 'center',
  },
  {
    id: 'intro-goodness',
    startSec: 4.0,
    endSec: 12.0,
    startProgress: 0.067,
    endProgress: 0.2,
    title: 'Goodness, beautifully made.',
    subtitle: 'Pure, wholesome children’s snacking without refined sugar, artificial additives, or maida.',
    actionText: 'Explore Collection',
    actionHref: '#collection',
    theme: 'aubergine',
    alignment: 'left',
  },
  {
    id: 'feature-choco-millet',
    startSec: 10.0,
    endSec: 21.0,
    startProgress: 0.16,
    endProgress: 0.35,
    title: 'Choco Millet Nutri Bar',
    subtitle: 'Delicious & healthy. Ancient millets & almonds dipped in rich, velvety cocoa.',
    description: 'Dates • Cocoa Powder • Crisp Oats • Almonds • Pumpkin Seeds • Ghee',
    badge: 'No Junk Just Crunch',
    actionText: 'View Choco Millet',
    actionHref: '/products/choco-millet-nutri-bar',
    theme: 'aubergine',
    alignment: 'left',
    productId: 'choco-millet-nutri-bar',
  },
  {
    id: 'feature-millet-bar',
    startSec: 21.0,
    endSec: 30.0,
    startProgress: 0.35,
    endProgress: 0.50,
    title: 'Millet Nutri Bar',
    subtitle: 'Everyday energy for growing kids. Iron-rich jaggery, little millet & whole almonds.',
    description: 'Little Millet • Dates Syrup • Honey • Jowar • Cashewnut • Cardamom',
    badge: 'Ancient Grains Powerhouse',
    actionText: 'View Millet Bar',
    actionHref: '/products/millet-nutri-bar',
    theme: 'aubergine',
    alignment: 'left',
    productId: 'millet-nutri-bar',
  },
  {
    id: 'feature-nutri-ragi-mix',
    startSec: 30.0,
    endSec: 38.0,
    startProgress: 0.50,
    endProgress: 0.64,
    title: 'Nutri Ragi Mix',
    subtitle: 'Gentle, calcium-rich morning porridge for little ones 1 year and above.',
    description: 'Sprouted Ragi • Whole Wheat • 3 Dals • Flax Seeds • Walnuts • Cashews',
    badge: '1+ Year Age • 0g Added Sugar',
    actionText: 'View Ragi Mix',
    actionHref: '/products/nutri-ragi-mix',
    theme: 'aubergine',
    alignment: 'left',
    productId: 'nutri-ragi-mix',
  },
  {
    id: 'feature-ragi-bhel',
    startSec: 38.0,
    endSec: 46.0,
    startProgress: 0.64,
    endProgress: 0.76,
    title: 'Ragi Bhel',
    subtitle: 'Khatta Meetha crunchy snack party in a bowl. Crispy ragi bites with real coconut slices.',
    description: 'Ragi Murmura • Roasted Peanuts • Fried Gram • Curry Leaves • Chat Masala',
    badge: '100% Kids Approved • No Maida',
    actionText: 'View Ragi Bhel',
    actionHref: '/products/ragi-bhel',
    theme: 'ivory',
    alignment: 'left',
    productId: 'ragi-bhel',
  },
  {
    id: 'finale-collection',
    startSec: 46.0,
    endSec: 60.0,
    startProgress: 0.76,
    endProgress: 1.0,
    title: 'Meet your everyday favourites.',
    subtitle: 'Four honest, nutrient-dense foods handcrafted for mindful families.',
    actionText: 'Shop the Collection Below',
    actionHref: '#collection',
    theme: 'ivory',
    alignment: 'center',
  },
];
