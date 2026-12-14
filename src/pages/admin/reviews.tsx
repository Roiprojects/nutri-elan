import React, { useEffect, useState, useCallback } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { StoreReview } from '../../types/admin';
import { Star, Check, EyeOff, Sparkles, Trash2, RefreshCw } from 'lucide-react';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'hidden'>('all');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StoreReview | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === 'all' ? '' : `?status=${filter}`;
      const res = await fetch(`/api/admin/reviews${qs}`);
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
      }
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const updateReview = async (id: string, patch: Partial<StoreReview>) => {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setReviews((prev) => prev.map((r) => (r.id === id ? data.review : r)));
      window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
      showNotice('Review updated & synced to storefront.');
    }
  };

  const requestDeleteReview = (rev: StoreReview) => {
    setDeleteTarget(rev);
    setDeleteError(null);
    setConfirmOpen(true);
  };

  const confirmDeleteReview = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/admin/reviews/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.error || 'Could not delete review. Please try again.');
        return;
      }
      setReviews((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      window.dispatchEvent(new CustomEvent('nutrielan:alerts-refresh'));
      setConfirmOpen(false);
      showNotice('Review deleted.');
    } catch {
      setDeleteError('Network error while deleting review. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  return (
    <AdminLayout
      title="Customer Reviews & Ratings"
      subtitle="Moderate honest reviews submitted via the post-order Rate Us flow"
      actions={
        <button
          type="button"
          onClick={fetchReviews}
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

      {/* Summary & Filter Bar */}
      <div className="relative bg-white rounded-3xl p-5 sm:p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] overflow-hidden flex flex-wrap items-center justify-between gap-4">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D97706] to-[#FBBF24]" />
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] text-[#D97706] flex items-center justify-center">
            <Star className="w-6 h-6 fill-current" />
          </div>
          <div>
            <span className="font-mono tabular-nums text-2xl font-extrabold text-[#0E2A47]">
              {avg} / 5.0
            </span>
            <p className="text-xs text-[#557494]">{reviews.length} family reviews shown</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'pending', 'approved', 'hidden'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-colors ${
                filter === st
                  ? 'bg-[#1565C0] text-white'
                  : 'bg-[#F4FAFF] text-[#4A647E] hover:bg-[#E3F1FD]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Review Cards */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-[#DCEEFB] text-center text-sm text-[#557494]">
            No customer reviews in this category yet.
          </div>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-[#D9E8F7] shadow-[0_12px_32px_-18px_rgba(14,42,71,0.16)] space-y-3.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FEF4DF] to-[#FDE68A] text-[#92400E] font-mono text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                    {rev.reviewerName.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-sm font-extrabold text-[#0E2A47]">
                      {rev.reviewerName}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#1565C0] bg-[#EBF5FE] px-2.5 py-0.5 rounded-full">
                      Order {rev.orderId}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                        rev.status === 'approved'
                          ? 'bg-[#ECF9F2] text-[#1E6B47]'
                          : rev.status === 'pending'
                          ? 'bg-[#FEF4DF] text-[#9A6310]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {rev.status}
                    </span>
                    {rev.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFDF2] border border-[#E8C57B] text-[#9A6310] text-[10px] font-bold">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[#E59A2E]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating ? 'fill-current' : 'text-slate-200'
                        }`}
                      />
                    ))}
                    <span className="ml-1.5 text-[11px] text-[#557494]">
                      {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {rev.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => updateReview(rev.id, { status: 'approved' })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-xs font-bold"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => updateReview(rev.id, { featured: !rev.featured })}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border ${
                      rev.featured
                        ? 'bg-[#FEF4DF] border-[#E8C57B] text-[#9A6310]'
                        : 'bg-white border-[#CBE4FC] text-[#1565C0]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{rev.featured ? 'Unfeature' : 'Feature'}</span>
                  </button>
                  {rev.status !== 'hidden' && (
                    <button
                      type="button"
                      onClick={() => updateReview(rev.id, { status: 'hidden' })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F4FAFF] hover:bg-[#E3F1FD] text-[#557494] text-xs font-bold"
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => requestDeleteReview(rev)}
                    aria-label="Delete review"
                    className="p-2 rounded-full text-[#8CA3BA] hover:text-[#B42318] hover:bg-[#FFF1F2]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="font-serif italic text-base text-[#0E2A47] leading-relaxed bg-[#FFFDF6] rounded-2xl p-4 border border-[#F1DDA8]">
                &ldquo;{rev.comment}&rdquo;
              </p>

              {rev.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {rev.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-white border border-[#CBE4FC] text-[10px] font-bold text-[#2B4C6F]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDeleteReview}
        eyebrow="Nutri Elan Foods · Customer Reviews"
        title="Delete this review permanently?"
        description="This customer review will be permanently removed from the admin portal and will no longer appear on the storefront."
        confirmLabel="Delete Review"
        loadingLabel="Deleting..."
        loading={deleting}
        error={deleteError}
        preview={
          deleteTarget && (
            <div className="rounded-2xl border border-[#F1DDA8] bg-[#FFFDF6] p-3.5 max-w-sm mx-auto text-left space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#0E2A47] truncate">
                  {deleteTarget.reviewerName}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[#E59A2E] flex-shrink-0">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= deleteTarget.rating ? 'fill-current' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </span>
              </div>
              <p className="text-xs text-[#4A647E] line-clamp-2">
                &ldquo;{deleteTarget.comment}&rdquo;
              </p>
              <span className="inline-block font-mono text-[10px] font-bold text-[#1565C0]">
                Order {deleteTarget.orderId}
              </span>
            </div>
          )
        }
      />
    </AdminLayout>
  );
}
