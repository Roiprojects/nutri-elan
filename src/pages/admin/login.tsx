import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '../../components/layout/Logo';
import {
  InteractiveLoginMascot,
  MascotField,
  MascotMood,
} from '../../components/auth/InteractiveLoginMascot';
import { InteractiveBrandStage } from '../../components/auth/InteractiveBrandStage';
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
  Check,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<MascotField>('idle');
  const [mood, setMood] = useState<MascotMood>('neutral');
  const [shakeCount, setShakeCount] = useState(0);
  const [autoFilling, setAutoFilling] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const triggerError = (msg: string) => {
    setError(msg);
    setMood('error');
    setShakeCount((c) => c + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      triggerError('Please enter both your admin email and password.');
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
        triggerError(data.error || 'Invalid credentials.');
        setLoading(false);
        return;
      }

      setMood('success');
      setFocusedField('idle');
      const next =
        typeof router.query.next === 'string' && router.query.next.startsWith('/admin')
          ? router.query.next
          : '/admin';
      const t = setTimeout(() => {
        router.replace(next);
      }, 650);
      timersRef.current.push(t);
    } catch {
      triggerError('Network issue signing in. Please try again.');
      setLoading(false);
    }
  };

  // Playful live typewriter quick-fill so the founder sees the mascot track & cover eyes!
  const fillDefaultFounder = () => {
    if (autoFilling) return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setAutoFilling(true);
    setError(null);
    setMood('neutral');
    setShowPw(false);
    setEmail('');
    setPassword('');
    setFocusedField('email');

    const targetEmail = 'admin@nutrielan.com';
    const targetPw = 'NutriElan@2026';

    for (let i = 1; i <= targetEmail.length; i++) {
      timersRef.current.push(
        setTimeout(() => {
          setEmail(targetEmail.slice(0, i));
        }, i * 24)
      );
    }

    const pwStart = targetEmail.length * 24 + 180;
    timersRef.current.push(
      setTimeout(() => {
        setFocusedField('password');
      }, pwStart)
    );

    for (let j = 1; j <= targetPw.length; j++) {
      timersRef.current.push(
        setTimeout(() => {
          setPassword(targetPw.slice(0, j));
        }, pwStart + j * 24)
      );
    }

    timersRef.current.push(
      setTimeout(() => {
        setAutoFilling(false);
      }, pwStart + targetPw.length * 24 + 120)
    );
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const emailProgress = Math.min(1, email.length / 22);

  return (
    <>
      <Head>
        <title>Founder Sign In | Nutri Elan Foods Operations</title>
      </Head>

      <div className="min-h-screen bg-[#07172E] relative overflow-hidden flex items-center justify-center p-4 sm:p-8">
        {/* Slowly Drifting Ambient Aurora Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 42, -18, 0], y: [0, -28, 22, 0], scale: [1, 1.1, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[130px] pointer-events-none opacity-45"
          style={{ background: 'radial-gradient(circle, #1E7BE0 0%, transparent 70%)' }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -36, 24, 0], y: [0, 32, -20, 0], scale: [1, 0.94, 1.08, 1] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none opacity-35"
          style={{ background: 'radial-gradient(circle, #2E9E52 0%, transparent 70%)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl rounded-[2.25rem] bg-white shadow-[0_40px_110px_-20px_rgba(3,12,28,0.65)] ring-1 ring-white/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left 6 Cols: Interactive 3D Royal Navy Brand Showcase Panel */}
          <div className="lg:col-span-6 relative bg-gradient-to-br from-[#0A254D] via-[#103D7A] to-[#1565C0] text-white p-8 sm:p-10 flex flex-col justify-between gap-7 overflow-hidden">
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, #82C1FA 0%, transparent 70%)' }}
            />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-md hover:scale-105 transition-transform"
                >
                  <Logo size="sm" />
                </Link>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#FEF4DF]">
                  Founder Desk
                </span>
              </div>

              <div className="space-y-2.5">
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

              {/* Interactive 3D Tilt + Cursor Spotlight + Auto-Cycling Product Showcase */}
              <InteractiveBrandStage statusLabel="Live Storefront Sync Active" />
            </div>

            {/* 4 Interactive Hover Capability Badges */}
            <div className="relative z-10 grid grid-cols-2 gap-2.5 text-[11px] text-[#E3F2FD]">
              {[
                { icon: Bell, text: 'Low-Stock & Expiry Alerts' },
                { icon: FileText, text: '1-Click GST Tax Invoices' },
                { icon: Package, text: 'Health Mix Catalog Sync' },
                { icon: BarChart3, text: 'Monthly GST CSV Reports' },
              ].map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.06, duration: 0.35 }}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-sm transition-colors cursor-default"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#FEF4DF] flex-shrink-0" />
                    <span className="truncate font-medium">{feat.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right 6 Cols: Interactive Mascot + Tactile Sign-In Form */}
          <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-center bg-gradient-to-b from-white to-[#F9FCFF]">
            <motion.div
              key={shakeCount}
              animate={shakeCount > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.38 }}
              className="max-w-md w-full mx-auto space-y-5"
            >
              {/* Interactive Nutri Elan Sprout Buddy Reacting to Typing & Password Privacy */}
              <InteractiveLoginMascot
                focusedField={focusedField}
                textProgress={emailProgress}
                showPassword={showPw}
                mood={mood}
              />

              <div>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#0E2A47]">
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
                      onFocus={() => {
                        setFocusedField('email');
                        if (mood === 'error') setMood('neutral');
                      }}
                      onBlur={() => setFocusedField('idle')}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError(null);
                        if (mood === 'error') setMood('neutral');
                      }}
                      placeholder="admin@nutrielan.com"
                      className={`w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#F5FAFF] border focus:bg-white focus:ring-4 text-sm font-semibold text-[#0E2A47] placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                        emailValid
                          ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/10'
                          : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/10'
                      }`}
                    />
                    <AnimatePresence>
                      {emailValid && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="w-5 h-5 rounded-full bg-[#ECF9F2] text-[#2E9E52] flex items-center justify-center absolute right-3.5 top-1/2 -translate-y-1/2"
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </motion.span>
                      )}
                    </AnimatePresence>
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
                      onFocus={() => {
                        setFocusedField('password');
                        if (mood === 'error') setMood('neutral');
                      }}
                      onBlur={() => setFocusedField('idle')}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError(null);
                        if (mood === 'error') setMood('neutral');
                      }}
                      placeholder="Enter founder password"
                      className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-[#F5FAFF] border border-[#CBE4FC] focus:bg-white focus:border-[#1565C0] focus:ring-4 focus:ring-[#1565C0]/10 text-sm font-semibold text-[#0E2A47] placeholder:font-normal placeholder:text-[#8CA3BA] focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setShowPw((v) => !v);
                        setFocusedField('password');
                      }}
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#557494] hover:text-[#1565C0] hover:bg-[#EBF5FE] transition-colors"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs font-semibold text-[#B42318] bg-[#FFF5F5] border border-[#FECACA] px-4 py-2.5 rounded-xl"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={loading || mood === 'success'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className={`btn-shimmer w-full py-3.5 px-6 rounded-full disabled:opacity-80 text-white text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-2 ${
                    mood === 'success'
                      ? 'bg-[#2E9E52] shadow-[0_16px_34px_-10px_rgba(46,158,82,0.55)]'
                      : 'bg-gradient-to-r from-[#0E3F8A] via-[#1565C0] to-[#2680E4] hover:from-[#0A2F6A] hover:to-[#1565C0] shadow-[0_16px_34px_-10px_rgba(21,101,192,0.55)]'
                  }`}
                >
                  {mood === 'success' ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Portal Unlocked! Redirecting...</span>
                    </>
                  ) : loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Verifying Session...</span>
                    </>
                  ) : (
                    <>
                      <span>Enter Operations Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Animated Quick-Fill Helper + Return Link */}
              <div className="pt-4 border-t border-[#E6F2FC] space-y-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={fillDefaultFounder}
                  disabled={autoFilling}
                  className="w-full py-2.5 px-4 rounded-2xl bg-[#FFFDF4] hover:bg-[#FEF4DF] border border-[#F1DDA8] text-[#7A4E0B] text-xs font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C77E12]" />
                  <span>
                    {autoFilling
                      ? 'Typing Founder Credentials...'
                      : 'Quick-Fill Default Founder Credentials'}
                  </span>
                </motion.button>
                <div className="flex items-center justify-between text-[11px] text-[#557494]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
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
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
