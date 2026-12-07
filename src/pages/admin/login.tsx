import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from '../../components/layout/Logo';
import { Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react';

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
        <title>Admin Sign In | Nutri Elan Foods Operations</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-[#DCF0FE] via-[#F4FAFF] to-[#FFFDF8] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-5">
          <div className="text-center space-y-2">
            <Link href="/" className="inline-flex justify-center">
              <Logo size="md" />
            </Link>
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#1565C0]">
              Nutri Elan Foods · Operations Portal
            </p>
          </div>

          <div className="bg-white rounded-[2rem] border border-[#CBE4FC] shadow-[0_28px_70px_-28px_rgba(21,101,192,0.26)] p-7 sm:p-9 space-y-6">
            <div>
              <h1 className="font-sans text-2xl font-extrabold text-[#0E2A47]">
                Founder Admin Sign In
              </h1>
              <p className="text-xs sm:text-sm text-[#557494] mt-1">
                Manage orders, Shiprocket dispatches, stock batches, health mixes, reviews &amp;
                coupons.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5"
                >
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@nutrielan.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F7FBFF] border border-[#CBE4FC] focus:bg-white focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/15 text-sm font-medium text-[#0E2A47] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#557494] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#557494] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-[#F7FBFF] border border-[#CBE4FC] focus:bg-white focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/15 text-sm font-medium text-[#0E2A47] focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#557494] hover:text-[#1565C0]"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-4 py-2.5 rounded-xl">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-[0_14px_30px_-10px_rgba(21,101,192,0.5)] transition-all flex items-center justify-center gap-2"
              >
                <span>{loading ? 'Signing In...' : 'Sign In to Operations Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Fill for Staging/Demo Setup */}
            <div className="pt-3 border-t border-[#EFF6FC] space-y-2.5">
              <button
                type="button"
                onClick={fillDefaultFounder}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FFFDF6] hover:bg-[#FEF4DF] border border-[#EFE2C6] text-[#0E2A47] text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B47010]" />
                <span>Fill Default Founder Credentials</span>
              </button>
              <div className="flex items-center justify-between text-[11px] text-[#557494]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E52]" />
                  <span>Signed HttpOnly Session</span>
                </span>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 font-bold text-[#1565C0] hover:underline"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Back to Store</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
