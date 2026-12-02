import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import {
  ChevronRight,
  FileText,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  AlertCircle,
  Tag,
  Copyright,
  Lock,
  RefreshCw,
  Headphones,
  ShieldCheck,
  Scale,
  ArrowRight,
  Phone,
  Mail,
} from 'lucide-react';

interface Clause {
  id: string;
  number: string;
  title: string;
  statement: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  link?: { href: string; label: string };
}

const CLAUSES: Clause[] = [
  {
    id: 'clause-1',
    number: '01',
    title: 'Product Information',
    statement:
      'We aim to provide accurate product descriptions, images, and pricing. Minor variations may occur.',
    detail:
      'All net weights, ingredient lists, and nutritional values published on our website reflect actual laboratory-tested declarations printed on Nutri Elan packaging.',
    icon: Package,
    link: { href: '/ingredients', label: 'Inspect Full Ingredient Labels' },
  },
  {
    id: 'clause-2',
    number: '02',
    title: 'Orders & Payments',
    statement: 'Orders are confirmed only after successful payment completion.',
    detail:
      'Once your payment is processed, you will receive an order summary confirming your selected Nutri Elan packs and shipping details.',
    icon: CreditCard,
  },
  {
    id: 'clause-3',
    number: '03',
    title: 'Shipping & Delivery',
    statement: 'Delivery timelines may vary depending on location and external factors.',
    detail:
      'We dispatch fresh batches from Bengaluru across India via trusted courier partners. Free shipping applies on eligible orders above ₹499.',
    icon: Truck,
    link: { href: '/shipping', label: 'View Shipping & Delivery Policy' },
  },
  {
    id: 'clause-4',
    number: '04',
    title: 'Returns & Refunds',
    statement: 'Damaged or incorrect products can be reported within the specified return period.',
    detail:
      'If a pack arrives damaged, tampered, or different from your order, please reach out to our customer care team with your order reference and pack photos for prompt assistance.',
    icon: RotateCcw,
    link: { href: '/shipping', label: 'Read Return & Refund Guidelines' },
  },
  {
    id: 'clause-5',
    number: '05',
    title: 'Product Usage',
    statement: 'Please check ingredients before consumption if you have food allergies.',
    detail:
      'Nutri Elan snacks are crafted in facilities that handle tree nuts (almonds, cashews, walnuts), peanuts, and dairy (pure ghee). Always review allergen notes on the pack before serving.',
    icon: AlertCircle,
    link: { href: '/ingredients', label: 'Check Allergen Information' },
  },
  {
    id: 'clause-6',
    number: '06',
    title: 'Pricing Policy',
    statement: 'Product prices may change without prior notice.',
    detail:
      'All listed prices represent Maximum Retail Price (MRP) inclusive of applicable Goods and Services Taxes (GST). Promotional offers or coupon codes apply only during their active window.',
    icon: Tag,
  },
  {
    id: 'clause-7',
    number: '07',
    title: 'Intellectual Property',
    statement:
      'All website content, images, logos, and designs belong to Nutri Elan and cannot be copied without permission.',
    detail:
      'This includes product photography, packaging artwork, brand films, copywriting, and trademarks owned by Nutri Elan Foods Private Limited.',
    icon: Copyright,
  },
  {
    id: 'clause-8',
    number: '08',
    title: 'Privacy',
    statement:
      'Customer information is kept secure and used only for order processing and service improvement.',
    detail:
      'We respect your family’s privacy and never sell personal contact or order details to unauthorized third parties.',
    icon: Lock,
    link: { href: '/privacy', label: 'Read Full Privacy Policy' },
  },
  {
    id: 'clause-9',
    number: '09',
    title: 'Changes to Terms',
    statement: 'Nutri Elan reserves the right to update these terms at any time.',
    detail:
      'Any revisions take effect once published on this page. Continued use of our website indicates acceptance of the updated terms.',
    icon: RefreshCw,
  },
  {
    id: 'clause-10',
    number: '10',
    title: 'Contact Us',
    statement:
      'For questions regarding these Terms & Conditions, please contact our support team.',
    detail:
      'Reach Nutri Elan Foods Private Limited at +91 99723 87879 or email nutrielanfoods@gmail.com (Mon – Sat, 9:30 AM to 6:30 PM IST).',
    icon: Headphones,
    link: { href: '/contact', label: 'Go to Contact Us' },
  },
];

const POLICY_NAV = [
  { href: '/terms', label: 'Terms & Conditions', active: true },
  { href: '/privacy', label: 'Privacy Policy', active: false },
  { href: '/shipping', label: 'Return & Refund Policy', active: false },
  { href: '/faqs', label: 'FAQs', active: false },
];

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms &amp; Conditions | Nutri Elan Foods</title>
        <meta
          name="description"
          content="Read Nutri Elan Foods Terms & Conditions covering product information, orders & payments, shipping, returns, food allergy guidance, pricing, and privacy."
        />
      </Head>

      <Header />

      <main id="main-content" className="bg-transparent min-h-screen">
        {/* 1. Signature Royal Cobalt Page Hero Banner (matching nutrielan.com enhanced 20x) */}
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
              <span className="text-white font-bold">Terms and Conditions</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Terms <span className="font-serif italic font-semibold text-[#FEF4DF]">&amp; Conditions</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              Welcome to Nutri Elan. By using our website, you agree to the following transparent
              terms and conditions governing every order and interaction.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A3D1C2]" />
                Nutri Elan Foods Pvt. Ltd.
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <FileText className="w-3.5 h-3.5 text-[#FEF4DF]" />
                10 Clear Clauses
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono text-[#E3F1FC]">
                <Scale className="w-3.5 h-3.5 text-[#A3D1C2]" />
                Bengaluru, Karnataka Jurisdiction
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

        {/* 2. Two-Column Editorial Legal Reader */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Sticky Sidebar: Policy Switcher + Clause Jump Index + Support */}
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

                {/* Clause Jump Index */}
                <div className="hidden lg:block bg-white rounded-[1.75rem] border border-[#0C458F]/15 p-6 shadow-xs">
                  <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] mb-4">
                    On This Page
                  </h2>
                  <ul className="space-y-1">
                    {CLAUSES.map((clause) => (
                      <li key={clause.id}>
                        <a
                          href={`#${clause.id}`}
                          className="group flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#4A5B72] hover:bg-[#F2F8FD] hover:text-[#0C458F] transition-colors"
                        >
                          <span className="font-mono text-[10px] font-bold text-[#0C458F]/70 group-hover:text-[#0C458F]">
                            {clause.number}
                          </span>
                          <span className="truncate">{clause.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Support Card */}
                <div className="bg-gradient-to-br from-[#EAF5FD] to-[#FEF4DF]/70 rounded-[1.75rem] border border-[#0C458F]/15 p-6 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F]">
                      Need Clarification?
                    </span>
                    <h3 className="mt-1 font-sans text-lg font-extrabold text-[#0F223D]">
                      Talk to our Bengaluru team
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                      Have a question about an order, allergen, or policy term? We&apos;re glad to
                      help.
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
                    <span>Contact Support</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </aside>

              {/* Right Column: Main Structured Clauses */}
              <div className="lg:col-span-8 space-y-6">
                {/* Intro Header Card */}
                <div className="bg-[#F2F8FD] rounded-[2rem] border border-[#0C458F]/15 p-7 sm:p-8">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] border border-[#0C458F]/15 mb-3">
                    Official Store Terms
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                    Terms &amp; Conditions
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2D415B] leading-relaxed">
                    Welcome to Nutri Elan. By using our website, you agree to the following terms
                    and conditions. These terms govern purchases and use of Nutri Elan food
                    products marketed by{' '}
                    <strong className="font-bold text-[#0F223D]">
                      Nutri Elan Foods Private Limited
                    </strong>
                    , Bengaluru.
                  </p>
                </div>

                {/* 10 Numbered Clause Cards */}
                <div className="space-y-4">
                  {CLAUSES.map((clause, index) => {
                    const Icon = clause.icon;
                    return (
                      <motion.article
                        key={clause.id}
                        id={clause.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
                        className="scroll-mt-32 bg-white rounded-[1.5rem] border border-[#0C458F]/15 hover:border-[#0C458F]/35 p-6 sm:p-7 shadow-xs hover:shadow-[0_18px_40px_-24px_rgba(12,69,143,0.25)] transition-all"
                      >
                        <div className="flex items-start gap-4 sm:gap-5">
                          {/* Numbered Royal Cobalt Badge */}
                          <div className="flex flex-col items-center gap-2 flex-shrink-0">
                            <div className="w-11 h-11 rounded-2xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center border border-[#0C458F]/15">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#0C458F]/70">
                              {clause.number}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1 space-y-2">
                            <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#0F223D]">
                              {index + 1}. {clause.title}
                            </h3>
                            <p className="text-sm sm:text-base font-semibold text-[#1B3354] leading-relaxed">
                              {clause.statement}
                            </p>
                            <p className="text-xs sm:text-sm text-[#4A5B72] leading-relaxed">
                              {clause.detail}
                            </p>

                            {clause.link && (
                              <div className="pt-1.5">
                                <Link
                                  href={clause.link.href}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C458F] hover:text-[#083269] transition-colors"
                                >
                                  <span>{clause.link.label}</span>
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

                {/* Governing Law & Regulatory Compliance Note */}
                <div className="bg-gradient-to-r from-[#0C458F] to-[#0A2652] text-white rounded-[1.75rem] p-7 sm:p-8 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#A3D1C2]">
                        <Scale className="w-3.5 h-3.5" />
                        Governing Law &amp; FSSAI Compliance
                      </span>
                      <h3 className="font-sans text-lg sm:text-xl font-extrabold text-white">
                        Jurisdiction: Bengaluru, Karnataka, India
                      </h3>
                      <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed max-w-2xl">
                        Any disputes arising from purchases or use of this website shall be subject
                        to the exclusive jurisdiction of the competent courts in Bengaluru,
                        Karnataka. Marketing FSSAI Lic: 11225334001585 · Manufacturing FSSAI Lic:
                        11224999000111.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#0C458F] hover:bg-[#FEF4DF] text-xs font-extrabold transition-colors shadow-sm"
                    >
                      <span>Shop Wholesome Snacks</span>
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
