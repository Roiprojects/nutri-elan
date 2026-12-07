import React, { useCallback, useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '../layout/Logo';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  BarChart3,
  Star,
  MessageSquare,
  Tag,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Bell,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Plus,
  RefreshCw,
  Send,
  Search,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface AdminSessionInfo {
  email: string;
  name: string;
  role: string;
}

interface StockAlertItem {
  productId: string;
  name: string;
  netQty: string;
  batchNo: string;
  stockUnits: number;
  lowStockThreshold: number;
  severity: 'out_of_stock' | 'low_stock';
  suggestedRestock: number;
}

interface ExpiryAlertItem {
  productId: string;
  name: string;
  batchNo: string;
  expiryDate: string;
  daysRemaining: number;
  severity: 'expired' | 'expiring_soon';
}

interface AlertsPayload {
  enabled: boolean;
  whatsappNumber: string;
  stockAlerts: StockAlertItem[];
  expiryAlerts: ExpiryAlertItem[];
  unreadInquiries: number;
  pendingReviews: number;
  pendingDispatch: number;
  totalInventoryAlerts: number;
  totalBadgeCount: number;
}

interface AdminLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

type BadgeKey = 'orders' | 'inventory' | 'reviews' | 'inquiries' | null;

interface NavGroup {
  heading: string;
  items: ReadonlyArray<{
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeKey: BadgeKey;
    desc: string;
  }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Operations',
    items: [
      {
        label: 'Overview',
        href: '/admin',
        icon: LayoutDashboard,
        badgeKey: null,
        desc: 'KPIs, 7-day trend & live activity',
      },
      {
        label: 'Orders & Dispatch',
        href: '/admin/orders',
        icon: ShoppingBag,
        badgeKey: 'orders',
        desc: 'Shiprocket AWB, GST Invoices & Slips',
      },
      {
        label: 'Products & Stock',
        href: '/admin/inventory',
        icon: Package,
        badgeKey: 'inventory',
        desc: 'Health mixes, photos, stock & expiry',
      },
    ],
  },
  {
    heading: 'Growth & Finance',
    items: [
      {
        label: 'Customers',
        href: '/admin/customers',
        icon: Users,
        badgeKey: null,
        desc: 'Repeat families & WhatsApp nudges',
      },
      {
        label: 'Sales & GST Reports',
        href: '/admin/reports',
        icon: BarChart3,
        badgeKey: null,
        desc: '5% GST breakup & CA CSV export',
      },
      {
        label: 'Coupons & Offers',
        href: '/admin/coupons',
        icon: Tag,
        badgeKey: null,
        desc: 'Promo codes & festival discounts',
      },
    ],
  },
  {
    heading: 'Customer Care',
    items: [
      {
        label: 'Customer Reviews',
        href: '/admin/reviews',
        icon: Star,
        badgeKey: 'reviews',
        desc: 'Approve & feature parent ratings',
      },
      {
        label: 'Inquiries',
        href: '/admin/inquiries',
        icon: MessageSquare,
        badgeKey: 'inquiries',
        desc: 'Contact forms & bulk school leads',
      },
      {
        label: 'Store Settings',
        href: '/admin/settings',
        icon: Settings,
        badgeKey: null,
        desc: 'Profile, banner, COD & password',
      },
    ],
  },
];

const FLAT_NAV = NAV_GROUPS.flatMap((g) => g.items);

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  title,
  subtitle,
  actions,
  children,
}) => {
  const router = useRouter();
  const [authState, setAuthState] = useState<'loading' | 'authed' | 'unauthed'>('loading');
  const [admin, setAdmin] = useState<AdminSessionInfo | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Quick Jump Palette (Ctrl+K)
  const [jumpOpen, setJumpOpen] = useState(false);
  const [jumpQuery, setJumpQuery] = useState('');

  // Global Alerts Center
  const [alerts, setAlerts] = useState<AlertsPayload | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [refreshingAlerts, setRefreshingAlerts] = useState(false);
  const [restockingId, setRestockingId] = useState<string | null>(null);
  const bellRef = useRef<HTMLDivElement>(null);

  const loadAlerts = useCallback(async () => {
    setRefreshingAlerts(true);
    try {
      const res = await fetch('/api/admin/alerts');
      if (res.ok) {
        setAlerts(await res.json());
      }
    } catch {
      // ignore transient network errors
    } finally {
      setRefreshingAlerts(false);
    }
  }, []);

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

  useEffect(() => {
    if (authState === 'authed') {
      loadAlerts();
    }
  }, [authState, router.pathname, loadAlerts]);

  useEffect(() => {
    const onRefresh = () => {
      if (authState === 'authed') loadAlerts();
    };
    window.addEventListener('nutrielan:alerts-refresh', onRefresh);
    return () => window.removeEventListener('nutrielan:alerts-refresh', onRefresh);
  }, [authState, loadAlerts]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setJumpOpen((v) => !v);
        setJumpQuery('');
      }
      if (e.key === 'Escape') {
        setJumpOpen(false);
        setAlertsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setAlertsOpen(false);
      }
    };
    if (alertsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [alertsOpen]);

  const handleQuickRestock = async (productId: string) => {
    setRestockingId(productId);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stockDelta: 50 }),
      });
      if (res.ok) {
        await loadAlerts();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('nutrielan:inventory-updated'));
        }
      }
    } finally {
      setRestockingId(null);
    }
  };

  const buildWhatsappRestockUrl = () => {
    if (!alerts) return '#';
    const lines = [
      '🔔 *Nutri Elan Foods — Kitchen Restock Alert*',
      '',
      ...alerts.stockAlerts.map(
        (item) =>
          `• ${item.name} (${item.netQty}) — ${
            item.severity === 'out_of_stock'
              ? 'OUT OF STOCK'
              : `Only ${item.stockUnits} packs left (Min ${item.lowStockThreshold})`
          } | Suggested batch: +${item.suggestedRestock} packs`
      ),
      ...alerts.expiryAlerts.map(
        (exp) =>
          `• Batch Expiry: ${exp.name} (${exp.batchNo}) — ${
            exp.severity === 'expired'
              ? `Expired on ${exp.expiryDate}`
              : `Expires in ${exp.daysRemaining} days (${exp.expiryDate})`
          }`
      ),
      '',
      'Please schedule the fresh Bengaluru small-batch production.',
    ];
    const phone = (alerts.whatsappNumber || '919972387879').replace(/\D/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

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
        <div className="min-h-screen bg-[#081A36] flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center px-4 py-2.5 rounded-2xl bg-white shadow-xl">
              <Logo size="sm" />
            </div>
            <div className="flex items-center justify-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#A8D4FC]">
              <span className="inline-block w-4 h-4 rounded-full border-2 border-[#60A5FA] border-t-transparent animate-spin" />
              <span>Opening Operations Suite...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  const showInventoryAlerts = alerts ? alerts.enabled !== false : false;
  const activeStockCount = showInventoryAlerts ? alerts?.totalInventoryAlerts || 0 : 0;
  const bellCount =
    activeStockCount + (alerts?.unreadInquiries || 0) + (alerts?.pendingReviews || 0);

  const getBadgeCount = (key: BadgeKey) => {
    if (!alerts || !key) return 0;
    if (key === 'inventory') return activeStockCount;
    if (key === 'orders') return alerts.pendingDispatch;
    if (key === 'reviews') return alerts.pendingReviews;
    if (key === 'inquiries') return alerts.unreadInquiries;
    return 0;
  };

  const adminInitials = (admin?.name || 'NE')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  const filteredJumpItems = jumpQuery.trim()
    ? FLAT_NAV.filter(
        (i) =>
          i.label.toLowerCase().includes(jumpQuery.toLowerCase()) ||
          i.desc.toLowerCase().includes(jumpQuery.toLowerCase())
      )
    : FLAT_NAV;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#081B38] via-[#0B2347] to-[#0E2C59] text-white relative overflow-hidden">
      {/* Subtle Top Sapphire Ambient Glow */}
      <div
        className="absolute -top-24 -left-16 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B95F0 0%, transparent 70%)' }}
      />

      {/* Brand Header Plaque */}
      <div className="relative z-10 px-5 pt-5 pb-4 border-b border-white/10 flex items-center justify-between gap-2">
        <Link href="/admin" className="group flex flex-col gap-2">
          <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] group-hover:scale-[1.02] transition-transform">
            <Logo size="sm" />
          </div>
          <div className="flex items-center gap-1.5 pl-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#9CCBF7]">
              Founder Console
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Grouped Navigation Sections */}
      <nav aria-label="Admin Navigation" className="relative z-10 flex-1 px-3.5 py-4 space-y-5 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading} className="space-y-1">
            <p className="px-3 text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#7BA7D4]">
              {group.heading}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/admin'
                  ? router.pathname === '/admin'
                  : router.pathname.startsWith(item.href);
              const count = getBadgeCount(item.badgeKey);
              const isAlertPill = item.badgeKey === 'inventory' && count > 0;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`group relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#1D74D6] to-[#2B88EC] text-white shadow-[0_10px_24px_-8px_rgba(38,132,236,0.65)] ring-1 ring-white/20'
                      : 'text-[#C8DDF2] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-[#FEF4DF]"
                    />
                  )}
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-105 ${
                        active ? 'text-[#FEF4DF]' : 'text-[#87B6E6] group-hover:text-white'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {count > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-extrabold leading-none flex-shrink-0 ${
                        isAlertPill
                          ? 'bg-[#EF4444] text-white shadow-sm'
                          : active
                          ? 'bg-white text-[#1565C0]'
                          : 'bg-white/15 text-[#E8F4FE]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Executive Bottom Footer */}
      <div className="relative z-10 p-3.5 border-t border-white/10 bg-[#06142B]/50 space-y-2.5">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-[#E8F4FE] transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FEF4DF]" />
            <span>Open Live Storefront</span>
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-[#9CCBF7]" />
        </Link>

        <div className="flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3894F0] to-[#1565C0] text-white font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0 ring-1 ring-white/25">
              {adminInitials || 'NF'}
            </span>
            <div className="min-w-0">
              <span className="block text-xs font-bold text-white truncate">
                {admin?.name}
              </span>
              <span className="block text-[10px] text-[#8EB4DA] truncate">{admin?.email}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out of Admin Portal"
            className="p-2 rounded-lg text-[#FCA5A5] hover:bg-[#EF4444]/20 hover:text-white transition-colors flex-shrink-0"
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

      <div className="min-h-screen bg-[#F3F7FC] text-[#0E2A47] flex relative">
        {/* Soft Atmospheric Top Canvas Wash */}
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-0 h-80 pointer-events-none z-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 65% 0%, rgba(190, 224, 253, 0.45), transparent 72%)',
          }}
        />

        {/* Desktop Persistent Deep-Navy Sidebar */}
        <aside className="hidden lg:flex lg:w-[272px] lg:flex-col lg:fixed lg:inset-y-0 z-30 shadow-[6px_0_30px_-10px_rgba(8,27,56,0.35)]">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer Sidebar */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 bg-[#051226]/65 backdrop-blur-sm flex"
              onClick={() => setMobileNavOpen(false)}
            >
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                className="w-72 max-w-[85vw] h-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {sidebarContent}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Operations Workspace */}
        <div className="relative z-10 flex-1 lg:pl-[272px] flex flex-col min-w-0">
          {/* Frosted Floating Command Header */}
          <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-xl border-b border-[#D8E8F8] px-4 sm:px-8 py-3.5 shadow-[0_6px_24px_-16px_rgba(14,42,71,0.12)]">
            <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(true)}
                  aria-label="Open admin menu"
                  className="lg:hidden w-10 h-10 rounded-xl bg-[#0B2347] text-white flex items-center justify-center flex-shrink-0 shadow-sm"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#557494]">
                    <span>Nutri Elan Foods</span>
                    <ChevronRight className="w-3 h-3 text-[#9CCBF7]" />
                    <span className="text-[#1565C0]">{title}</span>
                  </div>
                  <h1 className="font-sans text-lg sm:text-xl xl:text-2xl font-extrabold text-[#0E2A47] truncate tracking-tight">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-xs text-[#557494] truncate mt-0.5 hidden md:block">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 sm:gap-2.5 flex-shrink-0">
                {/* Quick Jump Command Button */}
                <button
                  type="button"
                  onClick={() => {
                    setJumpOpen(true);
                    setJumpQuery('');
                  }}
                  className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F9FE] hover:bg-[#EBF5FE] border border-[#D4E7FA] text-xs font-semibold text-[#4A647E] transition-colors"
                >
                  <Search className="w-3.5 h-3.5 text-[#1565C0]" />
                  <span>Quick Jump...</span>
                  <kbd className="px-1.5 py-0.5 rounded-md bg-white border border-[#CBE4FC] font-mono text-[10px] text-[#557494]">
                    Ctrl K
                  </kbd>
                </button>

                {actions}

                {/* Global Low-Stock & Activity Notification Bell */}
                <div className="relative" ref={bellRef}>
                  <button
                    type="button"
                    onClick={() => setAlertsOpen((o) => !o)}
                    aria-label="Open stock and store alerts"
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-bold transition-all shadow-sm ${
                      activeStockCount > 0
                        ? 'bg-[#FFF5F5] border-[#FECACA] text-[#B42318] hover:bg-[#FEE4E2]'
                        : 'bg-white border-[#CBE4FC] text-[#0E2A47] hover:bg-[#F2F8FE]'
                    }`}
                  >
                    <span className="relative flex items-center justify-center">
                      <Bell className="w-4 h-4" />
                      {activeStockCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#DC2626] animate-ping" />
                      )}
                    </span>
                    <span className="hidden sm:inline">Alerts</span>
                    {bellCount > 0 && (
                      <span
                        className={`min-w-[20px] h-5 px-1.5 rounded-full font-mono text-[10px] font-extrabold flex items-center justify-center ${
                          activeStockCount > 0
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#1565C0] text-white'
                        }`}
                      >
                        {bellCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {alertsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 mt-2.5 w-[335px] sm:w-[400px] bg-white rounded-3xl border border-[#CBE4FC] shadow-[0_28px_70px_-16px_rgba(10,37,77,0.3)] overflow-hidden z-50"
                      >
                        <div className="px-5 py-4 bg-gradient-to-r from-[#0A254D] to-[#1565C0] text-white flex items-center justify-between">
                          <div>
                            <p className="text-xs font-extrabold tracking-wide">
                              Kitchen &amp; Store Alert Center
                            </p>
                            <p className="text-[11px] text-[#C5E2FC]">
                              Live low-stock, expiry &amp; customer activity
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={loadAlerts}
                              aria-label="Refresh alerts"
                              className="p-1.5 rounded-full hover:bg-white/15 text-white transition-colors"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${refreshingAlerts ? 'animate-spin' : ''}`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => setAlertsOpen(false)}
                              aria-label="Close alerts"
                              className="p-1.5 rounded-full hover:bg-white/15 text-white transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="max-h-[70vh] overflow-y-auto p-4 space-y-4">
                          {/* Low-Stock Alerts */}
                          {showInventoryAlerts && alerts && alerts.stockAlerts.length > 0 && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-[#B42318] flex items-center gap-1.5">
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                  Low &amp; Out of Stock ({alerts.stockAlerts.length})
                                </span>
                                <Link
                                  href="/admin/inventory"
                                  onClick={() => setAlertsOpen(false)}
                                  className="text-[11px] font-bold text-[#1565C0] hover:underline"
                                >
                                  Manage Stock →
                                </Link>
                              </div>

                              {alerts.stockAlerts.map((item) => (
                                <div
                                  key={item.productId}
                                  className={`p-3 rounded-2xl border flex items-center justify-between gap-2.5 ${
                                    item.severity === 'out_of_stock'
                                      ? 'bg-[#FFF5F5] border-[#FECACA]'
                                      : 'bg-[#FFFBEB] border-[#FDE68A]'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <p className="text-xs font-extrabold text-[#0E2A47] truncate">
                                        {item.name}
                                      </p>
                                      <span
                                        className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase ${
                                          item.severity === 'out_of_stock'
                                            ? 'bg-[#DC2626] text-white'
                                            : 'bg-[#D97706] text-white'
                                        }`}
                                      >
                                        {item.severity === 'out_of_stock' ? 'Out' : 'Low'}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-[#557494] mt-0.5">
                                      <strong className="text-[#0E2A47]">
                                        {item.stockUnits} packs
                                      </strong>{' '}
                                      left · Min {item.lowStockThreshold} · {item.batchNo}
                                    </p>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={restockingId === item.productId}
                                    onClick={() => handleQuickRestock(item.productId)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#2E9E52] hover:bg-[#1E7E3D] disabled:opacity-50 text-white text-[11px] font-extrabold flex-shrink-0 shadow-sm"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>
                                      {restockingId === item.productId ? '...' : '50'}
                                    </span>
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Batch Expiry Alerts */}
                          {showInventoryAlerts && alerts && alerts.expiryAlerts.length > 0 && (
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-[#C2410C] flex items-center gap-1.5">
                                <CalendarClock className="w-3.5 h-3.5" />
                                Batch Expiry Watch ({alerts.expiryAlerts.length})
                              </span>
                              {alerts.expiryAlerts.map((exp) => (
                                <div
                                  key={`${exp.productId}-${exp.batchNo}`}
                                  className="p-3 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-between gap-2 text-xs"
                                >
                                  <div className="min-w-0">
                                    <p className="font-extrabold text-[#0E2A47] truncate">
                                      {exp.name}
                                    </p>
                                    <p className="text-[11px] text-[#9A3412]">
                                      Batch {exp.batchNo} ·{' '}
                                      {exp.severity === 'expired'
                                        ? `Expired ${exp.expiryDate}`
                                        : `Expires in ${exp.daysRemaining}d (${exp.expiryDate})`}
                                    </p>
                                  </div>
                                  <Link
                                    href="/admin/inventory"
                                    onClick={() => setAlertsOpen(false)}
                                    className="text-[11px] font-bold text-[#C2410C] hover:underline flex-shrink-0"
                                  >
                                    Update
                                  </Link>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* WhatsApp Restock Quick Trigger */}
                          {showInventoryAlerts &&
                            alerts &&
                            alerts.totalInventoryAlerts > 0 && (
                              <a
                                href={buildWhatsappRestockUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold shadow-sm transition-colors"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Send Low-Stock List on WhatsApp</span>
                              </a>
                            )}

                          {/* Healthy State */}
                          {(!alerts ||
                            (activeStockCount === 0 &&
                              alerts.unreadInquiries === 0 &&
                              alerts.pendingReviews === 0)) && (
                            <div className="rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] p-4 text-center space-y-1.5">
                              <CheckCircle2 className="w-6 h-6 text-[#2E9E52] mx-auto" />
                              <p className="text-xs font-extrabold text-[#1E6B47]">
                                All stock levels &amp; batches are healthy
                              </p>
                              <p className="text-[11px] text-[#3B6D52]">
                                No low-stock SKUs, expiring batches, or pending moderation items.
                              </p>
                            </div>
                          )}

                          {/* Store Activity Shortcuts */}
                          {alerts && (
                            <div className="pt-2 border-t border-[#EFF6FC] grid grid-cols-3 gap-2 text-center">
                              <Link
                                href="/admin/orders"
                                onClick={() => setAlertsOpen(false)}
                                className="p-2.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] transition-colors"
                              >
                                <span className="block font-mono text-base font-extrabold text-[#1565C0]">
                                  {alerts.pendingDispatch}
                                </span>
                                <span className="text-[10px] font-bold text-[#557494]">
                                  To Dispatch
                                </span>
                              </Link>
                              <Link
                                href="/admin/inquiries"
                                onClick={() => setAlertsOpen(false)}
                                className="p-2.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] transition-colors"
                              >
                                <span className="block font-mono text-base font-extrabold text-[#1565C0]">
                                  {alerts.unreadInquiries}
                                </span>
                                <span className="text-[10px] font-bold text-[#557494]">
                                  Inquiries
                                </span>
                              </Link>
                              <Link
                                href="/admin/reviews"
                                onClick={() => setAlertsOpen(false)}
                                className="p-2.5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EBF5FE] border border-[#DCEEFB] transition-colors"
                              >
                                <span className="block font-mono text-base font-extrabold text-[#1565C0]">
                                  {alerts.pendingReviews}
                                </span>
                                <span className="text-[10px] font-bold text-[#557494]">
                                  Reviews
                                </span>
                              </Link>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </header>

          {/* Main Animated Workspace Canvas */}
          <motion.main
            key={router.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex-1 p-4 sm:p-7 lg:p-8 max-w-7xl w-full mx-auto space-y-6"
          >
            {children}
          </motion.main>
        </div>
      </div>

      {/* Ctrl+K Quick Navigation Command Palette */}
      <AnimatePresence>
        {jumpOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setJumpOpen(false)}
            className="fixed inset-0 z-50 bg-[#06142B]/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E6F2FC]">
                <Search className="w-4 h-4 text-[#1565C0]" />
                <input
                  type="text"
                  autoFocus
                  value={jumpQuery}
                  onChange={(e) => setJumpQuery(e.target.value)}
                  placeholder="Jump to Orders, Stock, GST Reports, Customers, Settings..."
                  className="flex-1 text-sm font-medium text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setJumpOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#F2F8FE] text-[#557494]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2.5 space-y-1">
                {filteredJumpItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        setJumpOpen(false);
                        router.push(item.href);
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-[#F2F8FE] text-left transition-colors group"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-[#EBF5FE] group-hover:bg-[#1565C0] text-[#1565C0] group-hover:text-white flex items-center justify-center transition-colors flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-extrabold text-[#0E2A47]">
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-[#557494] truncate">
                            {item.desc}
                          </span>
                        </span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#9CCBF7] group-hover:text-[#1565C0]" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
