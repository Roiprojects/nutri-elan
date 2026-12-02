import type { AppProps } from 'next/app';
import Head from 'next/head';
import { CartProvider } from '../context/CartContext';
import { CartDrawer } from '../components/cart/CartDrawer';
import { SmoothScroll } from '../components/layout/SmoothScroll';
import { NoiseOverlay } from '../components/layout/NoiseOverlay';
import { BackgroundCanvas } from '../components/layout/BackgroundCanvas';
import { FloatingActions } from '../components/layout/FloatingActions';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href="/nutrielan/poster.webp" />
      </Head>
      <BackgroundCanvas />
      <SmoothScroll>
        <Component {...pageProps} />
        <CartDrawer />
        <FloatingActions />
        <NoiseOverlay />
      </SmoothScroll>
    </CartProvider>
  );
}
