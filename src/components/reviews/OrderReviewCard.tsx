import React, { useState, useEffect } from 'react';
import { Star, CheckCircle2, MessageCircle, Send, Sparkles } from 'lucide-react';

export interface SavedOrderReview {
  orderId: string;
  rating: number;
  tags: string[];
  comment: string;
  reviewerName: string;
  submittedAt: string;
}

const REVIEWS_STORAGE_KEY = 'nutrielan_order_reviews_v1';

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair Experience',
  3: 'Good Experience',
  4: 'Very Good!',
  5: 'Loved It!',
};

const QUICK_TAGS = [
  'Easy Ordering',
  'Clear Ingredients',
  'Fast Mobile Checkout',
  'Great Variety',
  'Love Clean Labels',
];

export function getSavedReview(orderId: string): SavedOrderReview | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, SavedOrderReview>;
    return map[orderId] || null;
  } catch {
    return null;
  }
}

function persistReview(review: SavedOrderReview) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    const map: Record<string, SavedOrderReview> = raw ? JSON.parse(raw) : {};
    map[review.orderId] = review;
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

interface OrderReviewCardProps {
  orderId: string;
  reviewerName?: string;
  compact?: boolean;
  onSubmitted?: (review: SavedOrderReview) => void;
}

export const OrderReviewCard: React.FC<OrderReviewCardProps> = ({
  orderId,
  reviewerName = 'Verified Parent',
  compact = false,
  onSubmitted,
}) => {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedReview, setSavedReview] = useState<SavedOrderReview | null>(null);

  useEffect(() => {
    const existing = getSavedReview(orderId);
    if (existing) {
      setSavedReview(existing);
    }
  }, [orderId]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1) {
      setError('Please tap a star rating (1 to 5 stars) to continue.');
      return;
    }
    const cleanComment = comment.trim();
    if (cleanComment.length < 5) {
      setError('Please share a few honest words about your ordering experience (min 5 characters).');
      return;
    }
    if (cleanComment.length > 400) {
      setError('Please keep your review under 400 characters.');
      return;
    }

    const review: SavedOrderReview = {
      orderId,
      rating,
      tags: selectedTags,
      comment: cleanComment,
      reviewerName: reviewerName.trim() || 'Verified Parent',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    persistReview(review);
    fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: review.orderId,
        reviewerName: review.reviewerName,
        rating: review.rating,
        tags: review.tags,
        comment: review.comment,
      }),
    }).catch(() => {});
    setSavedReview(review);
    setError(null);
    onSubmitted?.(review);
  };

  if (savedReview) {
    const waShareUrl = `https://wa.me/919972387879?text=${encodeURIComponent(
      `Hi Nutri Elan Foods! Here is my honest ${savedReview.rating}/5 star review for order ${savedReview.orderId}:\n"${savedReview.comment}"${
        savedReview.tags.length > 0 ? `\nHighlights: ${savedReview.tags.join(', ')}` : ''
      }`
    )}`;

    return (
      <div
        className={`rounded-3xl bg-[#ECF9F2] border border-[#BBE5CE] text-left space-y-3 ${
          compact ? 'p-4' : 'p-6'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-[#1E6B47]">
            <CheckCircle2 className="w-5 h-5 text-[#2E9E52] flex-shrink-0" />
            <span className="font-sans text-sm font-extrabold">
              Thank you for your honest review!
            </span>
          </div>
          <div className="inline-flex items-center gap-0.5 text-[#E59A2E]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= savedReview.rating ? 'fill-current text-[#E59A2E]' : 'text-[#CBD5E1]'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#0E2A47] leading-relaxed bg-white/80 rounded-2xl p-3.5 border border-[#D4EFE0]">
          &ldquo;{savedReview.comment}&rdquo;
        </p>

        {savedReview.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {savedReview.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-white text-[#1E6B47] border border-[#BBE5CE] text-[10px] font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-[11px] text-[#3B6B52]">
            Saved for Order <strong className="font-mono">{savedReview.orderId}</strong>
          </span>
          <a
            href={waShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2E9E52] hover:bg-[#227D40] text-white text-[11px] font-bold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Send to Founders on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  const activeStars = hoverRating || rating;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl bg-[#F7FBFF] border border-[#CBE4FC] text-left space-y-4 ${
        compact ? 'p-4 sm:p-5' : 'p-6 sm:p-7'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#1565C0]">
            <Sparkles className="w-3.5 h-3.5 text-[#E59A2E]" />
            <span>Rate Us &amp; Share an Honest Review</span>
          </span>
          <h2 className="font-sans text-base sm:text-lg font-extrabold text-[#0E2A47] mt-1">
            How was your Nutri Elan Foods experience?
          </h2>
          <p className="text-xs text-[#4A647E] mt-0.5">
            Your honest feedback helps two Bengaluru mothers make every pack and order even better.
          </p>
        </div>
      </div>

      {/* Interactive 5-Star Selector */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-1.5 bg-white px-3 py-2 rounded-2xl border border-[#DCEEFB]"
          role="radiogroup"
          aria-label="Rate your experience from 1 to 5 stars"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const lit = star <= activeStars;
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={rating === star}
                aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => {
                  setRating(star);
                  setError(null);
                }}
                className="p-1.5 rounded-full hover:scale-110 active:scale-95 transition-transform focus:outline-none"
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    lit
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'text-[#CBD5E1] hover:text-[#F59E0B]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {activeStars > 0 && (
          <span className="text-xs font-extrabold text-[#1565C0] bg-[#EBF5FE] px-3 py-1 rounded-full">
            {activeStars} / 5 · {RATING_LABELS[activeStars]}
          </span>
        )}
      </div>

      {/* Optional Quick Experience Chips */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#557494] block">
          What stood out? (Optional)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TAGS.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                  active
                    ? 'bg-[#1565C0] border-[#1565C0] text-white'
                    : 'bg-white border-[#CBE4FC] text-[#2B4C6F] hover:border-[#1565C0] hover:text-[#1565C0]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Honest Review Input */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor={`review-text-${orderId}`}
            className="text-xs font-bold text-[#0E2A47]"
          >
            Your Honest Review <span className="text-[#1565C0]">*</span>
          </label>
          <span className="font-mono text-[10px] text-[#557494]">
            {comment.trim().length}/400
          </span>
        </div>
        <textarea
          id={`review-text-${orderId}`}
          rows={3}
          maxLength={400}
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            setError(null);
          }}
          placeholder="Tell us honestly what you liked or what we can improve..."
          className="w-full px-4 py-3 rounded-2xl bg-white border border-[#CBE4FC] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/15 text-xs sm:text-sm text-[#0E2A47] placeholder:text-[#8CA3BA] focus:outline-none transition-all resize-none"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-[#C2410C] bg-[#FFF7ED] border border-[#FED7AA] px-3.5 py-2 rounded-xl">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1662C4] to-[#2B82E5] hover:from-[#0E4EA3] hover:to-[#1662C4] text-white text-xs font-extrabold shadow-sm transition-all active:scale-[0.98]"
      >
        <Send className="w-3.5 h-3.5" />
        <span>Submit Honest Review</span>
      </button>
    </form>
  );
};
