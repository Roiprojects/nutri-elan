import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import {
  ChevronRight,
  ShieldCheck,
  Lock,
  UserCheck,
  Database,
  CreditCard,
  Cookie,
  Share2,
  BellOff,
  RefreshCw,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
} from 'lucide-react';

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  statement: string;
  bullets?: string[];
  detail?: string;
  icon: React.ComponentType<{ className?: string }>;
  link?: { href: string; label: string };
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'privacy-1',
    number: '01',
    title: 'Information We Collect',
    statement:
      'We may collect your name, email address, phone number, delivery address, and payment details when you place an order.',
    detail:
      'Only information necessary for accurate order fulfilment, courier notifications, statutory tax invoicing, and customer support is requested.',
    icon: Database,
  },
  {
    id: 'privacy-2',
    number: '02',
    title: 'How We Use Your Information',
    statement: 'Your information is used to:',
    bullets: [
      'Process and deliver orders',
      'Provide customer support',
      'Improve our products and services',
      'Send updates and promotional offers (optional)',
    ],
    detail:
      'We never sell, rent, or lease customer personal data to unauthorized third-party marketing brokers.',
    icon: UserCheck,
  },
  {
    id: 'privacy-3',
    number: '03',
    title: 'Data Protection',
    statement:
      'We implement security measures to protect your personal information from unauthorized access.',
    detail:
      'Access to customer order records is restricted to authorized fulfilment and support personnel in accordance with Indian data protection practices.',
    icon: ShieldCheck,
  },
  {
    id: 'privacy-4',
    number: '04',
    title: 'Payment Information',
    statement:
      'Payment transactions are processed securely through trusted payment providers. We do not store complete payment details.',
    detail:
      'Sensitive card numbers, CVVs, and UPI credentials are handled directly by encrypted, PCI-DSS compliant payment gateways and are never stored on Nutri Elan servers.',
    icon: CreditCard,
  },
  {
    id: 'privacy-5',
    number: '05',
    title: 'Cookies',
    statement:
      'Our website may use cookies to improve browsing experience and website performance.',
    detail:
      'Essential cookies help remember your cart items, preferences, and smooth page navigation across visits.',
    icon: Cookie,
  },
  {
    id: 'privacy-6',
    number: '06',
    title: 'Third-Party Services',
    statement:
      'We may work with shipping and payment partners to complete your orders securely.',
    detail:
      'Delivery and payment partners receive only the specific details required to process your payment and deliver your Nutri Elan packs safely.',
    icon: Share2,
  },
  {
    id: 'privacy-7',
    number: '07',
    title: 'Marketing Communications',
    statement: 'You can opt out of promotional emails or messages at any time.',
    detail:
      'Transactional order confirmations and shipping alerts remain active only for orders you place, while optional promotional updates can be paused whenever you wish.',
    icon: BellOff,
  },
  {
    id: 'privacy-8',
    number: '08',
    title: 'Policy Updates',
    statement:
      'Nutri Elan may update this Privacy Policy when needed. Changes will be reflected on this page.',
    detail:
      'We encourage families to review this page periodically to stay informed about how we safeguard your data.',
    icon: RefreshCw,
  },
  {
    id: 'privacy-9',
    number: '09',
    title: 'Contact Us',
    statement:
      'For privacy-related questions, please contact our support team through our Contact Us page.',
    detail:
      'You may also email nutrielanfoods@gmail.com or call +91 99723 87879 for data access, correction, or opt-out requests.',
    icon: Headphones,
    link: { href: '/contact', label: 'Visit Contact Us Page' },
  },
];

const POLICY_NAV = [
  { href: '/terms', label: 'Terms & Conditions', active: false },
  { href: '/privacy', label: 'Privacy Policy', active: true },
  { href: '/shipping', label: 'Return & Refund Policy', active: false },
  { href: '/faqs', label: 'FAQs', active: false },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Nutri Elan Foods</title>
        <meta
          name="description"
          content="At Nutri Elan, we value your privacy and are committed to protecting your personal information. Read how we collect, use, and safeguard customer data."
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
              <span className="text-white font-bold">Privacy Policy</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Privacy <span className="font-serif italic font-semibold text-[#FEF4DF]">Policy</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              At Nutri Elan, we value your privacy and are committed to protecting your personal
              information at every step of your family&apos;s shopping experience.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Lock className="w-3.5 h-3.5 text-[#A3D1C2]" />
                Encrypted Payment Partners
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FEF4DF]" />
                Zero Data Selling
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <BellOff className="w-3.5 h-3.5 text-[#A3D1C2]" />
                Opt-Out Anytime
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

        {/* 2. Two-Column Editorial Privacy Reader */}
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
                    {PRIVACY_SECTIONS.map((sec) => (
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
                  </ul>
                </div>

                {/* Direct Support Card */}
                <div className="bg-gradient-to-br from-[#E6F6F0] to-[#EAF5FD] rounded-[1.75rem] border border-[#0C458F]/15 p-6 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                      Privacy Support Desk
                    </span>
                    <h3 className="mt-1 font-sans text-lg font-extrabold text-[#0F223D]">
                      Your family&apos;s data stays safe
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                      Want to update your contact preferences or ask a privacy question? Reach our
                      Bengaluru support desk directly.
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
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-colors shadow-sm"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </aside>

              {/* Right Column: Main Privacy Commitments */}
              <div className="lg:col-span-8 space-y-6">
                {/* 3-Pillar Visual Promise Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-[#E6F6F0] border border-[#A3D1C2]/60 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#176440]">
                      Payments
                    </span>
                    <p className="text-sm font-extrabold text-[#0F223D]">No Stored Cards</p>
                    <p className="text-xs text-[#2D415B]">
                      Processed via trusted payment providers only.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#E3F1FC] border border-[#0C458F]/15 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                      Data Respect
                    </span>
                    <p className="text-sm font-extrabold text-[#0F223D]">Never Sold</p>
                    <p className="text-xs text-[#2D415B]">
                      Used strictly for orders, delivery, and support.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#FEF4DF] border border-[#F7D081]/60 p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#9A6310]">
                      Your Choice
                    </span>
                    <p className="text-sm font-extrabold text-[#0F223D]">Opt-Out Anytime</p>
                    <p className="text-xs text-[#2D415B]">
                      Promotional offers are always optional.
                    </p>
                  </div>
                </div>

                {/* Official Intro Card */}
                <div className="bg-[#F2F8FD] rounded-[2rem] border border-[#0C458F]/15 p-7 sm:p-8">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] border border-[#0C458F]/15 mb-3">
                    Customer Privacy Commitment
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                    Privacy Policy
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2D415B] leading-relaxed">
                    At Nutri Elan, we value your privacy and are committed to protecting your
                    personal information.{' '}
                    <strong className="font-bold text-[#0F223D]">
                      Nutri Elan Foods Private Limited
                    </strong>{' '}
                    handles customer information responsibly in line with the Information
                    Technology Act, 2000 and applicable Indian data protection standards.
                  </p>
                </div>

                {/* 9 Structured Clauses */}
                <div className="space-y-4">
                  {PRIVACY_SECTIONS.map((sec, index) => {
                    const Icon = sec.icon;
                    return (
                      <motion.article
                        key={sec.id}
                        id={sec.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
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
                            <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#0F223D]">
                              {index + 1}. {sec.title}
                            </h3>
                            <p className="text-sm sm:text-base font-semibold text-[#1B3354] leading-relaxed">
                              {sec.statement}
                            </p>

                            {sec.bullets && (
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                                {sec.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F2F8FD] border border-[#0C458F]/10 text-xs sm:text-sm font-semibold text-[#0F223D]"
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

                {/* Grievance & Contact Assurance Banner */}
                <div className="bg-gradient-to-r from-[#0C458F] to-[#0A2652] text-white rounded-[1.75rem] p-7 sm:p-8 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#A3D1C2]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Privacy &amp; Grievance Contact
                      </span>
                      <h3 className="font-sans text-lg sm:text-xl font-extrabold text-white">
                        Nutri Elan Foods Private Limited
                      </h3>
                      <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed max-w-2xl">
                        #3/23, 6th A Cross, BSK 1st Stage, Bengaluru, Karnataka – 560050 · Email:{' '}
                        <a
                          href="mailto:nutrielanfoods@gmail.com"
                          className="underline font-semibold text-[#FEF4DF]"
                        >
                          nutrielanfoods@gmail.com
                        </a>{' '}
                        · Phone: +91 99723 87879.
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
