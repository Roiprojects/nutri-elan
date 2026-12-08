import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import {
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Clock,
  RefreshCw,
  XCircle,
  Headphones,
  Truck,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  PackageCheck,
} from 'lucide-react';

interface RefundSection {
  id: string;
  number: string;
  title: string;
  statement: string;
  highlight?: string;
  bullets?: string[];
  detail?: string;
  icon: React.ComponentType<{ className?: string }>;
  link?: { href: string; label: string };
}

const REFUND_SECTIONS: RefundSection[] = [
  {
    id: 'refund-1',
    number: '01',
    title: 'Damaged or Incorrect Products',
    statement:
      'If you receive a damaged, defective, or incorrect product, please contact us within 48 hours of delivery with order details and product images.',
    highlight: '48-hour reporting window',
    detail:
      'Sharing clear photos of the outer shipping box, pack seal, and order ID helps our Bengaluru team verify and resolve your request right away.',
    icon: AlertTriangle,
  },
  {
    id: 'refund-2',
    number: '02',
    title: 'Return Eligibility',
    statement: 'Products are eligible for return only if:',
    bullets: [
      'The wrong item was delivered',
      'The product arrived damaged',
      'The product packaging is tampered with upon delivery',
    ],
    icon: PackageCheck,
  },
  {
    id: 'refund-3',
    number: '03',
    title: 'Non-Returnable Products',
    statement:
      'For food safety and hygiene reasons, opened or consumed food products cannot be returned.',
    detail:
      'Because Nutri Elan snacks are preservative-free, small-batch edible products made for children and families, strict seal integrity is maintained on every pack.',
    icon: ShieldAlert,
  },
  {
    id: 'refund-4',
    number: '04',
    title: 'Refund Process',
    statement:
      'Approved refunds will be processed to the original payment method within 5–7 business days.',
    highlight: '5–7 business days',
    detail:
      'Once approved by our support desk, you will receive a confirmation update. Bank or UPI posting times depend on your payment provider.',
    icon: Clock,
  },
  {
    id: 'refund-5',
    number: '05',
    title: 'Replacement Option',
    statement: 'Eligible orders may qualify for a replacement instead of a refund.',
    detail:
      'If you prefer fresh replacement packs dispatched at no additional delivery cost, simply let our support team know when submitting your request.',
    icon: RefreshCw,
  },
  {
    id: 'refund-6',
    number: '06',
    title: 'Order Cancellation',
    statement: 'Orders can only be canceled before shipment confirmation.',
    detail:
      'To cancel an order before dispatch, please call +91 99723 87879 or message us on WhatsApp as soon as possible with your order reference.',
    icon: XCircle,
  },
  {
    id: 'refund-7',
    number: '07',
    title: 'Contact Support',
    statement:
      'For return or refund assistance, please contact our customer support team with your order information.',
    detail:
      'Reach us at +91 99723 87879 or email nutrielanfoods@gmail.com (Mon – Sat, 9:30 AM to 6:30 PM IST).',
    icon: Headphones,
    link: { href: '/contact', label: 'Open Contact Us Form' },
  },
];

const POLICY_NAV = [
  { href: '/terms', label: 'Terms & Conditions', active: false },
  { href: '/privacy', label: 'Privacy Policy', active: false },
  { href: '/shipping', label: 'Return & Refund Policy', active: true },
  { href: '/faqs', label: 'FAQs', active: false },
];

export default function ShippingAndRefundPolicyPage() {
  return (
    <>
      <Head>
        <title>Return &amp; Refund Policy | Nutri Elan Foods</title>
        <meta
          name="description"
          content="Review Nutri Elan Foods Return, Refund & Shipping Policy — 48-hour reporting for damaged or incorrect items, 5–7 business day refunds, free replacements, and pan-India delivery timelines."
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

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5E1F8] mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-bold">Return &amp; Refund Policy</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Return{' '}
              <span className="font-serif italic font-semibold text-[#FEF4DF]">
                &amp; Refund Policy
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              At Nutri Elan, customer satisfaction is important to us. If you experience any issues
              with your order, please review our return, refund, and shipping guidelines below.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Clock className="w-3.5 h-3.5 text-[#FEF4DF]" />
                Report Within 48 Hours
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <RefreshCw className="w-3.5 h-3.5 text-[#A3D1C2]" />
                5–7 Business Days Refund
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Truck className="w-3.5 h-3.5 text-[#FEF4DF]" />
                Dispatched in 3–4 Days · Shiprocket
              </span>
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

        {/* 2. Two-Column Policy Reader */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Sticky Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                {/* Policy Switcher */}
                <div className="bg-white rounded-[1.75rem] border border-[#0C458F]/15 p-6 shadow-xs">
                  <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-4">
                    Policies &amp; Help
                  </h2>
                  <nav aria-label="Policies Navigation" className="space-y-1.5">
                    {POLICY_NAV.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                          item.active
                            ? 'bg-[#0C458F] text-white shadow-sm'
                            : 'text-[#0F223D] hover:bg-[#F2F8FD] hover:text-[#0C458F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-75" />
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Jump Index */}
                <div className="hidden lg:block bg-white rounded-[1.75rem] border border-[#0C458F]/15 p-6 shadow-xs">
                  <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-4">
                    On This Page
                  </h2>
                  <ul className="space-y-1">
                    {REFUND_SECTIONS.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="group flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#4A5B72] hover:bg-[#F2F8FD] hover:text-[#0C458F] transition-colors"
                        >
                          <span className="font-mono text-[10px] font-bold text-[#0C458F]/70 group-hover:text-[#0C458F]">
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#shipping-timelines"
                        className="group flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#4A5B72] hover:bg-[#F2F8FD] hover:text-[#0C458F] transition-colors"
                      >
                        <span className="font-mono text-[10px] font-bold text-[#0C458F]/70 group-hover:text-[#0C458F]">
                          08
                        </span>
                        <span className="truncate">Shipping &amp; Delivery Timelines</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Fast Issue / WhatsApp Support Card */}
                <div className="bg-gradient-to-br from-[#FEF4DF]/80 to-[#EAF5FD] rounded-[1.75rem] border border-[#0C458F]/15 p-6 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                      Fast Resolution Desk
                    </span>
                    <h3 className="mt-1 font-sans text-lg font-extrabold text-[#0F223D]">
                      Need help with a delivered order?
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                      Send your order ID and pack photos within 48 hours on WhatsApp or email for
                      the quickest replacement or refund.
                    </p>
                  </div>
                  <div className="space-y-2 text-xs font-semibold text-[#0F223D]">
                    <a
                      href="tel:+919972387879"
                      className="flex items-center gap-2 hover:text-[#0C458F] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0C458F]" />
                      <span>+91 99723 87879</span>
                    </a>
                    <a
                      href="mailto:nutrielanfoods@gmail.com"
                      className="flex items-center gap-2 hover:text-[#0C458F] transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#0C458F]" />
                      <span>nutrielanfoods@gmail.com</span>
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://wa.me/919972387879?text=Hi%20Nutri%20Elan%2C%20I%20need%20help%20with%20a%20return%20or%20refund%20for%20my%20order."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Photos</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-colors shadow-sm"
                    >
                      <span>Contact Form</span>
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Column: Structured Return, Refund & Shipping Clauses */}
              <div className="lg:col-span-8 space-y-6">
                {/* 3-Card At-a-Glance Summary Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-[#FEF4DF] border border-[#F7D081]/60 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310]">
                      Report Window
                    </span>
                    <p className="text-lg font-extrabold text-[#0F223D]">48 Hours</p>
                    <p className="text-xs text-[#2D415B]">
                      From delivery with order ID &amp; pack photos.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#E3F1FC] border border-[#0C458F]/15 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                      Refund Timeline
                    </span>
                    <p className="text-lg font-extrabold text-[#0F223D]">5–7 Business Days</p>
                    <p className="text-xs text-[#2D415B]">
                      Credited back to your original payment method.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/60 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#176440]">
                      Fresh Swap
                    </span>
                    <p className="text-lg font-extrabold text-[#0F223D]">Easy Replacement</p>
                    <p className="text-xs text-[#2D415B]">
                      Eligible orders may choose replacement instead.
                    </p>
                  </div>
                </div>

                {/* Official Intro Card */}
                <div className="bg-[#F2F8FD] rounded-[2rem] border border-[#0C458F]/15 p-7 sm:p-8">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] border border-[#0C458F]/15 mb-3">
                    Customer Care Promise
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                    Return &amp; Refund Policy
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2D415B] leading-relaxed">
                    At Nutri Elan, customer satisfaction is important to us. If you experience any
                    issues with your order, please review our return and refund guidelines below.
                  </p>
                </div>

                {/* All 7 Verbatim Policy Clauses */}
                <div className="space-y-4">
                  {REFUND_SECTIONS.map((sec, index) => {
                    const Icon = sec.icon;
                    return (
                      <motion.article
                        key={sec.id}
                        id={sec.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.05 }}
                        transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
                        className="scroll-mt-32 bg-white rounded-[1.5rem] border border-[#0C458F]/15 hover:border-[#0C458F]/35 p-6 sm:p-7 shadow-xs hover:shadow-[0_18px_40px_-24px_rgba(12,69,143,0.25)] transition-all"
                      >
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className="flex flex-col items-center gap-2 flex-shrink-0">
                            <div className="w-11 h-11 rounded-2xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center border border-[#0C458F]/15">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#0C458F]/70">
                              {sec.number}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1 space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#0F223D]">
                                {index + 1}. {sec.title}
                              </h3>
                              {sec.highlight && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FEF4DF] text-[#9A6310] text-[10px] font-mono font-bold uppercase tracking-[0.12em]">
                                  {sec.highlight}
                                </span>
                              )}
                            </div>

                            <p className="text-sm sm:text-base font-semibold text-[#1B3354] leading-relaxed">
                              {sec.statement}
                            </p>

                            {sec.bullets && (
                              <ul className="space-y-2 pt-1">
                                {sec.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 text-xs sm:text-sm font-semibold text-[#0F223D]"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-[#2E9E52] flex-shrink-0" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {sec.detail && (
                              <p className="text-xs sm:text-sm text-[#4A5B72] leading-relaxed">
                                {sec.detail}
                              </p>
                            )}

                            {sec.link && (
                              <div className="pt-1">
                                <Link
                                  href={sec.link.href}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269] transition-colors"
                                >
                                  <span>{sec.link.label}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                {/* Official Discretion Note (verbatim from nutrielan.com) */}
                <div className="rounded-2xl bg-[#FEF4DF]/70 border border-[#F7D081]/70 px-6 py-4 text-xs sm:text-sm italic text-[#0F223D] font-medium">
                  Nutri Elan reserves the right to review and approve return and refund requests
                  based on our policy guidelines.
                </div>

                {/* Shipping & Delivery Timelines Reference */}
                <div
                  id="shipping-timelines"
                  className="scroll-mt-32 bg-white rounded-[1.75rem] border border-[#0C458F]/15 p-7 sm:p-8 shadow-xs space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#E6F6F0] text-[#176440] flex items-center justify-center">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                        Dispatch &amp; Delivery
                      </span>
                      <h3 className="font-sans text-xl font-extrabold text-[#0F223D]">
                        Shipping &amp; Delivery Timelines
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A5B72] leading-relaxed">
                    Orders are freshly packed and dispatched from our Bengaluru hub within 3–4 days
                    (Mon – Sat, excluding public holidays) via Shiprocket partner couriers.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 p-4">
                      <span className="text-xs font-extrabold text-[#0F223D] block">
                        Bengaluru Metro
                      </span>
                      <span className="text-xs text-[#4A5B72]">
                        1–2 business days transit after dispatch
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 p-4">
                      <span className="text-xs font-extrabold text-[#0F223D] block">
                        South India Tier 1 &amp; 2 Cities
                      </span>
                      <span className="text-xs text-[#4A5B72]">
                        2–3 business days transit after dispatch
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 p-4">
                      <span className="text-xs font-extrabold text-[#0F223D] block">
                        Rest of India
                      </span>
                      <span className="text-xs text-[#4A5B72]">
                        3–6 business days transit after dispatch
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#E6F6F0] border border-[#A3D1C2]/60 p-4">
                      <span className="text-xs font-extrabold text-[#176440] block">
                        Shiprocket PIN-Code Delivery Fee
                      </span>
                      <span className="text-xs text-[#0F223D]">
                        Calculated automatically at checkout based on your delivery PIN code &amp;
                        order weight.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Royal Navy Closing CTA */}
                <div className="bg-gradient-to-r from-[#0C458F] to-[#0A2652] text-white rounded-[1.75rem] p-7 sm:p-8 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#A3D1C2]">
                        <Headphones className="w-3.5 h-3.5" />
                        Dedicated Order Care
                      </span>
                      <h3 className="font-sans text-lg sm:text-xl font-extrabold text-white">
                        Questions about a return or delivery?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed max-w-xl">
                        Our Bengaluru support desk is ready to assist you Monday to Saturday, 9:30
                        AM – 6:30 PM IST at +91 99723 87879 or nutrielanfoods@gmail.com.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#0C458F] hover:bg-[#FEF4DF] text-xs font-extrabold transition-colors shadow-sm"
                    >
                      <span>Contact Support</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
