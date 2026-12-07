import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from '../layout/Logo';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Star,
  MessageSquare,
  Tag,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Truck,
  Database,
} from 'lucide-react';

interface AdminSessionInfo {
  email: string;
  name: string;
  role: string;
}

interface AdminLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Orders & Dispatch', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Products & Stock', href: '/admin/inventory', icon: Package },
  { label: 'Customer Reviews', href: '/admin/reviews', icon: Star },
  { label: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
  { label: 'Coupons & Offers', href: '/admin/coupons', icon: Tag },
  { label: 'Store Settings', href: '/admin/settings', icon: Settings },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  title,
  subtitle,
  actions,
  children,
}) => {
  const router = useRouter();
  const [authState, setAuthState] = useState<'loading' | 'authed' | 'unauthed'>('loading');
  const [admin, setAdmin] = useState<AdminSessionInfo | null>(null);
  const [shiprocketLive, setShiprocketLive] = useState(false);
  const [storageLabel, setStorageLabel] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/me')
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAuthState('unauthed');
          const next = encodeURIComponent(router.asPath || '/admin');
          router.replace(`/admin/login?next=${next}`);
          return;
        }
        const data = await res.json();
        setAdmin(data.admin);
        setShiprocketLive(Boolean(data.shiprocketConfigured));
        setStorageLabel(data.storage?.label || '');
        setAuthState('authed');
      })
      .catch(() => {
        if (!active) return;
        setAuthState('unauthed');
        router.replace('/admin/login');
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
  };

  if (authState !== 'authed') {
    return (
      <>
        <Head>
          <title>{title} | Nutri Elan Foods Admin</title>
        </Head>
        <div className="min-h-screen bg-[#F4FAFF] flex items-center justify-center p-6">
          <div className="text-center space-y-3">
            <span className="inline-block w-8 h-8 rounded-full border-2 border-[#1565C0] border-t-transparent animate-spin" />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#557494]">
              Verifying Founder Session...
            </p>
          </div>
        </div>
      </>
    );
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-[#DCEEFB] flex items-center justify-between gap-2">
        <Link href="/admin" className="inline-flex flex-col gap-1">
          <Logo size="sm" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0]">
            Operations Portal
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-1.5 rounded-full bg-[#F2F8FE] text-[#1565C0]"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav aria-label="Admin Navigation" className="flex-1 p-3.5 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/admin'
              ? router.pathname === '/admin'
              : router.pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-[#1565C0] text-white shadow-[0_8px_20px_-8px_rgba(21,101,192,0.55)]'
                  : 'text-[#2B4C6F] hover:bg-[#EBF5FE] hover:text-[#1565C0]'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Connection Status & Account */}
      <div className="p-3.5 border-t border-[#DCEEFB] space-y-2.5">
        <div className="rounded-xl bg-[#F4FAFF] border border-[#DCEEFB] p-3 space-y-1.5 text-[11px]">
          <div className="flex items-center gap-2 font-bold text-[#0E2A47]">
            <Truck className={`w-3.5 h-3.5 ${shiprocketLive ? 'text-[#2E9E52]' : 'text-[#1565C0]'}`} />
            <span>{shiprocketLive ? 'Shiprocket Live API' : 'Shiprocket Zone Ready'}</span>
          </div>
          {storageLabel && (
            <div className="flex items-start gap-2 text-[10px] text-[#557494] leading-snug">
              <Database className="w-3 h-3 mt-0.5 flex-shrink-0 text-[#1565C0]" />
              <span className="line-clamp-2">{storageLabel}</span>
            </div>
          )}
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0] transition-colors"
        >
          <span>Open Storefront</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <div className="flex items-center justify-between gap-2 px-2 pt-1">
          <div className="min-w-0">
            <span className="block text-xs font-extrabold text-[#0E2A47] truncate">
              {admin?.name}
            </span>
            <span className="block text-[10px] text-[#557494] truncate">{admin?.email}</span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out of Admin Portal"
            className="p-2 rounded-lg text-[#B42318] hover:bg-[#FFF1F2] transition-colors flex-shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>{`${title} | Nutri Elan Foods Admin`}</title>
      </Head>

      <div className="min-h-screen bg-[#F5F9FE] text-[#0E2A47] flex">
        {/* Desktop Persistent Sidebar */}
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#DCEEFB] z-30">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer Sidebar */}
        {mobileNavOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-[#0A2652]/50 backdrop-blur-xs flex"
            onClick={() => setMobileNavOpen(false)}
          >
            <div
              className="w-72 max-w-[85vw] bg-white h-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Main Operations Workspace */}
        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          {/* Top Operations Bar */}
          <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCEEFB] px-4 sm:px-8 py-4">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(true)}
                  aria-label="Open admin menu"
                  className="lg:hidden w-10 h-10 rounded-xl bg-[#F2F8FE] border border-[#CBE4FC] text-[#1565C0] flex items-center justify-center flex-shrink-0"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div className="min-w-0">
                  <h1 className="font-sans text-xl sm:text-2xl font-extrabold text-[#0E2A47] truncate">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-xs text-[#557494] truncate mt-0.5">{subtitle}</p>
                  )}
                </div>
              </div>

              {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
            </div>
          </header>

          {/* Main Content Body */}
          <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
            {children}
          </main>
        </div>
      </div>
    </>
  );
};
