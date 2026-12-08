import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useStorefront } from '../context/StorefrontContext';
import {
  ChevronRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Leaf,
  Target,
  Lightbulb,
  ArrowRight,
  Play,
  Pause,
} from 'lucide-react';

export default function StoryPage() {
  const { products: liveProducts } = useStorefront();
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = videoWrapRef.current;
    if (!video || !wrap) return;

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

    observer.observe(wrap);
    return () => observer.disconnect();
  }, [userPaused]);

  const toggleVideo = () => {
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

  const whyNutriElan = [
    'That is exactly where the idea of Nutri Elan Foods was born.',
    'We started Nutri Elan Foods with a simple mission — to create wholesome everyday foods that children love and parents can trust with confidence. From crunchy ready-to-eat millet snacks to nourishing powder-based health drink mixes and porridges, our recipes bring together ancient grains like sprouted ragi, millets, roasted lentils, nuts, and natural sweeteners.',
    'We strongly believe that nourishing your family should never feel like a compromise. Whether poured into a warm morning cup, stirred into porridge, or packed into a school tiffin box, everyday nutrition can be both delicious and genuinely wholesome.',
  ];

  const reflections = [
    {
      icon: Heart,
      label: "A mother's care",
      desc: 'Recipes born from real family kitchens, tested by our own kids first.',
    },
    {
      icon: ShieldCheck,
      label: 'A commitment to better nutrition',
      desc: 'Whole ancient millets, ragi, nuts, and seeds — never refined maida or excess sugar.',
    },
    {
      icon: Sparkles,
      label: 'Traditional goodness with modern taste',
      desc: 'Timeless Indian nourishment crafted into joyful flavors children genuinely enjoy.',
    },
    {
      icon: Leaf,
      label: 'Honest ingredients and quality preparation',
      desc: '100% declared labels, hygienic FSSAI-certified preparation in Bengaluru.',
    },
  ];

  return (
    <>
      <Head>
        <title>About Us | Nutri Elan Foods — Nourishing with Love</title>
        <meta
          name="description"
          content="Founded by two mothers in Bengaluru, Nutri Elan Foods crafts wholesome millet snacks and powder-based health drink mixes that families love and parents trust."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* 1. Signature Royal Cobalt Blue Page Hero Banner (echoing nutrielan.com enhanced 20x) */}
        <section className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div
            className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[360px] h-[360px] rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">About Us</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              About <span className="font-serif italic font-semibold text-[#FEF4DF]">Us</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              Founded by two mothers on a simple mission — crafting wholesome millet snacks and
              nourishing powder-based health drink mixes that children love and families trust every
              day.
            </p>
          </div>

          {/* Smooth Wave Into White Canvas */}
          <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]" aria-hidden="true">
            <svg
              viewBox="0 0 1440 48"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-8 sm:h-12 block"
            >
              <path
                d="M0,18 C320,56 700,0 1080,28 C1260,40 1360,18 1440,22 L1440,48 L0,48 Z"
                fill="#FFFFFF"
                fillOpacity="0.95"
              />
            </svg>
          </div>
        </section>

        {/* 2. Nourishing with Love & Why Nutri Elan? */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: Authentic Story Copy */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6 space-y-6"
              >
                <div>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E3F1FC] text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] mb-3">
                    About Us
                  </span>
                  <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F223D] leading-[1.08]">
                    Nourishing with{' '}
                    <span className="text-[#0C458F] font-serif italic font-semibold">Love</span>
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] text-[#2D415B] leading-[1.8]">
                  <p className="font-semibold text-[#0F223D] text-base">
                    At Nutri Elan Foods, we are not just founders — we are two mothers who truly
                    understand the everyday challenges parents face when it comes to their
                    children&apos;s daily nutrition and eating habits.
                  </p>

                  <p>
                    As mothers ourselves, we know how difficult it is to constantly say
                    &ldquo;no&rdquo; to overly processed snacks and sugary commercial health drinks
                    found everywhere. Children are naturally drawn to tasty treats and flavored
                    drinks often loaded with preservatives, refined sugar, and artificial flavors,
                    while parents quietly worry about real nutrition, immunity, and steady growth.
                  </p>

                  <p>
                    Finding clean, natural alternatives — from crunchy ready-to-eat snacks to
                    wholesome powder-based health drink mixes and porridges — that kids actually
                    enjoy every day is a balance every household knows well.
                  </p>
                </div>

                {/* Why Nutri Elan? */}
                <div className="pt-4 border-t border-[#0C458F]/15 space-y-4">
                  <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0C458F]">
                    Why Nutri Elan?
                  </h3>
                  <ul className="space-y-3">
                    {whyNutriElan.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#2D415B] leading-relaxed">
                        <span className="w-6 h-6 rounded-full bg-[#E3F1FC] text-[#0C458F] font-mono text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Right: Editorial 16:9 Studio Family Lineup Magazine Spread */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="relative rounded-[2.25rem] overflow-hidden bg-[#0A2652] shadow-[0_28px_75px_rgba(12,69,143,0.18)] border border-[#0C458F]/15">
                  <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src="/products/studio/nutri-elan-lineup.webp"
                      alt="All four Nutri Elan millet and ragi snack packs photographed together"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(7,29,66,0.92) 0%, rgba(7,29,66,0.4) 55%, transparent 100%)',
                      }}
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0C458F] shadow-sm">
                        Founded by Two Mothers
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-[#2E9E52] text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                        Bengaluru Kitchen
                      </span>
                    </div>
                    <div className="absolute bottom-5 left-6 right-6 text-white">
                      <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#FEF4DF]">
                        &ldquo;Honest snacks &amp; nourishing health mixes we proudly serve our own
                        families every morning.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quiet Quick-Jump Links to All Signature Packs & Health Mixes */}
                <div className="flex flex-wrap items-center gap-2">
                  {liveProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/products/${prod.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F2F8FD] hover:bg-[#0C458F] text-[#0F223D] hover:text-white border border-[#0C458F]/10 text-xs font-bold transition-colors"
                    >
                      <span>{prod.name}</span>
                      <span className="font-mono text-[10px] opacity-75">₹{prod.mrp}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Soft Sky-Ice Band — Every Product We Create Reflects (with Live Brand Film) */}
        <section className="py-16 sm:py-24 bg-[#F2F8FD] border-y border-[#0C458F]/10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left: Real Brand Film Showcase */}
              <motion.div
                ref={videoWrapRef}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.65 }}
                className="lg:col-span-6"
              >
                <div className="relative rounded-[2rem] overflow-hidden bg-[#0A2652] p-2.5 shadow-[0_26px_70px_rgba(12,69,143,0.22)] ring-1 ring-[#0C458F]/20">
                  <div className="relative aspect-video w-full rounded-[1.5rem] overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      src="/nutrielan/brand-film.mp4"
                      poster="/products/studio/nutri-elan-lineup.webp"
                      muted
                      loop
                      playsInline
                      disablePictureInPicture
                      disableRemotePlayback
                      controlsList="nodownload noplaybackrate nopictureinpicture"
                      preload="metadata"
                      onClick={toggleVideo}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="w-full h-full object-cover cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={toggleVideo}
                      aria-label={isPlaying ? 'Pause brand film' : 'Play brand film'}
                      className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white/95 hover:bg-[#0C458F] text-[#0C458F] hover:text-white flex items-center justify-center shadow-lg transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Right: Every Product We Create Reflects */}
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.65 }}
                className="lg:col-span-6 space-y-6"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F] block mb-2">
                    Our Promise
                  </span>
                  <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-tight">
                    Every product we create{' '}
                    <span className="text-[#0C458F]">reflects:</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {reflections.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="bg-white rounded-2xl p-5 border border-[#0C458F]/15 shadow-xs space-y-2"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center">
                          <Icon className="w-4 h-4 stroke-[2.2]" />
                        </div>
                        <h3 className="font-sans text-sm font-extrabold text-[#0F223D]">
                          {item.label}
                        </h3>
                        <p className="text-xs text-[#4A5B72] leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm sm:text-base text-[#2D415B] leading-relaxed font-medium bg-white/80 rounded-2xl p-5 border border-[#0C458F]/10">
                  At Nutri Elan Foods, we are taking a small but meaningful step toward helping
                  families build healthier everyday eating and drinking habits for the next
                  generation.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Our Mission & Our Vision Cards (Directly replicating nutrielan.com enhanced 20x) */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Our Mission */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] bg-white p-8 sm:p-10 border border-[#0C458F]/20 shadow-[0_20px_55px_rgba(12,69,143,0.08)] text-center overflow-hidden group hover:-translate-y-1 transition-all"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0C458F] via-[#3D78C9] to-[#A3D1C2]"
                  aria-hidden="true"
                />
                <div className="w-16 h-16 rounded-2xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center mx-auto mb-6 group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                  <Target className="w-8 h-8 stroke-[1.8]" />
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0C458F] mb-4">
                  Our Mission
                </h2>
                <p className="text-sm sm:text-base text-[#2D415B] leading-[1.8] max-w-md mx-auto">
                  To craft thoughtfully made snacks and powder-based health drink mixes that bring
                  together clean ancient ingredients, honest nutrition, and everyday ease for modern
                  households.
                </p>
              </motion.div>

              {/* Our Vision */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative rounded-[2rem] bg-white p-8 sm:p-10 border border-[#0C458F]/20 shadow-[0_20px_55px_rgba(12,69,143,0.08)] text-center overflow-hidden group hover:-translate-y-1 transition-all"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#A3D1C2] via-[#2E9E52] to-[#0C458F]"
                  aria-hidden="true"
                />
                <div className="w-16 h-16 rounded-2xl bg-[#E3F4EE] text-[#2E9E52] flex items-center justify-center mx-auto mb-6 group-hover:bg-[#2E9E52] group-hover:text-white transition-colors">
                  <Lightbulb className="w-8 h-8 stroke-[1.8]" />
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0C458F] mb-4">
                  Our Vision
                </h2>
                <p className="text-sm sm:text-base text-[#2D415B] leading-[1.8] max-w-md mx-auto">
                  To become a trusted everyday nutrition brand that redefines wholesome snacks and
                  natural health drink mixes for modern families through honesty, taste, and
                  thoughtful innovation.
                </p>
              </motion.div>
            </div>

            {/* Bottom Action Band */}
            <div className="rounded-[2rem] bg-gradient-to-r from-[#0C458F] to-[#0A2652] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FEF4DF] block mb-1.5">
                  Handcrafted in Bengaluru
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-white">
                  Experience honest nutrition both kids and parents love.
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0C458F] text-xs sm:text-sm font-bold hover:bg-[#FEF4DF] transition-colors shadow-sm"
                >
                  <span>Shop All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white text-xs sm:text-sm font-bold hover:bg-white/15 transition-colors"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
