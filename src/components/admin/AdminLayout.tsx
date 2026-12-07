import React, { useCallback, useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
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

const NAV_ITEMS = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard, badgeKey: null },
  { label: 'Orders & Dispatch', href: '/admin/orders', icon: ShoppingBag, badgeKey: 'orders' },
  { label: 'Products & Stock', href: '/admin/inventory', icon: Package, badgeKey: 'inventory' },
  { label: 'Customers', href: '/admin/customers', icon: Users, badgeKey: null },
  { label: 'Sales & GST Reports', href: '/admin/reports', icon: BarChart3, badgeKey: null },
  { label: 'Customer Reviews', href: '/admin/reviews', icon: Star, badgeKey: 'reviews' },
  { label: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare, badgeKey: 'inquiries' },
  { label: 'Coupons & Offers', href: '/admin/coupons', icon: Tag, badgeKey: null },
  { label: 'Store Settings', href: '/admin/settings', icon: Settings, badgeKey: null },
] as const;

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

  const showInventoryAlerts = alerts ? alerts.enabled !== false : false;
  const activeStockCount = showInventoryAlerts ? alerts?.totalInventoryAlerts || 0 : 0;
  const bellCount =
    activeStockCount + (alerts?.unreadInquiries || 0) + (alerts?.pendingReviews || 0);

  const getBadgeCount = (key: string | null) => {
    if (!alerts || !key) return 0;
    if (key === 'inventory') return activeStockCount;
    if (key === 'orders') return alerts.pendingDispatch;
    if (key === 'reviews') return alerts.pendingReviews;
    if (key === 'inquiries') return alerts.unreadInquiries;
    return 0;
  };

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
          const count = getBadgeCount(item.badgeKey);
          const isAlertPill = item.badgeKey === 'inventory' && count > 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-[#1565C0] text-white shadow-[0_8px_20px_-8px_rgba(21,101,192,0.55)]'
                  : 'text-[#2B4C6F] hover:bg-[#EBF5FE] hover:text-[#1565C0]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {count > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold leading-none flex-shrink-0 ${
                    active
                      ? 'bg-white text-[#1565C0]'
                      : isAlertPill
                      ? 'bg-[#FEE4E2] text-[#B42318]'
                      : 'bg-[#EBF5FE] text-[#1565C0]'
                  }`}
                >
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Clean Business Footer & Account */}
      <div className="p-3.5 border-t border-[#DCEEFB] space-y-2.5">
        <div className="rounded-xl bg-[#F4FAFF] border border-[#DCEEFB] px-3 py-2.5 text-[11px]">
          <div className="flex items-center gap-2 font-bold text-[#0E2A47]">
            <span className="w-2 h-2 rounded-full bg-[#2E9E52] flex-shrink-0" />
            <span className="truncate">Nutri Elan Foods · Bengaluru</span>
          </div>
          <p className="text-[10px] text-[#557494] mt-0.5 pl-4">
            Small-Batch Kitchen & Store
          </p>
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
            className="lg:hidden fixed inset-0 z-50 bg-[#0A2652]/50 backdrop-blur-sm flex"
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

              <div className="flex flex-wrap items-center gap-2.5">
                {actions}

                {/* Global Low-Stock & Activity Notification Bell */}
                <div className="relative" ref={bellRef}>
                  <button
                    type="button"
                    onClick={() => setAlertsOpen((o) => !o)}
                    aria-label="Open stock and store alerts"
                    className={`relative inline-flex items-center gap-2 px-3 py-2.5 rounded-full border text-xs font-bold transition-all ${
                      activeStockCount > 0
                        ? 'bg-[#FFF5F5] border-[#FECACA] text-[#B42318] hover:bg-[#FEE4E2]'
                        : 'bg-white border-[#CBE4FC] text-[#0E2A47] hover:bg-[#F2F8FE]'
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                    <span className="hidden sm:inline">Alerts</span>
                    {bellCount > 0 && (
                      <span
                        className={`min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                          activeStockCount > 0
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-[#1565C0] text-white'
                        }`}
                      >
                        {bellCount}
                      </span>
                    )}
                  </button>

                  {alertsOpen && (
                    <div className="absolute right-0 mt-2 w-[330px] sm:w-[390px] bg-white rounded-3xl border border-[#CBE4FC] shadow-2xl overflow-hidden z-50">
                      <div className="px-4 py-3.5 bg-[#F4FAFF] border-b border-[#DCEEFB] flex items-center justify-between">
                        <div>
                          <p className="text-xs font-extrabold text-[#0E2A47]">
                            Kitchen & Store Alert Center
                          </p>
                          <p className="text-[11px] text-[#557494]">
                            Live low-stock, expiry & customer activity
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={loadAlerts}
                            aria-label="Refresh alerts"
                            className="p-1.5 rounded-full hover:bg-[#EBF5FE] text-[#1565C0]"
                          >
                            <RefreshCw
                              className={`w-3.5 h-3.5 ${refreshingAlerts ? 'animate-spin' : ''}`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => setAlertsOpen(false)}
                            aria-label="Close alerts"
                            className="p-1.5 rounded-full hover:bg-[#EBF5FE] text-[#557494]"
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
                                Low & Out of Stock ({alerts.stockAlerts.length})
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
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#2E9E52] hover:bg-[#1E7E3D] disabled:opacity-50 text-white text-[11px] font-extrabold flex-shrink-0"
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
                              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold transition-colors"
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
                              All stock levels & batches are healthy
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
                    </div>
                  )}
                </div>
              </div>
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
