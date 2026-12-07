import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StoreSettings } from '../../types/admin';
import {
  Check,
  Save,
  Megaphone,
  Truck,
  Bell,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  Building2,
  AlertCircle,
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Change Password Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setSettings(data.settings);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
        setToast('Store settings saved & synced to live storefront!');
        setTimeout(() => setToast(null), 4000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (newPassword.length < 8) {
      setPwError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New password and confirm password do not match.');
      return;
    }

    setPwSaving(true);
    try {
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwError(data.error || 'Could not update password.');
        return;
      }
      setPwSuccess('Founder login password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setPwError('Network error while updating password.');
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Store Settings"
      subtitle="Manage your official brand profile, website announcement bar, checkout rules, and founder login password"
    >
      {toast && (
        <div className="px-4 py-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs font-bold text-[#1E6B47] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2E9E52]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Unified Business Profile + Website Controls (or crisp skeleton while loading) */}
        {!settings ? (
          <div className="lg:col-span-7 space-y-6">
            <div className="h-[460px] rounded-3xl bg-white border border-[#D9E8F7] animate-pulse" />
            <div className="h-52 rounded-3xl bg-white border border-[#D9E8F7] animate-pulse" />
          </div>
        ) : (
          <form onSubmit={handleSave} className="lg:col-span-7 space-y-6 text-xs">
            {/* Section 1: Official Brand Profile */}
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1565C0] to-[#4AA3F7]" />
              <div className="flex items-center gap-2.5 border-b border-[#EFF6FC] pb-3.5">
                <span className="w-8 h-8 rounded-xl bg-[#EBF5FE] text-[#1565C0] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Official Nutri Elan Foods Profile
                  </h2>
                  <p className="text-[11px] text-[#557494]">
                    Printed on storefront footer, contact desk, and GST tax invoices
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">Company Name</label>
                  <input
                    type="text"
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Primary Contact Phone
                  </label>
                  <input
                    type="text"
                    value={settings.supportPhone}
                    onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">Support Email</label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    WhatsApp Number (91...)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Official Street Address (Bengaluru)
                  </label>
                  <textarea
                    rows={2}
                    value={settings.streetAddress}
                    onChange={(e) => setSettings({ ...settings, streetAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">Business Hours</label>
                  <input
                    type="text"
                    value={settings.businessHours || ''}
                    onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
                    placeholder="Mon – Sat · 9:00 AM – 6:30 PM IST"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    GSTIN (for Tax Invoices)
                  </label>
                  <input
                    type="text"
                    value={settings.gstNumber || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, gstNumber: e.target.value.toUpperCase() })
                    }
                    placeholder="Optional e.g. 29AABCN1234F1Z5"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">Dispatch Timeline</label>
                  <input
                    type="text"
                    value={settings.dispatchTimeline}
                    onChange={(e) =>
                      setSettings({ ...settings, dispatchTimeline: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Kitchen Pickup PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={settings.pickupPincode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        pickupPincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    FSSAI Marketing Lic
                  </label>
                  <input
                    type="text"
                    value={settings.fssaiMarketing}
                    onChange={(e) => setSettings({ ...settings, fssaiMarketing: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">FSSAI Mfg Lic</label>
                  <input
                    type="text"
                    value={settings.fssaiManufacturing}
                    onChange={(e) =>
                      setSettings({ ...settings, fssaiManufacturing: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Website Top Announcement Bar */}
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] to-[#FBBF24]" />
              <div className="flex items-center justify-between gap-3 border-b border-[#EFF6FC] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                    <Megaphone className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                      Storefront Announcement Bar
                    </h2>
                    <p className="text-[11px] text-[#557494]">
                      Top promotional ribbon displayed across the live website
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.announcementVisible}
                  onClick={() =>
                    setSettings({
                      ...settings,
                      announcementVisible: !settings.announcementVisible,
                    })
                  }
                  className="inline-flex items-center gap-2.5 focus:outline-none"
                >
                  <span className="font-bold text-[#0E2A47]">
                    {settings.announcementVisible ? 'Live' : 'Hidden'}
                  </span>
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                      settings.announcementVisible ? 'bg-[#2E9E52]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        settings.announcementVisible ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Top Bar Announcement Text
                  </label>
                  <input
                    type="text"
                    value={settings.announcementText || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementText: e.target.value })
                    }
                    placeholder="Small-Batch Bengaluru • Dispatched in 3–4 Days • 10% OFF ₹399+"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Highlight Promo Code
                  </label>
                  <input
                    type="text"
                    value={settings.announcementPromoCode || ''}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        announcementPromoCode: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="DASARA10"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold uppercase"
                  />
                </div>
              </div>

              {settings.announcementVisible && (
                <div className="rounded-xl bg-[#1565C0] text-white px-4 py-2 text-[11px] flex flex-wrap items-center justify-center gap-2 text-center">
                  <span>{settings.announcementText}</span>
                  {settings.announcementPromoCode && (
                    <span className="px-2 py-0.5 rounded-full bg-[#2E9E52] font-mono font-bold text-[10px]">
                      {settings.announcementPromoCode}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Section 3: Checkout, Shipping & Alert Rules */}
            <div className="relative bg-white rounded-3xl p-6 sm:p-7 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E8E4A] to-[#4ADE80]" />
              <div className="flex items-center gap-2.5 border-b border-[#EFF6FC] pb-3.5">
                <span className="w-8 h-8 rounded-xl bg-[#ECF9F2] text-[#1E6B47] flex items-center justify-center">
                  <Truck className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-sans text-base font-extrabold text-[#0E2A47]">
                    Checkout, Delivery &amp; Alert Rules
                  </h2>
                  <p className="text-[11px] text-[#557494]">
                    Control Cash on Delivery, Free Shipping thresholds, and stock alerts
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.codEnabled}
                  onClick={() => setSettings({ ...settings, codEnabled: !settings.codEnabled })}
                  className="text-left flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F7FAFE] hover:bg-[#EBF5FE] border border-[#DCEEFB] transition-colors"
                >
                  <div>
                    <span className="block font-extrabold text-[#0E2A47]">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[11px] text-[#557494]">
                      Allow shoppers to pay at doorstep
                    </span>
                  </div>
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center flex-shrink-0 ${
                      settings.codEnabled ? 'bg-[#2E9E52]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        settings.codEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.lowStockAlertEnabled}
                  onClick={() =>
                    setSettings({
                      ...settings,
                      lowStockAlertEnabled: !settings.lowStockAlertEnabled,
                    })
                  }
                  className="text-left flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F7FAFE] hover:bg-[#EBF5FE] border border-[#DCEEFB] transition-colors"
                >
                  <div>
                    <span className="block font-extrabold text-[#0E2A47] flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-[#1565C0]" />
                      Low-Stock &amp; Expiry Alerts
                    </span>
                    <span className="text-[11px] text-[#557494]">
                      Show alert bell badges for low packs
                    </span>
                  </div>
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center flex-shrink-0 ${
                      settings.lowStockAlertEnabled ? 'bg-[#2E9E52]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        settings.lowStockAlertEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>

                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    COD Handling Fee (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={250}
                    value={settings.codExtraFee}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        codExtraFee: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0E2A47] mb-1">
                    Free Shipping Threshold (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={25000}
                    value={settings.freeShippingAbove}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        freeShippingAbove: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-mono font-bold"
                  />
                  <p className="text-[10px] text-[#557494] mt-1">
                    Set to <strong>0</strong> to charge Shiprocket PIN-code rates on all orders.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold shadow-sm"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Saving Changes...' : 'Save All Store Settings'}</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Right 5 Cols: Founder Password & Live Sync Info */}
        <div className="lg:col-span-5 space-y-5">
          {/* Change Admin Password */}
          <form
            onSubmit={handleChangePassword}
            className="relative bg-white rounded-3xl p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden space-y-4 text-xs"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0A254D] to-[#1565C0]" />
            <div className="flex items-center justify-between border-b border-[#EFF6FC] pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#1565C0]" />
                <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                  Change Founder Password
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswords((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1565C0] hover:underline"
              >
                {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showPasswords ? 'Hide' : 'Show'}</span>
              </button>
            </div>

            {pwError && (
              <div className="p-3 rounded-xl bg-[#FFF5F5] border border-[#FECACA] text-[#B42318] font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{pwError}</span>
              </div>
            )}

            {pwSuccess && (
              <div className="p-3 rounded-xl bg-[#ECF9F2] border border-[#BBE5CE] text-[#1E6B47] font-bold flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>{pwSuccess}</span>
              </div>
            )}

            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Current Password</label>
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">
                New Password (min 8 chars)
              </label>
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter strong new password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#0E2A47] mb-1">Confirm New Password</label>
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC]"
              />
            </div>

            <button
              type="submit"
              disabled={pwSaving}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#0E2A47] hover:bg-[#1565C0] disabled:opacity-60 text-white text-xs font-extrabold transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{pwSaving ? 'Updating Password...' : 'Update Founder Password'}</span>
            </button>
          </form>

          {/* Live Sync Guide (Business-Only, No Tech Jargon) */}
          <div className="bg-gradient-to-br from-[#F4FAFF] to-[#EBF5FE] rounded-3xl p-6 border border-[#CBE4FC] space-y-3 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1565C0]" />
              <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                Instant Storefront Sync
              </h3>
            </div>
            <p className="text-[#456382] leading-relaxed">
              Every update you save here automatically reflects across your live Nutri Elan Foods
              website and printed GST invoices:
            </p>
            <ul className="space-y-2 text-[#2B4C6F]">
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#2E9E52] mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Contact & Address:</strong> Updates Footer, Contact page, and Invoice
                  headers automatically.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#2E9E52] mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Announcement Bar:</strong> Toggle seasonal offers or festive codes
                  without touching code.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#2E9E52] mt-0.5 flex-shrink-0" />
                <span>
                  <strong>COD & Shipping:</strong> Switch COD on/off or activate Free Shipping
                  thresholds in one click.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-[#2E9E52] mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Low-Stock Alerts:</strong> Automatic Alerts Bell badges, Inventory
                  banners, 1-click restocking, and founder alert emails when orders cross your
                  stock threshold.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
