import type { AppProps } from 'next/app';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { AuthProvider } from '../context/AuthContext';
import { StorefrontProvider } from '../context/StorefrontContext';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';
import { CartDrawer } from '../components/cart/CartDrawer';
import { CartToast } from '../components/layout/CartToast';
import { SmoothScroll } from '../components/layout/SmoothScroll';
import { NoiseOverlay } from '../components/layout/NoiseOverlay';
import { BackgroundCanvas } from '../components/layout/BackgroundCanvas';
import { FloatingActions } from '../components/layout/FloatingActions';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import '../styles/globals.css';

export default function App({ Component, pageProps, router }: AppProps) {
  const isAdminRoute = router.pathname.startsWith('/admin');

  return (
    <AuthProvider>
      <StorefrontProvider>
        <WishlistProvider>
          <CartProvider>
          <Head>
            <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
            <link rel="icon" href="/products/studio/choco-millet-hero.webp" />
            <meta property="og:site_name" content="Nutri Elan Foods" />
            <meta property="og:type" content="website" />
            <meta
              property="og:image"
              content="https://nutri-elan.vercel.app/products/studio/og-nutri-elan.jpg"
            />
            <meta name="twitter:card" content="summary_large_image" />
            <meta
              name="twitter:image"
              content="https://nutri-elan.vercel.app/products/studio/og-nutri-elan.jpg"
            />
          </Head>
          {isAdminRoute ? (
            <Component {...pageProps} />
          ) : (
            <>
              <BackgroundCanvas />
              <SmoothScroll>
                <motion.div
                  key={router.pathname}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="pb-16 lg:pb-0"
                >
                  <Component {...pageProps} />
                </motion.div>
                <CartDrawer />
                <CartToast />
                <FloatingActions />
                <MobileBottomNav />
                <NoiseOverlay />
              </SmoothScroll>
            </>
          )}
          </CartProvider>
        </WishlistProvider>
      </StorefrontProvider>
    </AuthProvider>
  );
}
