import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PRODUCTS } from '../data/products';
import {
  ChevronRight,
  Plus,
  Minus,
  Search,
  Sparkles,
  ShieldCheck,
  Leaf,
  Package,
  MessageCircle,
  ArrowRight,
  Phone,
  Mail,
  X,
  Film,
} from 'lucide-react';

interface FaqItem {
  id: string;
  group: 'nutrition' | 'orders';
  q: string;
  a: string;
  link?: { href: string; label: string };
}

const ALL_FAQS: FaqItem[] = [
  // Row 1: Nutrition & Ingredients (exact 5 questions from nutrielan.com FAQs screenshot)
  {
    id: 'faq-1',
    group: 'nutrition',
    q: 'What makes Nutri Elan snacks healthy?',
    a: 'Every Nutri Elan recipe starts with nutrient-dense ancient grains — finger millet (ragi), little millet, jowar, and rolled oats — paired with dates, almonds, cashews, pumpkin seeds, pure ghee, honey, and iron-rich jaggery. They deliver natural fiber, calcium, and sustained energy without artificial preservatives or refined junk.',
    link: { href: '/shop', label: 'View Products & Ingredient Labels' },
  },
  {
    id: 'faq-2',
    group: 'nutrition',
    q: 'Are Nutri Elan snacks suitable for kids?',
    a: 'Yes! Nutri Elan was founded by two mothers specifically for growing children. Nutri Ragi Mix is gently formulated for toddlers aged 1 year and older, while our Choco Millet Nutri Bar, Millet Nutri Bar, and Ragi Bhel are crunchy, kid-approved favorites for school-age children and the entire family.',
  },
  {
    id: 'faq-3',
    group: 'nutrition',
    q: 'Do your products contain maida?',
    a: 'Zero maida, zero refined white sugar, and zero palm oil. We rely exclusively on whole ancient grains (ragi, little millet, jowar, crisp rolled oats), roasted lentils, and natural sweeteners like dates, dates syrup, pure honey, and jaggery.',
  },
  {
    id: 'faq-4',
    group: 'nutrition',
    q: 'What products are available at Nutri Elan?',
    a: 'Our current wholesome range includes four signature packs: Choco Millet Nutri Bar (₹65 · 30 g), Millet Nutri Bar (₹55 · 30 g), Nutri Ragi Mix (₹55 · 75 g), and Ragi Bhel (₹55 · 30 g) — all FSSAI-certified (Lic: 11224999000111 & 11225334001585) with 100% transparent labels.',
    link: { href: '/shop', label: 'Explore All 4 Products' },
  },
  {
    id: 'faq-5',
    group: 'nutrition',
    q: 'Are Nutri Elan products made with natural ingredients?',
    a: 'Yes. We use kitchen-familiar natural ingredients — sprouted ragi, millets, dates, dry fruits, nuts, seeds, cardamom, pure ghee, and mild spices — with no artificial colors, synthetic flavors, or chemical preservatives. Note: Products are prepared in facilities handling tree nuts, peanuts, and pure ghee; please check each pack label for allergens.',
  },

  // Row 2: Storage, School Boxes & Ordering (exact 5 questions from nutrielan.com FAQs screenshot)
  {
    id: 'faq-6',
    group: 'orders',
    q: 'How should I store Nutri Elan snacks?',
    a: 'Store packs in a cool, dry place away from direct sunlight and moisture. Unopened Nutri Bars stay fresh for 6 to 9 months from manufacture, and Nutri Ragi Mix stays fresh for 6 months. Once opened, reseal tightly or transfer to an airtight container to lock in crispness.',
  },
  {
    id: 'faq-7',
    group: 'orders',
    q: 'Are your snacks suitable for school snack boxes?',
    a: 'Absolutely! Our 30 g Nutri Bars and Ragi Bhel packs are clean, mess-free, and portioned ideally for school tiffin boxes, sports practice, and travel bags — giving kids a tasty crunch parents feel great about packing every morning.',
  },
  {
    id: 'faq-8',
    group: 'orders',
    q: 'Do you offer bulk or wholesale orders?',
    a: 'Yes! We gladly fulfill bulk and wholesale orders for school snack programs, kids’ birthday return gifts, corporate gifting hampers, and retail stockists. Reach out to our Bengaluru team via the Contact Us page or call +91 99723 87879 for custom pricing.',
    link: { href: '/contact', label: 'Request Bulk / Wholesale Quote' },
  },
  {
    id: 'faq-9',
    group: 'orders',
    q: 'How can I place an order?',
    a: 'Browse our Products page, add your favorite packs to your bag, and complete checkout right on our website. Orders are freshly packed and dispatched from Bengaluru within 3–4 days, with delivery charges calculated automatically at checkout via Shiprocket based on your PIN code.',
    link: { href: '/shipping', label: 'View Shipping & Refund Policy' },
  },
  {
    id: 'faq-10',
    group: 'orders',
    q: 'How can I contact Nutri Elan?',
    a: 'Call or WhatsApp our Bengaluru desk at +91 99723 87879, email nutrielanfoods@gmail.com, or write to us anytime on the Contact Us page (Mon – Sat, 9:30 AM to 6:30 PM IST).',
    link: { href: '/contact', label: 'Go to Contact Us' },
  },
];

export default function FAQsPage() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-6': true,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSavoryIdx, setActiveSavoryIdx] = useState(0);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const nutritionFaqs = ALL_FAQS.filter((f) => f.group === 'nutrition');
  const orderFaqs = ALL_FAQS.filter((f) => f.group === 'orders');

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredFaqs = trimmedQuery
    ? ALL_FAQS.filter(
        (f) => f.q.toLowerCase().includes(trimmedQuery) || f.a.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const barProducts = PRODUCTS.filter((p) => p.category === 'Nutri Bars');
  const savoryProducts = PRODUCTS.filter((p) => p.category !== 'Nutri Bars');
  const activeSavory = savoryProducts[activeSavoryIdx] || PRODUCTS[2];

  const renderAccordionList = (items: FaqItem[]) => (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = !!openIds[item.id];
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'bg-white border-[#0C458F]/35 shadow-[0_18px_40px_-24px_rgba(12,69,143,0.3)]'
                : 'bg-white/95 border-[#0C458F]/15 hover:border-[#0C458F]/30 shadow-xs'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(item.id)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 group"
            >
              <span
                className={`font-sans text-sm sm:text-base font-bold transition-colors ${
                  isOpen ? 'text-[#0C458F]' : 'text-[#0F223D] group-hover:text-[#0C458F]'
                }`}
              >
                {item.q}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  isOpen
                    ? 'bg-[#0C458F] text-white shadow-sm'
                    : 'bg-[#E3F1FC] text-[#0C458F] group-hover:bg-[#0C458F] group-hover:text-white'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#0C458F]/10 space-y-3">
                    <p className="text-xs sm:text-sm text-[#4A5B72] leading-relaxed">{item.a}</p>
                    {item.link && (
                      <Link
                        href={item.link.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269] transition-colors"
                      >
                        <span>{item.link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <Head>
        <title>FAQs | Nutri Elan — Healthy Millet &amp; Ragi Snacks</title>
        <meta
          name="description"
          content="Frequently asked questions about Nutri Elan millet and ragi snacks — zero maida, natural ingredients, kids suitability, storage, school boxes, wholesale, and orders."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* 1. Signature Royal Cobalt Page Hero Banner */}
        <section className="relative pt-36 sm:pt-40 pb-16 sm:pb-20 bg-gradient-to-br from-[#0C458F] via-[#104DA0] to-[#0A2652] bg-navy-mesh text-white overflow-hidden">
          <div
            className="absolute -top-24 right-0 w-[480px] h-[480px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #A3D1C2 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-0 left-10 w-[360px] h-[360px] rounded-full pointer-events-none opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #FEF4DF 0%, transparent 70%)' }}
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">FAQs</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              FA<span className="font-serif italic font-semibold text-[#FEF4DF]">Qs</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              Clear, honest answers about our ancient millet &amp; ragi recipes, zero-maida
              promise, storage tips, school snack boxes, and pan-India orders.
            </p>

            {/* Instant Search Bar */}
            <div className="mt-7 max-w-xl mx-auto relative">
              <Search className="w-4 h-4 text-[#0C458F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search maida, kids, storage, school boxes, bulk orders..."
                aria-label="Search Frequently Asked Questions"
                className="w-full pl-11 pr-10 py-3.5 rounded-full bg-white text-[#0F223D] placeholder:text-[#4A5B72]/70 text-sm font-medium shadow-[0_18px_40px_-14px_rgba(0,0,0,0.35)] focus:outline-none focus:ring-2 focus:ring-[#FEF4DF]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center hover:bg-[#0C458F] hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Smooth Wave Into White Canvas */}
          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden leading-[0]"
            aria-hidden="true"
          >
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

        {/* 2. Main FAQ Body: Live Search Results OR Iconic 2-Row Alternating Layout from nutrielan.com */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            {trimmedQuery ? (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-[#0F223D]">
                    Found <span className="text-[#0C458F]">{filteredFaqs.length}</span>{' '}
                    {filteredFaqs.length === 1 ? 'answer' : 'answers'} for &ldquo;{searchQuery}
                    &rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-bold text-[#0C458F] hover:underline"
                  >
                    Show all 10 FAQs
                  </button>
                </div>

                {filteredFaqs.length > 0 ? (
                  renderAccordionList(filteredFaqs)
                ) : (
                  <div className="bg-[#F2F8FD] rounded-[2rem] border border-[#0C458F]/15 p-10 text-center space-y-4">
                    <p className="font-sans text-lg font-extrabold text-[#0F223D]">
                      Didn&apos;t spot that exact answer?
                    </p>
                    <p className="text-sm text-[#4A5B72] max-w-md mx-auto">
                      Our Bengaluru team is happy to answer any nutrition, allergen, or order
                      question personally.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C458F] text-white text-xs font-bold hover:bg-[#083269] transition-colors"
                    >
                      <span>Ask Our Team</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* ROW 1: Accordion Left + Live Brand Film & Official Nutri Bars Visual Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left: 5 Nutrition & Ingredients FAQs */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-6 space-y-5"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F1FC] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-3">
                        <Leaf className="w-3.5 h-3.5 text-[#2E9E52]" />
                        Nutrition &amp; Ingredients
                      </span>
                      <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-tight">
                        FAQs:{' '}
                        <span className="text-[#0C458F] font-serif italic font-semibold">
                          Wholesome Inside
                        </span>
                      </h2>
                    </div>

                    {renderAccordionList(nutritionFaqs)}
                  </motion.div>

                  {/* Right: Official Brand Film & Official Nutri Bar Packs Studio Card (ZERO stock photos) */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="lg:col-span-6"
                  >
                    <div className="bg-gradient-to-br from-[#EAF5FD] via-[#F7FBFF] to-[#FEF4DF]/80 rounded-[2.25rem] border border-[#0C458F]/15 p-5 sm:p-6 shadow-[0_26px_60px_-28px_rgba(12,69,143,0.3)] space-y-5">
                      {/* Live Auto-Playing Brand Film Preview */}
                      <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-[#0A2652] border border-[#0C458F]/20 shadow-md">
                        <video
                          src="/nutrielan/brand-film.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          disablePictureInPicture
                          disableRemotePlayback
                          controlsList="nodownload noplaybackrate nopictureinpicture"
                          className="w-full h-full object-cover pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2652]/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F] shadow-sm">
                          <Film className="w-3 h-3" />
                          <span>Official Brand Film</span>
                        </div>
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                          <span className="text-xs sm:text-sm font-bold">
                            0% Maida · Real Millets, Dates &amp; Nuts
                          </span>
                          <Link
                            href="/#brand-film"
                            className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-[#0C458F] hover:bg-[#FEF4DF] transition-colors"
                          >
                            Watch Full Film
                          </Link>
                        </div>
                      </div>

                      {/* Official Transparent Nutri Bar PNG Mini Cards */}
                      <div className="grid grid-cols-2 gap-3.5">
                        {barProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            className="group bg-white rounded-2xl border border-[#0C458F]/15 p-3.5 flex items-center gap-3 hover:border-[#0C458F]/40 hover:-translate-y-0.5 hover:shadow-md transition-all"
                          >
                            <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                              <Image
                                src={product.primaryImage}
                                alt={product.name}
                                fill
                                sizes="64px"
                                className="object-cover group-hover:scale-105 transition-transform"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#0F223D] group-hover:text-[#0C458F] leading-tight line-clamp-2">
                                {product.name}
                              </p>
                              <p className="mt-1 text-[11px] font-mono font-bold text-[#0C458F]">
                                ₹{product.mrp} · {product.netQty}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* ROW 2: Live Savory Ragi Product Video Showcase Left + Accordion Right (exact alternating rhythm!) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left: Official Savory Ragi Product Studio Video & Official Pack PNGs */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-6 order-2 lg:order-1"
                  >
                    <div className="bg-gradient-to-br from-[#E6F6F0] via-[#F4FBF8] to-[#E3F1FC] rounded-[2.25rem] border border-[#0C458F]/15 p-5 sm:p-6 shadow-[0_26px_60px_-28px_rgba(12,69,143,0.3)] space-y-5">
                      {/* Interactive Looping Studio Video for Nutri Ragi Mix / Ragi Bhel */}
                      <div className="relative aspect-video rounded-[1.5rem] overflow-hidden bg-[#0A2652] border border-[#0C458F]/20 shadow-md">
                        <video
                          key={activeSavory.videoUrl}
                          src={activeSavory.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          disablePictureInPicture
                          disableRemotePlayback
                          controlsList="nodownload noplaybackrate nopictureinpicture"
                          className={`w-full h-full object-cover pointer-events-none ${activeSavory.videoFocusClass || 'object-center'}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2652]/75 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0C458F] shadow-sm">
                          <Sparkles className="w-3 h-3 text-[#E59A2E]" />
                          <span>Tiffin-Ready Crunch</span>
                        </div>
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                          <span className="text-xs sm:text-sm font-bold truncate">
                            {activeSavory.name} · {activeSavory.netQty}
                          </span>
                          <Link
                            href={`/products/${activeSavory.slug}`}
                            className="flex-shrink-0 text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-[#0C458F] hover:bg-[#FEF4DF] transition-colors"
                          >
                            Shop Pack
                          </Link>
                        </div>
                      </div>

                      {/* Switcher Cards Featuring ONLY Official Transparent PNGs */}
                      <div className="grid grid-cols-2 gap-3.5">
                        {savoryProducts.map((product, idx) => {
                          const selected = idx === activeSavoryIdx;
                          return (
                            <button
                              key={product.id}
                              type="button"
                              onClick={() => setActiveSavoryIdx(idx)}
                              className={`text-left rounded-2xl border p-3.5 flex items-center gap-3 transition-all ${
                                selected
                                  ? 'bg-white border-[#0C458F] ring-2 ring-[#0C458F]/15 shadow-md'
                                  : 'bg-white/90 border-[#0C458F]/15 hover:border-[#0C458F]/40'
                              }`}
                            >
                              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                                <Image
                                  src={product.primaryImage}
                                  alt={product.name}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#0F223D] leading-tight line-clamp-2">
                                  {product.name}
                                </p>
                                <p className="mt-1 text-[11px] font-mono font-bold text-[#0C458F]">
                                  ₹{product.mrp} · {product.netQty}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>

                  {/* Right: 5 Storage, School Boxes & Ordering FAQs */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="lg:col-span-6 order-1 lg:order-2 space-y-5"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF4DF] text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#9A6310] mb-3">
                        <Package className="w-3.5 h-3.5 text-[#0C458F]" />
                        Storage, School Boxes &amp; Orders
                      </span>
                      <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-tight">
                        Everyday{' '}
                        <span className="text-[#0C458F] font-serif italic font-semibold">
                          Freshness &amp; Care
                        </span>
                      </h2>
                    </div>

                    {renderAccordionList(orderFaqs)}
                  </motion.div>
                </div>
              </>
            )}

            {/* 3. Policy Cross-Links & Royal Navy Direct Support Banner */}
            <div className="space-y-6 pt-4">
              {/* Related Policies Strip */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#4A5B72] mr-1">
                  Related Policies:
                </span>
                <Link
                  href="/terms"
                  className="px-4 py-2 rounded-full bg-white border border-[#0C458F]/15 text-xs font-bold text-[#0F223D] hover:border-[#0C458F] hover:text-[#0C458F] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  href="/privacy"
                  className="px-4 py-2 rounded-full bg-white border border-[#0C458F]/15 text-xs font-bold text-[#0F223D] hover:border-[#0C458F] hover:text-[#0C458F] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/shipping"
                  className="px-4 py-2 rounded-full bg-white border border-[#0C458F]/15 text-xs font-bold text-[#0F223D] hover:border-[#0C458F] hover:text-[#0C458F] transition-colors"
                >
                  Return &amp; Refund Policy
                </Link>
              </div>

              {/* Royal Navy Closing Help CTA */}
              <div className="bg-gradient-to-r from-[#0C458F] via-[#104DA0] to-[#0A2652] text-white rounded-[2rem] p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(12,69,143,0.55)]">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#A3D1C2]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Still Have a Question?
                    </span>
                    <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-white">
                      Our Bengaluru parent care desk is here to help.
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-[#DCEBFA]">
                      <a
                        href="tel:+919972387879"
                        className="inline-flex items-center gap-1.5 hover:text-white font-semibold"
                      >
                        <Phone className="w-4 h-4 text-[#FEF4DF]" />
                        <span>+91 99723 87879</span>
                      </a>
                      <a
                        href="mailto:nutrielanfoods@gmail.com"
                        className="inline-flex items-center gap-1.5 hover:text-white font-semibold"
                      >
                        <Mail className="w-4 h-4 text-[#FEF4DF]" />
                        <span>nutrielanfoods@gmail.com</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://wa.me/919972387879"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-extrabold transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Us</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0C458F] hover:bg-[#FEF4DF] text-xs font-extrabold transition-colors shadow-sm"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
