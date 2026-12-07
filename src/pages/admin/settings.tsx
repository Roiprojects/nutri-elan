import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { StoreSettings } from '../../types/admin';
import { Check, Truck, Database, ShieldCheck, Save } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [storageInfo, setStorageInfo] = useState<{
    mode: string;
    label: string;
    persistentAcrossColdStarts: boolean;
  } | null>(null);
  const [integrations, setIntegrations] = useState<{
    shiprocketConfigured: boolean;
    pickupPincodeEnv: string | null;
    customAdminPassword: boolean;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setSettings(data.settings);
        setStorageInfo(data.storage);
        setIntegrations(data.integrations);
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
        setToast('Store settings saved successfully.');
        setTimeout(() => setToast(null), 3500);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Store Settings & Integrations"
      subtitle="Update official business address, phone, dispatch SLA, and monitor Shiprocket / Database status"
    >
      {toast && (
        <div className="px-4 py-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs font-bold text-[#1E6B47] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2E9E52]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editable Business Profile */}
        {settings && (
          <form
            onSubmit={handleSave}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-[#DCEEFB] shadow-2xs space-y-4 text-xs"
          >
            <h2 className="font-sans text-base font-extrabold text-[#0E2A47] border-b border-[#EFF6FC] pb-3">
              Official Nutri Elan Foods Profile
            </h2>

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
                <label className="block font-bold text-[#0E2A47] mb-1">Primary Contact Phone</label>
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
                <label className="block font-bold text-[#0E2A47] mb-1">WhatsApp Number (91...)</label>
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
                <label className="block font-bold text-[#0E2A47] mb-1">Dispatch Timeline</label>
                <input
                  type="text"
                  value={settings.dispatchTimeline}
                  onChange={(e) => setSettings({ ...settings, dispatchTimeline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFF] border border-[#CBE4FC] font-semibold"
                />
              </div>
              <div>
                <label className="block font-bold text-[#0E2A47] mb-1">
                  Shiprocket Pickup PIN Code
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
                <label className="block font-bold text-[#0E2A47] mb-1">FSSAI Marketing Lic</label>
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

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1565C0] hover:bg-[#0C458F] disabled:opacity-60 text-white text-xs font-extrabold shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Business Profile'}</span>
            </button>
          </form>
        )}

        {/* Integrations & Environment Readiness Panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1565C0]" />
                <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                  Shiprocket API Integration
                </h3>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  integrations?.shiprocketConfigured
                    ? 'bg-[#ECF9F2] text-[#1E6B47]'
                    : 'bg-[#FEF4DF] text-[#9A6310]'
                }`}
              >
                {integrations?.shiprocketConfigured ? 'Live API Connected' : 'PIN-Zone Fallback'}
              </span>
            </div>
            <p className="text-xs text-[#557494] leading-relaxed">
              Add these environment variables in Vercel Project Settings to automatically switch
              both Checkout rates and 1-click Admin AWB creation to your live Shiprocket account:
            </p>
            <div className="rounded-xl bg-[#F4FAFF] border border-[#DCEEFB] p-3 font-mono text-[11px] text-[#0E2A47] space-y-1">
              <div>SHIPROCKET_EMAIL=api-user@nutrielan.com</div>
              <div>SHIPROCKET_PASSWORD=your-api-password</div>
              <div>SHIPROCKET_PICKUP_PINCODE=560050</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#1565C0]" />
                <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                  Backend Database Mode
                </h3>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  storageInfo?.persistentAcrossColdStarts
                    ? 'bg-[#ECF9F2] text-[#1E6B47]'
                    : 'bg-[#EBF5FE] text-[#1565C0]'
                }`}
              >
                {storageInfo?.mode === 'cloud_kv' ? 'Cloud KV Active' : 'JSON Store Active'}
              </span>
            </div>
            <p className="text-xs text-[#557494] leading-relaxed">
              Active backend: <strong className="text-[#0E2A47]">{storageInfo?.label}</strong>. For
              permanent cloud persistence across Vercel serverless cold starts, connect Upstash
              Redis / Vercel KV:
            </p>
            <div className="rounded-xl bg-[#F4FAFF] border border-[#DCEEFB] p-3 font-mono text-[11px] text-[#0E2A47] space-y-1">
              <div>KV_REST_API_URL=https://...</div>
              <div>KV_REST_API_TOKEN=...</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#DCEEFB] shadow-2xs space-y-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2E9E52]" />
              <h3 className="font-sans text-sm font-extrabold text-[#0E2A47]">
                Admin Security Env Vars
              </h3>
            </div>
            <p className="text-xs text-[#557494] leading-relaxed">
              Override default founder login credentials anytime in Vercel Settings via{' '}
              <code className="font-mono text-[#1565C0]">ADMIN_EMAIL</code>,{' '}
              <code className="font-mono text-[#1565C0]">ADMIN_PASSWORD</code>, and{' '}
              <code className="font-mono text-[#1565C0]">ADMIN_SESSION_SECRET</code>.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
