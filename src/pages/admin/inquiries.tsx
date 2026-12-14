import React, { useEffect, useState, useCallback } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { ContactInquiry } from '../../types/admin';
import { Mail, MessageCircle, Check, Trash2, RefreshCw, Phone } from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [filter, setFilter] = useState<'all' | 'new' | 'in_progress' | 'resolved'>('all');
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactInquiry | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === 'all' ? '' : `?status=${filter}`;
      const res = await fetch(`/api/admin/inquiries${qs}`);
      if (res.ok) {
        const data = await res.json();
        const list: ContactInquiry[] = data.inquiries || [];
        setInquiries(list);
        const map: Record<string, string> = {};
        for (const item of list) {
          map[item.id] = item.adminNote || '';
        }
        setNotes(map);
      }
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const updateInquiry = async (id: string, patch: Partial<ContactInquiry>) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setInquiries((prev) => prev.map((i) => (i.id === id ? data.inquiry : i)));
      window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
      showNotice('Inquiry updated.');
    }
  };

  const requestDeleteInquiry = (inq: ContactInquiry) => {
    setDeleteTarget(inq);
    setDeleteError(null);
    setConfirmOpen(true);
  };

  const confirmDeleteInquiry = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.error || 'Could not delete inquiry. Please try again.');
        return;
      }
      setInquiries((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
      setConfirmOpen(false);
      showNotice('Inquiry removed.');
    } catch {
      setDeleteError('Network error while deleting inquiry. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Parent Inquiries & Bulk Leads"
      subtitle="Respond to Contact Us messages, allergen queries, and school/wholesale requests"
      actions={
        <button
          type="button"
          onClick={fetchInquiries}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#F2F8FE] border border-[#CBE4FC] text-xs font-bold text-[#1565C0]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      }
    >
      {toast && (
        <div className="px-4 py-3 rounded-2xl bg-[#ECF9F2] border border-[#BBE5CE] text-xs font-bold text-[#1E6B47] flex items-center gap-2">
          <Check className="w-4 h-4 text-[#2E9E52]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl p-4 border border-[#DCEEFB] flex flex-wrap gap-1.5">
        {(
          [
            ['all', 'All Inquiries'],
            ['new', 'New'],
            ['in_progress', 'In Progress'],
            ['resolved', 'Resolved'],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setFilter(val)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              filter === val
                ? 'bg-[#1565C0] text-white'
                : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-[#DCEEFB] text-center text-sm text-[#557494]">
            No inquiries in this view.
          </div>
        ) : (
          inquiries.map((inq) => {
            const digits = inq.phone.replace(/\D/g, '');
            const waPhone = digits.length === 10 ? `91${digits}` : digits;
            return (
              <div
                key={inq.id}
                className={`bg-white rounded-3xl p-5 sm:p-6 border border-[#D9E8F7] border-l-4 shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] space-y-4 ${
                  inq.status === 'new'
                    ? 'border-l-[#D97706]'
                    : inq.status === 'in_progress'
                    ? 'border-l-[#1565C0]'
                    : 'border-l-[#2E9E52]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] text-[#1565C0] font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                      {inq.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0]?.toUpperCase() || '')
                        .join('')}
                    </span>
                    <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-sans text-base font-extrabold text-[#0E2A47]">
                        {inq.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF5FE] text-[#1565C0]">
                        {inq.subject}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          inq.status === 'new'
                            ? 'bg-[#FEF4DF] text-[#9A6310]'
                            : inq.status === 'in_progress'
                            ? 'bg-[#E0F2FE] text-[#0369A1]'
                            : 'bg-[#ECF9F2] text-[#1E6B47]'
                        }`}
                      >
                        {inq.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#557494]">
                      <span>{inq.email}</span>
                      {inq.phone && (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3" />
                          {inq.phone}
                        </span>
                      )}
                      <span>
                        {new Date(inq.createdAt).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {waPhone && (
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Hi ${inq.name}, thank you for contacting Nutri Elan Foods regarding "${inq.subject}"!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <a
                      href={`mailto:${inq.email}?subject=${encodeURIComponent(
                        `Re: ${inq.subject} — Nutri Elan Foods`
                      )}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EBF5FE] hover:bg-[#1565C0] text-[#1565C0] hover:text-white text-xs font-bold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </a>
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiry(inq.id, {
                          status: e.target.value as ContactInquiry['status'],
                        })
                      }
                      aria-label="Update inquiry status"
                      className="px-3 py-1.5 rounded-full bg-[#F7FBFF] border border-[#CBE4FC] text-xs font-bold text-[#0E2A47]"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => requestDeleteInquiry(inq)}
                      aria-label="Delete inquiry"
                      className="p-1.5 rounded-full text-[#8CA3BA] hover:text-[#B42318] hover:bg-[#FFF1F2]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#0E2A47] leading-relaxed bg-[#F7FBFF] rounded-2xl p-4 border border-[#E6F2FC]">
                  {inq.message}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={notes[inq.id] ?? ''}
                    onChange={(e) => setNotes((prev) => ({ ...prev, [inq.id]: e.target.value }))}
                    placeholder="Add internal team note (e.g. Sent bulk quotation on WhatsApp)..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAFCFF] border border-[#DCEEFB] text-xs text-[#0E2A47]"
                  />
                  <button
                    type="button"
                    onClick={() => updateInquiry(inq.id, { adminNote: notes[inq.id] || '' })}
                    className="px-4 py-2 rounded-xl bg-[#1565C0] hover:bg-[#0C458F] text-white text-xs font-bold flex-shrink-0"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDeleteInquiry}
        eyebrow="Nutri Elan Foods · Inquiries"
        title="Delete this inquiry?"
        description="This message and any internal team notes attached to it will be permanently deleted."
        confirmLabel="Delete Inquiry"
        loadingLabel="Deleting..."
        loading={deleting}
        error={deleteError}
        preview={
          deleteTarget && (
            <div className="rounded-2xl border border-[#CBE4FC] bg-[#F7FBFF] p-3.5 max-w-sm mx-auto text-left space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#0E2A47] truncate">
                  {deleteTarget.name}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF5FE] text-[#1565C0] truncate max-w-[140px]">
                  {deleteTarget.subject}
                </span>
              </div>
              <p className="text-[11px] text-[#557494] truncate">{deleteTarget.email}</p>
            </div>
          )
        }
      />
    </AdminLayout>
  );
}
