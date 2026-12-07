import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { useStorefront } from '../context/StorefrontContext';
import { PRODUCTS } from '../data/products';
import {
  validateFullName,
  validateEmail,
  validateIndianPhone,
  validateMessage,
} from '../utils/validation';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Truck,
  Leaf,
} from 'lucide-react';

const INQUIRY_TOPICS = [
  'General Inquiry',
  'Order Support',
  'Ingredients & Nutrition',
  'Bulk & School Packs',
] as const;

export default function ContactPage() {
  const { settings } = useStorefront();
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry' as string,
    message: '',
  });

  const v = {
    name: validateFullName(formData.name),
    email: validateEmail(formData.email),
    phone: validateIndianPhone(formData.phone, true),
    message: validateMessage(formData.message),
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    if (!v.name.valid || !v.email.valid || !v.phone.valid || !v.message.valid) {
      setFormError(
        v.name.error ||
          v.email.error ||
          v.phone.error ||
          v.message.error ||
          'Please check the highlighted fields before sending.'
      );
      return;
    }
    setFormError(null);
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    }).catch(() => {});
    setSubmitted(true);
  };

  const waDigits = (settings.whatsappNumber || '919972387879').replace(/\D/g, '');
  const telHref = settings.supportPhone.replace(/[^\d+]/g, '');

  const whatsappPrefillUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hi ${settings.companyName}! My name is ${formData.name || 'a parent'} (${formData.subject}). ${formData.message}`
  )}`;

  const mailtoPrefillUrl = `mailto:${settings.supportEmail}?subject=${encodeURIComponent(
    `[${settings.companyName} Website] ${formData.subject} — ${formData.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\n\nMessage:\n${formData.message}`
  )}`;

  const packTints = [
    'bg-[#FEF5E3] border-[#F7D081]/60',
    'bg-[#E6F6F0] border-[#A3D1C2]/60',
    'bg-[#FFFFFF] border-[#0C458F]/15',
    'bg-[#E3F1FC] border-[#0C458F]/15',
  ];

  return (
    <>
      <Head>
        <title>Contact Us | Nutri Elan — Healthy Millet &amp; Ragi Snacks</title>
        <meta
          name="description"
          content="Reach Nutri Elan Foods in Bengaluru at +91 99723 87879 or nutrielanfoods@gmail.com for product questions, order support, allergens, or bulk school packs."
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
              <span className="text-white font-bold">Contact Us</span>
            </nav>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Contact <span className="font-serif italic font-semibold text-[#FEF4DF]">Us</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#DCEBFA] max-w-2xl mx-auto leading-relaxed">
              We&apos;re here to assist you — reach out anytime for ingredient guidance, feeding
              stage queries, order support, or school &amp; bulk packs.
            </p>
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

        {/* 2. Three Crisp Cobalt-Bordered Contact Info Cards (echoing nutrielan.com's iconic 3-card strip) */}
        <section className="py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Phone & WhatsApp */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="group bg-white rounded-[1.75rem] border border-[#0C458F]/20 hover:border-[#0C458F]/45 p-7 text-center shadow-sm hover:shadow-[0_22px_50px_-24px_rgba(12,69,143,0.3)] transition-all duration-300 flex flex-col items-center justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#0C458F] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(12,69,143,0.6)] group-hover:scale-105 transition-transform mb-5">
                  <Phone className="w-6 h-6" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#4A5B72] block">
                    Call or WhatsApp
                  </span>
                  <a
                    href={`tel:${telHref}`}
                    className="block text-lg font-extrabold text-[#0F223D] hover:text-[#0C458F] transition-colors"
                  >
                    {settings.supportPhone}
                  </a>
                  <p className="text-xs font-medium text-[#4A5B72]">
                    Official Customer Support Desk
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0C458F]/10 w-full flex flex-col items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#4A5B72]">
                    <Clock className="w-3.5 h-3.5 text-[#0C458F]" />
                    {settings.businessHours || 'Mon – Sat · 9:30 AM – 6:30 PM IST'}
                  </span>
                  <a
                    href={`https://wa.me/${waDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6F6F0] text-[#176440] text-[11px] font-bold hover:bg-[#2E9E52] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Support</span>
                  </a>
                </div>
              </motion.div>

              {/* Card 2: Email */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="group bg-white rounded-[1.75rem] border border-[#0C458F]/20 hover:border-[#0C458F]/45 p-7 text-center shadow-sm hover:shadow-[0_22px_50px_-24px_rgba(12,69,143,0.3)] transition-all duration-300 flex flex-col items-center justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#0C458F] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(12,69,143,0.6)] group-hover:scale-105 transition-transform mb-5">
                  <Mail className="w-6 h-6" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#4A5B72] block">
                    Email Our Desk
                  </span>
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="block text-base sm:text-lg font-extrabold text-[#0F223D] hover:text-[#0C458F] transition-colors break-all"
                  >
                    {settings.supportEmail}
                  </a>
                  <p className="text-xs text-[#4A5B72]">
                    Orders, Nutrition &amp; Retail Partnerships
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0C458F]/10 w-full flex flex-col items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#4A5B72]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                    Typical reply within 24 hours
                  </span>
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E3F1FC] text-[#0C458F] text-[11px] font-bold hover:bg-[#0C458F] hover:text-white transition-colors"
                  >
                    <span>Write an Email</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>

              {/* Card 3: Location */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="group bg-white rounded-[1.75rem] border border-[#0C458F]/20 hover:border-[#0C458F]/45 p-7 text-center shadow-sm hover:shadow-[0_22px_50px_-24px_rgba(12,69,143,0.3)] transition-all duration-300 flex flex-col items-center justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#0C458F] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(12,69,143,0.6)] group-hover:scale-105 transition-transform mb-5">
                  <MapPin className="w-6 h-6" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#4A5B72] block">
                    Bengaluru Studio
                  </span>
                  <p className="text-base font-extrabold text-[#0F223D]">
                    {settings.companyName}
                  </p>
                  <p className="text-xs text-[#4A5B72] leading-relaxed max-w-xs mx-auto">
                    {settings.streetAddress}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0C458F]/10 w-full flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF4DF] text-[#0F223D] text-[10px] font-mono font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                    FSSAI: {settings.fssaiManufacturing} · {settings.fssaiMarketing}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Signature Soft-Tinted Split Contact Band (Warm Family Care Pedestal + Elevated White Form Card) */}
        <section className="relative py-16 sm:py-24 bg-gradient-to-br from-[#EAF5FD] via-[#F6FAFE] to-[#FEF4DF]/60 border-y border-[#0C458F]/10 overflow-hidden">
          {/* Subtle Ambient Glows */}
          <div
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full pointer-events-none opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(circle, #DEEEFB 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 right-0 w-[420px] h-[420px] rounded-full pointer-events-none opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C9E7DD 0%, transparent 70%)' }}
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Warm Two-Mothers Care Showcase & Official 4-Pack Display */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0C458F]/15 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#0C458F] shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
                    <span>Always Here for Families</span>
                  </span>

                  <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#0F223D] leading-[1.1]">
                    A mother&apos;s care in{' '}
                    <span className="text-[#0C458F] font-serif italic font-semibold">
                      every reply.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-[#4A5B72] leading-relaxed">
                    Whether you&apos;re choosing your little one&apos;s first millet snack,
                    checking allergens, tracking an order, or planning healthy school tiffin
                    packs, our Bengaluru team is happy to help personally.
                  </p>
                </div>

                {/* Sunlit Pedestal of ONLY Official Transparent Pack PNGs */}
                <div className="bg-white/90 rounded-[2rem] border border-[#0C458F]/15 p-5 sm:p-6 shadow-[0_20px_50px_-28px_rgba(12,69,143,0.28)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#0C458F]">
                      Our 4 Wholesome Packs
                    </span>
                    <Link
                      href="/shop"
                      className="text-xs font-bold text-[#0C458F] hover:text-[#083269] inline-flex items-center gap-1"
                    >
                      <span>View Shop</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3.5">
                    {PRODUCTS.map((product, idx) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className={`group rounded-2xl border p-3.5 flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${packTints[idx % packTints.length]}`}
                      >
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 shadow-xs">
                          <Image
                            src={product.primaryImage}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#0F223D] group-hover:text-[#0C458F] leading-tight line-clamp-2 transition-colors">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[11px] font-mono font-bold text-[#0C458F]">
                            ₹{product.mrp} · {product.netQty}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#0C458F]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4A5B72]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F223D]">
                      <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
                      <span>100% Honest Labels · 0% Maida</span>
                    </span>
                    <span className="font-mono text-[#0C458F] font-semibold">
                      Nutri Elan Foods
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Elevated Crisp White Contact Form Card (exact nutrielan.com layout enhanced 20x) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6"
              >
                <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-[#0C458F]/15 shadow-[0_28px_70px_-28px_rgba(12,69,143,0.32)]">
                  <div className="mb-6">
                    <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                      Contact Us
                    </h2>
                    <p className="mt-1.5 text-sm text-[#4A5B72]">
                      We&apos;re here to assist you—reach out anytime!
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-7 text-center bg-[#F2F8FD] rounded-3xl border border-[#0C458F]/15 space-y-4">
                      <div className="w-14 h-14 rounded-full bg-[#E6F6F0] text-[#2E9E52] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-sans text-2xl font-extrabold text-[#0F223D]">
                          Thank you, {formData.name || 'Friend'}!
                        </h3>
                        <p className="text-sm text-[#4A5B72] max-w-sm mx-auto leading-relaxed">
                          Your <span className="font-semibold text-[#0C458F]">{formData.subject}</span>{' '}
                          message is ready. Our Bengaluru team typically responds within 24 hours.
                        </p>
                      </div>

                      {/* Direct instant-send options so the message can also go straight to WhatsApp or Email */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <a
                          href={whatsappPrefillUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold transition-colors shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Also Send via WhatsApp</span>
                        </a>
                        <a
                          href={mailtoPrefillUrl}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0C458F] hover:bg-[#083269] text-white text-xs font-bold transition-colors shadow-sm"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Open in Email</span>
                        </a>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setFormData({
                              name: '',
                              email: '',
                              phone: '',
                              subject: 'General Inquiry',
                              message: '',
                            });
                          }}
                          className="text-xs font-bold text-[#0C458F] hover:underline"
                        >
                          Send another message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      {/* Quick Topic Selector Pills */}
                      <div>
                        <span className="block text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#4A5B72] mb-2">
                          How can we help?
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {INQUIRY_TOPICS.map((topic) => {
                            const active = formData.subject === topic;
                            return (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => setFormData({ ...formData, subject: topic })}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                                  active
                                    ? 'bg-[#1565C0] text-white shadow-sm'
                                    : 'bg-[#F2F8FD] text-[#0E2A47] border border-[#CBE4FC] hover:border-[#1565C0] hover:text-[#1565C0]'
                                }`}
                              >
                                {topic}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-[#0E2A47] mb-1.5"
                        >
                          Name <span className="text-[#1565C0]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            setFormError(null);
                          }}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border text-sm text-[#0E2A47] placeholder:text-[#4A5B72]/60 focus:bg-white focus:ring-2 focus:outline-none transition-all ${
                            touched.name && !v.name.valid
                              ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                              : v.name.valid
                              ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                              : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                          }`}
                        />
                        {touched.name && !v.name.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                            {v.name.error}
                          </p>
                        )}
                      </div>

                      {/* Email & Optional Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-bold text-[#0E2A47] mb-1.5"
                          >
                            Email <span className="text-[#1565C0]">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={formData.email}
                            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              setFormError(null);
                            }}
                            placeholder="you@example.com"
                            className={`w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border text-sm text-[#0E2A47] placeholder:text-[#4A5B72]/60 focus:bg-white focus:ring-2 focus:outline-none transition-all ${
                              touched.email && !v.email.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : v.email.valid
                                ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          {touched.email && !v.email.valid && (
                            <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                              {v.email.error}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-bold text-[#0E2A47] mb-1.5"
                          >
                            Phone <span className="text-[#4A5B72] font-normal">(Optional)</span>
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={formData.phone}
                            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                            onChange={(e) => {
                              setFormData({ ...formData, phone: e.target.value });
                              setFormError(null);
                            }}
                            placeholder="+91 98765 43210"
                            className={`w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border text-sm text-[#0E2A47] placeholder:text-[#4A5B72]/60 focus:bg-white focus:ring-2 focus:outline-none transition-all ${
                              touched.phone && !v.phone.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : formData.phone && v.phone.valid
                                ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          {touched.phone && !v.phone.valid && (
                            <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                              {v.phone.error}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-bold text-[#0E2A47]"
                          >
                            Message <span className="text-[#1565C0]">*</span>
                          </label>
                          <span className="font-mono text-[10px] text-[#557494]">
                            {formData.message.trim().length} chars (min 10)
                          </span>
                        </div>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={formData.message}
                          onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                          onChange={(e) => {
                            setFormData({ ...formData, message: e.target.value });
                            setFormError(null);
                          }}
                          placeholder="Tell us how we can help your family today..."
                          className={`w-full px-4 py-3 rounded-xl bg-[#FAFCFF] border text-sm text-[#0E2A47] placeholder:text-[#4A5B72]/60 focus:bg-white focus:ring-2 focus:outline-none transition-all resize-y ${
                            touched.message && !v.message.valid
                              ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                              : v.message.valid
                              ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                              : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                          }`}
                        />
                        {touched.message && !v.message.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1">
                            {v.message.error}
                          </p>
                        )}
                      </div>

                      {formError && (
                        <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-4 py-2.5 rounded-xl">
                          {formError}
                        </p>
                      )}

                      {/* Luminous Sky-Cerulean SEND CTA */}
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full transition-all flex items-center justify-center gap-2.5 shadow-[0_14px_30px_-10px_rgba(21,101,192,0.5)] hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Quick Self-Service Help Strip */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0C458F]">
                Quick Answers
              </span>
              <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-extrabold text-[#0F223D]">
                Looking for something{' '}
                <span className="text-[#0C458F] font-serif italic font-semibold">specific?</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                href="/faqs"
                className="group bg-white rounded-2xl border border-[#0C458F]/15 hover:border-[#0C458F]/40 p-6 flex items-start gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E3F1FC] text-[#0C458F] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-sm text-[#0F223D] group-hover:text-[#0C458F] transition-colors">
                    Frequently Asked Questions
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                    Age suitability, shelf life, storage tips, and everyday nutrition answers.
                  </p>
                </div>
              </Link>

              <Link
                href="/shipping"
                className="group bg-white rounded-2xl border border-[#0C458F]/15 hover:border-[#0C458F]/40 p-6 flex items-start gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E6F6F0] text-[#176440] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-sm text-[#0F223D] group-hover:text-[#0C458F] transition-colors">
                    Shipping &amp; Returns
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                    Dispatched in 3–4 days with Shiprocket PIN-code delivery &amp; 48-hr support.
                  </p>
                </div>
              </Link>

              <Link
                href="/shop"
                className="group bg-white rounded-2xl border border-[#0C458F]/15 hover:border-[#0C458F]/40 p-6 flex items-start gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FEF4DF] text-[#0F223D] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0C458F] group-hover:text-white transition-colors">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-sm text-[#0F223D] group-hover:text-[#0C458F] transition-colors">
                    Explore All Products
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5B72] leading-relaxed">
                    Click any pack to view full verbatim ingredients, allergens, and macros.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
