import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { Logo } from '../../components/layout/Logo';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  Bell,
  FileText,
  BarChart3,
  Package,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
        setLoading(false);
        return;
      }
      const next =
        typeof router.query.next === 'string' && router.query.next.startsWith('/admin')
          ? router.query.next
          : '/admin';
      router.replace(next);
    } catch {
      setError('Network issue signing in. Please try again.');
      setLoading(false);
    }
  };

  const fillDefaultFounder = () => {
    setEmail('admin@nutrielan.com');
    setPassword('NutriElan@2026');
    setError(null);
  };

  return (
    <>
      <Head>
        <title>Founder Sign In | Nutri Elan Foods Operations</title>
      </Head>

      <div className="min-h-screen bg-[#07172E] relative overflow-hidden flex items-center justify-center p-4 sm:p-8">
        {/* Atmospheric Radial Glows */}
        <div
          className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full blur-[130px] pointer-events-none opacity-45"
          style={{ background: 'radial-gradient(circle, #1E7BE0 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none opacity-35"
          style={{ background: 'radial-gradient(circle, #2E9E52 0%, transparent 70%)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl rounded-[2.25rem] bg-white shadow-[0_40px_110px_-20px_rgba(3,12,28,0.65)] ring-1 ring-white/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left 6 Cols: Signature Royal Navy Brand Showcase Panel */}
          <div className="lg:col-span-6 relative bg-gradient-to-br from-[#0A254D] via-[#103D7A] to-[#1565C0] text-white p-8 sm:p-10 flex flex-col justify-between gap-8 overflow-hidden">
            <div
              className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #82C1FA 0%, transparent 70%)' }}
            />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-md"
                >
                  <Logo size="sm" />
                </Link>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#FEF4DF]">
                  Founder Desk
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A8D4FC] font-bold">
                  Nutri Elan Foods · Bengaluru
                </p>
                <h1 className="editorial-display text-3xl sm:text-4xl text-white leading-[1.1]">
                  Your kitchen &amp; store,{' '}
                  <span className="italic font-normal text-[#FEF4DF]">in one calm view.</span>
                </h1>
                <p className="text-xs sm:text-sm text-[#D6EBFE] leading-relaxed max-w-md">
                  Manage Shiprocket dispatches, print GST tax invoices, monitor low-stock &amp;
                  batch expiry alerts, and publish new powder health drink mixes in real time.
                </p>
              </div>

              {/* Studio Product Showcase Card */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/20 shadow-xl">
                <Image
                  src="/products/studio/nutri-elan-lineup.webp"
                  alt="Nutri Elan Foods signature millet snacks and ragi mix lineup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C3A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-medium text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                    <span>Live Storefront Sync Active</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#FEF4DF] bg-black/35 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    0% Maida · FSSAI
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Capability Highlights */}
            <div className="relative z-10 grid grid-cols-2 gap-2.5 text-[11px] text-[#E3F2FD]">
              {[
                { icon: Bell, text: 'Low-Stock & Expiry Alerts' },
                { icon: FileText, text: '1-Click GST Tax Invoices' },
                { icon: Package, text: 'Health Mix Catalog Sync' },
                { icon: BarChart3, text: 'Monthly GST CSV Reports' },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.text}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#FEF4DF] flex-shrink-0" />
                    <span className="truncate font-medium">{feat.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 6 Cols: Clean Executive Sign-In Form */}
          <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-center bg-gradient-to-b from-white to-[#F9FCFF]">
            <div className="max-w-md w-full mx-auto space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF5FE] text-[#1565C0] text-[10px] font-mono font-bold uppercase tracking-[0.18em]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                  <span>Encrypted Founder Portal</span>
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0E2A47] mt-3">
                  Welcome back
                </h2>
                <p className="text-xs sm:text-sm text-[#557494] mt-1">
                  Sign in with your Nutri Elan Foods founder credentials to access operations.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#4A647E] mb-1.5"
                  >
                    Admin Email
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-[#6B85A0] group-focus-within:text-[#1565C0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@nutrielan.com"
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5FAFF] border border-[#CBE4FC] focus:bg-white focus:border-[#1565C0] focus:ring-4 focus:ring-[#1565C0]/10 text-sm font-semibold text-[#0E2A47] placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#4A647E] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="w-4 h-4 text-[#6B85A0] group-focus-within:text-[#1565C0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="admin-password"
                      type={showPw ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter founder password"
                      className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-[#F5FAFF] border border-[#CBE4FC] focus:bg-white focus:border-[#1565C0] focus:ring-4 focus:ring-[#1565C0]/10 text-sm font-semibold text-[#0E2A47] placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#557494] hover:text-[#1565C0] hover:bg-[#EBF5FE] transition-colors"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-[#B42318] bg-[#FFF5F5] border border-[#FECACA] px-4 py-2.5 rounded-xl">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shimmer w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#0E3F8A] via-[#1565C0] to-[#2680E4] hover:from-[#0A2F6A] hover:to-[#1565C0] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-[0_16px_34px_-10px_rgba(21,101,192,0.55)] transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <span>{loading ? 'Signing In...' : 'Enter Operations Portal'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Fill Helper + Return Link */}
              <div className="pt-4 border-t border-[#E6F2FC] space-y-3">
                <button
                  type="button"
                  onClick={fillDefaultFounder}
                  className="w-full py-2.5 px-4 rounded-2xl bg-[#FFFDF4] hover:bg-[#FEF4DF] border border-[#F1DDA8] text-[#7A4E0B] text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C77E12]" />
                  <span>Quick-Fill Default Founder Credentials</span>
                </button>
                <div className="flex items-center justify-between text-[11px] text-[#557494]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#2E9E52]" />
                    <span>Signed HttpOnly Session</span>
                  </span>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1 font-bold text-[#1565C0] hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Storefront</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
