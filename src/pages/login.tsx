import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Logo } from '../components/layout/Logo';
import {
  InteractiveLoginMascot,
  MascotField,
  MascotMood,
} from '../components/auth/InteractiveLoginMascot';
import { InteractiveBrandStage } from '../components/auth/InteractiveBrandStage';
import { useAuth } from '../context/AuthContext';
import {
  validateFullName,
  validateEmail,
  validateIndianPhone,
  validatePassword,
} from '../utils/validation';
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Check,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const {
    isAuthenticated,
    isAuthReady,
    pendingCartAction,
    login,
    signup,
    loginDemoParent,
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [focusedField, setFocusedField] = useState<MascotField>('idle');
  const [shakeCount, setShakeCount] = useState(0);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginTouched, setLoginTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [signupForm, setSignupForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  });
  const [signupTouched, setSignupTouched] = useState<{
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    password?: boolean;
  }>({});

  const loginV = {
    email: validateEmail(loginForm.email),
    password: validatePassword(loginForm.password, false),
  };

  const signupV = {
    name: validateFullName(signupForm.name),
    phone: validateIndianPhone(signupForm.phone),
    email: validateEmail(signupForm.email),
    password: validatePassword(signupForm.password, true),
  };

  // Sync initial tab with ?mode=signup if passed
  useEffect(() => {
    if (router.query.mode === 'signup') {
      setMode('signup');
    }
  }, [router.query.mode]);

  const getSafeRedirect = (): string => {
    const rawNext = typeof router.query.next === 'string' ? router.query.next : '';
    if (rawNext && rawNext.startsWith('/') && !rawNext.startsWith('/login')) {
      return rawNext;
    }
    return '/shop';
  };

  // Redirect once authenticated
  useEffect(() => {
    if (!isAuthReady || !isAuthenticated) return;
    const timer = setTimeout(() => {
      router.replace(getSafeRedirect());
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthReady, isAuthenticated]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginTouched({ email: true, password: true });
    if (!loginV.email.valid || !loginV.password.valid) {
      setShakeCount((c) => c + 1);
      setFeedback({
        ok: false,
        text: loginV.email.error || loginV.password.error || 'Please check your login details.',
      });
      return;
    }
    const res = login(loginForm.email, loginForm.password);
    if (!res.ok) setShakeCount((c) => c + 1);
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupTouched({ name: true, phone: true, email: true, password: true });
    if (
      !signupV.name.valid ||
      !signupV.phone.valid ||
      !signupV.email.valid ||
      !signupV.password.valid
    ) {
      setShakeCount((c) => c + 1);
      setFeedback({
        ok: false,
        text:
          signupV.name.error ||
          signupV.phone.error ||
          signupV.email.error ||
          signupV.password.error ||
          'Please complete all fields accurately.',
      });
      return;
    }
    const res = signup(signupForm);
    if (!res.ok) setShakeCount((c) => c + 1);
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleDemoLogin = () => {
    loginDemoParent();
    setFeedback({ ok: true, text: 'Signed in as Priya Sharma! Redirecting you now...' });
  };

  const pwLen = signupForm.password.length;
  const pwStrength =
    pwLen === 0 ? 0 : pwLen < 6 ? 1 : pwLen < 9 ? 2 : 3;

  const activeTextForTracking =
    mode === 'login'
      ? loginForm.email
      : focusedField === 'email'
      ? signupForm.email
      : signupForm.name || signupForm.phone;
  const mascotProgress = Math.min(1, activeTextForTracking.length / 22);
  const mascotMood: MascotMood =
    feedback?.ok ? 'success' : feedback && !feedback.ok ? 'error' : 'neutral';

  return (
    <>
      <Head>
        <title>
          {mode === 'login' ? 'Sign In' : 'Create Account'} | Nutri Elan Foods
        </title>
        <meta
          name="description"
          content="Sign in or create your Nutri Elan family account to save your snack box, unlock DASARA10 rewards, and check out in 30 seconds."
        />
      </Head>

      <Header />

      <main
        id="main-content"
        className="relative min-h-screen pt-28 sm:pt-36 pb-28 sm:pb-28 bg-gradient-to-br from-[#DCF0FE] via-[#F2F9FF] to-[#FFFDF7] overflow-hidden"
      >
        {/* Drifting Ambient Sky & Warm Golden Glow Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 35, -18, 0], y: [0, -25, 20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(92,168,246,0.28) 0%, transparent 70%)' }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -30, 22, 0], y: [0, 26, -18, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(246,204,132,0.25) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[2.5rem] bg-white border border-[#CBE4FC] shadow-[0_36px_90px_-30px_rgba(21,101,192,0.26)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT 5 COLS (Desktop) / BOTTOM (Mobile) — LUMINOUS SKY-CERULEAN BRAND SHOWCASE PANEL */}
            <div className="order-2 lg:order-1 lg:col-span-5 relative bg-gradient-to-br from-[#1662C4] via-[#247BE0] to-[#3B95F0] text-white p-7 sm:p-10 flex flex-col justify-between gap-7 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#FEF4DF]/15 blur-3xl pointer-events-none"
              />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <Logo variant="light" size="md" />
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#FEF4DF]">
                    0% Maida
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#CFE7FC]">
                    {mode === 'login' ? 'Family Account' : 'Join 170+ Indian Families'}
                  </p>
                  <h1 className="editorial-display text-3xl sm:text-4xl text-white leading-[1.08]">
                    {mode === 'login' ? (
                      <>
                        Welcome back to{' '}
                        <span className="italic font-normal text-[#FEF4DF]">honest snacking.</span>
                      </>
                    ) : (
                      <>
                        Wholesome snacks for{' '}
                        <span className="italic font-normal text-[#FEF4DF]">growing kids.</span>
                      </>
                    )}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#E3F2FD] leading-relaxed">
                    Wholesome millet snacks &amp; nourishing sprouted ragi health drink mixes crafted
                    in Bengaluru by two mothers — 0% maida, 100% honest ingredients.
                  </p>
                </div>

                {/* Interactive 3D Tilt + Cursor Spotlight Product Showcase */}
                <InteractiveBrandStage statusLabel="Small-Batch Bengaluru Kitchen" />
              </div>

              {/* Crisp Member Perks */}
              <div className="relative z-10 space-y-2.5 pt-2 border-t border-white/20 text-xs text-[#EAF5FF]">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#FEF4DF]" />
                  </span>
                  <span>Your family snack bag saved securely across visits</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-3.5 h-3.5 text-[#FEF4DF]" />
                  </span>
                  <span>Unlock 10% OFF ₹399+ instantly with DASARA10</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-3.5 h-3.5 text-[#FEF4DF]" />
                  </span>
                  <span>Faster 30-second Conversational Checkout</span>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS (Desktop) / TOP FIRST (Mobile) — ELEGANT INTERACTIVE SIGN IN / CREATE ACCOUNT STUDIO */}
            <motion.div
              key={shakeCount}
              animate={shakeCount > 0 ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.36 }}
              className="order-1 lg:order-2 lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 sm:space-y-6"
            >
              {/* Interactive Nutri Elan Sprout Buddy */}
              <InteractiveLoginMascot
                compact
                focusedField={focusedField}
                textProgress={mascotProgress}
                showPassword={showPassword}
                mood={mascotMood}
              />
              {/* Context Banner When Redirected From Clicking Add to Bag */}
              {pendingCartAction && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F2F8FE] border border-[#9CCBF7]"
                >
                  {pendingCartAction.image && (
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#CBE4FC] flex-shrink-0">
                      <Image
                        src={pendingCartAction.image}
                        alt={pendingCartAction.label}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="min-w-0 text-xs leading-snug">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1565C0] block">
                      Sign In Required to Add to Bag
                    </span>
                    <p className="text-[#0E2A47] mt-0.5">
                      Sign in or create a free account and we&apos;ll automatically add{' '}
                      <strong>{pendingCartAction.label}</strong> to your bag!
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Sculpted Ice-Blue Sliding Mode Switcher Pill */}
              <div
                role="tablist"
                aria-label="Choose Sign In or Create Account"
                className="grid grid-cols-2 p-1 rounded-full bg-[#F2F8FE] border border-[#DCEEFB]"
              >
                {(
                  [
                    { id: 'login', label: 'Sign In' },
                    { id: 'signup', label: 'Create Account' },
                  ] as const
                ).map((tab) => {
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setMode(tab.id);
                        setFeedback(null);
                      }}
                      className={`relative py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                        active ? 'text-[#1565C0]' : 'text-[#557494] hover:text-[#0E2A47]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="auth-mode-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_4px_14px_-4px_rgba(21,101,192,0.25)] ring-1 ring-[#CBE4FC]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Instant-Mount Forms (Zero AnimatePresence Wait Lag) */}
              {mode === 'login' ? (
                <motion.form
                  key="login-form"
                  noValidate
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  onSubmit={handleLoginSubmit}
                  className="space-y-4"
                >
                    <div>
                      <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0E2A47]">
                        Sign in to your account
                      </h2>
                      <p className="text-xs sm:text-sm text-[#557494] mt-0.5">
                        Enter your email and password to access your saved snack bag.
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-1">
                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            autoComplete="email"
                            value={loginForm.email}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => {
                              setFocusedField('idle');
                              setLoginTouched((t) => ({ ...t, email: true }));
                            }}
                            onChange={(e) => {
                              setLoginForm({ ...loginForm, email: e.target.value });
                              setFeedback(null);
                            }}
                            placeholder="priya.sharma@example.com"
                            className={`w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                              loginTouched.email && !loginV.email.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : loginV.email.valid
                                ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          {loginV.email.valid && (
                            <Check className="w-4 h-4 text-[#2E9E52] absolute right-3.5 top-1/2 -translate-y-1/2" />
                          )}
                        </div>
                        {loginTouched.email && !loginV.email.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                            {loginV.email.error}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                          Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={loginForm.password}
                            onFocus={() => setFocusedField('password')}
                            onBlur={() => {
                              setFocusedField('idle');
                              setLoginTouched((t) => ({ ...t, password: true }));
                            }}
                            onChange={(e) => {
                              setLoginForm({ ...loginForm, password: e.target.value });
                              setFeedback(null);
                            }}
                            placeholder="Enter your password"
                            className={`w-full pl-11 pr-11 py-3.5 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                              loginTouched.password && !loginV.password.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setShowPassword((v) => !v);
                              setFocusedField('password');
                            }}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#557494] hover:text-[#1565C0]"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        {loginTouched.password && !loginV.password.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                            {loginV.password.error}
                          </p>
                        )}
                      </div>
                    </div>

                    {feedback && (
                      <p
                        className={`text-xs font-semibold px-4 py-2.5 rounded-xl border ${
                          feedback.ok
                            ? 'bg-[#ECF9F2] border-[#BBE5CE] text-[#1E6B47]'
                            : 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]'
                        }`}
                      >
                        {feedback.text}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shimmer w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_16px_36px_-10px_rgba(21,101,192,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <span>Sign In &amp; Continue Shopping</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {/* Clean Divider + Instant 1-Tap Demo Parent Sign-In */}
                    <div className="relative py-2 flex items-center">
                      <div className="flex-grow border-t border-[#E6F2FC]" />
                      <span className="mx-3 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#7A94AE]">
                        or try instantly
                      </span>
                      <div className="flex-grow border-t border-[#E6F2FC]" />
                    </div>

                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="w-full py-3.5 px-5 rounded-full bg-[#FFFDF7] hover:bg-[#FEF4DF] border border-[#EFE2C6] text-[#0E2A47] text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-[#B47010]" />
                      <span>1-Tap Quick Sign In (Demo Parent · Priya Sharma)</span>
                    </button>

                    <p className="text-center text-xs text-[#557494] pt-1">
                      New to Nutri Elan?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setMode('signup');
                          setFeedback(null);
                        }}
                        className="font-bold text-[#1565C0] hover:underline"
                      >
                        Create a free account →
                      </button>
                    </p>
                </motion.form>
              ) : (
                <motion.form
                  key="signup-form"
                  noValidate
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  onSubmit={handleSignupSubmit}
                  className="space-y-4"
                >
                    <div>
                      <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0E2A47]">
                        Create your family account
                      </h2>
                      <p className="text-xs sm:text-sm text-[#557494] mt-0.5">
                        Takes 20 seconds — pre-fills checkout &amp; saves your favorite packs.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            autoComplete="name"
                            value={signupForm.name}
                            onFocus={() => setFocusedField('text')}
                            onBlur={() => {
                              setFocusedField('idle');
                              setSignupTouched((t) => ({ ...t, name: true }));
                            }}
                            onChange={(e) => {
                              setSignupForm({ ...signupForm, name: e.target.value });
                              setFeedback(null);
                            }}
                            placeholder="Priya Sharma"
                            className={`w-full pl-11 pr-9 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                              signupTouched.name && !signupV.name.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : signupV.name.valid
                                ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          {signupV.name.valid && (
                            <Check className="w-4 h-4 text-[#2E9E52] absolute right-3 top-1/2 -translate-y-1/2" />
                          )}
                        </div>
                        {signupTouched.name && !signupV.name.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                            {signupV.name.error}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                          Mobile Number
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={signupForm.phone}
                            onBlur={() => setSignupTouched((t) => ({ ...t, phone: true }))}
                            onChange={(e) => {
                              setSignupForm({ ...signupForm, phone: e.target.value });
                              setFeedback(null);
                            }}
                            placeholder="+91 98765 43210"
                            className={`w-full pl-11 pr-9 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                              signupTouched.phone && !signupV.phone.valid
                                ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                                : signupV.phone.valid
                                ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                                : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                            }`}
                          />
                          {signupV.phone.valid && (
                            <Check className="w-4 h-4 text-[#2E9E52] absolute right-3 top-1/2 -translate-y-1/2" />
                          )}
                        </div>
                        {signupTouched.phone && !signupV.phone.valid && (
                          <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                            {signupV.phone.error}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          autoComplete="email"
                          value={signupForm.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => {
                            setFocusedField('idle');
                            setSignupTouched((t) => ({ ...t, email: true }));
                          }}
                          onChange={(e) => {
                            setSignupForm({ ...signupForm, email: e.target.value });
                            setFeedback(null);
                          }}
                          placeholder="you@example.com"
                          className={`w-full pl-11 pr-9 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                            signupTouched.email && !signupV.email.valid
                              ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                              : signupV.email.valid
                              ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                              : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                          }`}
                        />
                        {signupV.email.valid && (
                          <Check className="w-4 h-4 text-[#2E9E52] absolute right-3.5 top-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      {signupTouched.email && !signupV.email.valid && (
                        <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                          {signupV.email.error}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5">
                        Create Password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={signupForm.password}
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => {
                            setFocusedField('idle');
                            setSignupTouched((t) => ({ ...t, password: true }));
                          }}
                          onChange={(e) => {
                            setSignupForm({ ...signupForm, password: e.target.value });
                            setFeedback(null);
                          }}
                          placeholder="Min 6 chars with 1 letter & 1 number"
                          className={`w-full pl-11 pr-11 py-3 rounded-2xl bg-[#F7FBFF] border focus:bg-white focus:ring-2 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all ${
                            signupTouched.password && !signupV.password.valid
                              ? 'border-[#F97316] focus:border-[#F97316] focus:ring-[#F97316]/15'
                              : signupV.password.valid
                              ? 'border-[#86D1A6] focus:border-[#2E9E52] focus:ring-[#2E9E52]/15'
                              : 'border-[#CBE4FC] focus:border-[#1565C0] focus:ring-[#1565C0]/15'
                          }`}
                        />
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setShowPassword((v) => !v);
                            setFocusedField('password');
                          }}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#557494] hover:text-[#1565C0]"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {signupTouched.password && !signupV.password.valid && (
                        <p className="text-[11px] font-semibold text-[#C2410C] mt-1 pl-1">
                          {signupV.password.error}
                        </p>
                      )}

                      {/* Subtle Password Strength Indicator */}
                      {pwLen > 0 && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 grid grid-cols-3 gap-1.5">
                            {[1, 2, 3].map((lvl) => (
                              <span
                                key={lvl}
                                className={`h-1 rounded-full transition-colors ${
                                  pwStrength >= lvl
                                    ? pwStrength === 1
                                      ? 'bg-amber-400'
                                      : pwStrength === 2
                                      ? 'bg-[#3B95EC]'
                                      : 'bg-[#2E9E52]'
                                    : 'bg-[#E3EFFA]'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono font-bold text-[#557494]">
                            {pwStrength === 1
                              ? 'Add a few more'
                              : pwStrength === 2
                              ? 'Good'
                              : 'Strong'}
                          </span>
                        </div>
                      )}
                    </div>

                    {feedback && (
                      <p
                        className={`text-xs font-semibold px-4 py-2.5 rounded-xl border ${
                          feedback.ok
                            ? 'bg-[#ECF9F2] border-[#BBE5CE] text-[#1E6B47]'
                            : 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]'
                        }`}
                      >
                        {feedback.text}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shimmer w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs sm:text-sm font-extrabold tracking-wide shadow-[0_16px_36px_-10px_rgba(21,101,192,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <span>Create Account &amp; Start Shopping</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[11px] text-[#4A647E] pt-1">
                      <Check className="w-3.5 h-3.5 text-[#2E9E52]" />
                      <span>
                        Code <strong className="font-mono text-[#1565C0]">DASARA10</strong> works on
                        your very first ₹399+ order
                      </span>
                    </div>

                    <p className="text-center text-xs text-[#557494]">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setMode('login');
                          setFeedback(null);
                        }}
                        className="font-bold text-[#1565C0] hover:underline"
                      >
                        Sign in instead →
                      </button>
                    </p>
                </motion.form>
              )}

              {/* Bottom Trust Whisper */}
              <div className="pt-3 border-t border-[#EFF6FC] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6D859E]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                  <span>Private &amp; secure · Zero spam</span>
                </span>
                <Link href="/privacy" className="hover:text-[#1565C0] underline underline-offset-2">
                  Privacy Policy
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
