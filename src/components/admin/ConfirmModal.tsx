import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  eyebrow?: string;
  title: string;
  description: string;
  preview?: React.ReactNode;
  confirmLabel?: string;
  loadingLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  icon?: 'trash' | 'alert';
  loading?: boolean;
  error?: string | null;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  onClose,
  onConfirm,
  eyebrow = 'Nutri Elan Foods · Confirm Action',
  title,
  description,
  preview,
  confirmLabel = 'Confirm',
  loadingLabel = 'Processing...',
  cancelLabel = 'Cancel',
  variant = 'danger',
  icon = 'trash',
  loading = false,
  error = null,
}) => {
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const descId = useId();
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const loadingRef = useRef(loading);

  useEffect(() => {
    onCloseRef.current = onClose;
    loadingRef.current = loading;
  }, [onClose, loading]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      cancelBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loadingRef.current) {
        e.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!mounted) return null;

  const isDanger = variant === 'danger';
  const IconComp = icon === 'alert' ? AlertTriangle : Trash2;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => {
            if (!loading) onClose();
          }}
          className="fixed inset-0 z-[100] bg-[#06142B]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white rounded-3xl border border-[#CBE4FC] shadow-[0_28px_70px_-16px_rgba(10,37,77,0.38)] overflow-hidden"
          >
            {/* Signature Top Accent Bar */}
            <div
              aria-hidden="true"
              className={`h-1.5 w-full bg-gradient-to-r ${
                isDanger
                  ? 'from-[#DC2626] via-[#EF4444] to-[#F59E0B]'
                  : 'from-[#0E3F8A] via-[#1565C0] to-[#4AA3F7]'
              }`}
            />

            {/* Soft Top Atmospheric Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1.5 h-32 pointer-events-none"
              style={{
                background: isDanger
                  ? 'radial-gradient(ellipse 68% 60% at 50% 0%, rgba(254, 202, 202, 0.38), transparent 72%)'
                  : 'radial-gradient(ellipse 68% 60% at 50% 0%, rgba(190, 224, 253, 0.45), transparent 72%)',
              }}
            />

            {/* Dismiss Button */}
            <button
              type="button"
              disabled={loading}
              onClick={onClose}
              aria-label="Close confirmation dialog"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#F2F8FE] hover:bg-[#E3F1FD] text-[#557494] hover:text-[#0E2A47] flex items-center justify-center transition-colors disabled:opacity-40"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Centered Dialog Content */}
            <div className="relative px-6 sm:px-7 pt-7 pb-6 text-center">
              <div
                className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center border ${
                  isDanger
                    ? 'bg-gradient-to-br from-[#FFF1F2] to-[#FFE4E6] border-[#FECACA] text-[#DC2626] shadow-[0_10px_24px_-10px_rgba(220,38,38,0.35)]'
                    : 'bg-gradient-to-br from-[#EBF5FE] to-[#D6EBFE] border-[#CBE4FC] text-[#1565C0] shadow-[0_10px_24px_-10px_rgba(21,101,192,0.3)]'
                }`}
              >
                <IconComp className="w-6 h-6" />
              </div>

              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#557494] mb-1.5">
                {eyebrow}
              </p>

              <h2
                id={titleId}
                className="font-sans text-lg sm:text-xl font-extrabold text-[#0E2A47] tracking-tight"
              >
                {title}
              </h2>

              {preview && <div className="mt-4">{preview}</div>}

              <p
                id={descId}
                className="mt-3.5 text-xs sm:text-[13px] text-[#557494] leading-relaxed max-w-sm mx-auto"
              >
                {description}
              </p>

              {error && (
                <p className="mt-4 px-3.5 py-2 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-xs font-semibold text-[#C2410C]">
                  {error}
                </p>
              )}
            </div>

            {/* Action Footer */}
            <div className="px-6 sm:px-7 py-4 bg-[#F7FBFF] border-t border-[#E6F2FC] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
              <button
                ref={cancelBtnRef}
                type="button"
                disabled={loading}
                onClick={onClose}
                className="flex-1 py-2.5 px-5 rounded-full bg-white hover:bg-[#EBF5FE] border border-[#CBE4FC] text-[#0E2A47] text-xs font-bold transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#1565C0]/30"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={onConfirm}
                className={`flex-1 py-2.5 px-5 rounded-full text-white text-xs font-extrabold transition-all disabled:opacity-60 inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 ${
                  isDanger
                    ? 'bg-gradient-to-r from-[#DC2626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] shadow-[0_10px_24px_-8px_rgba(220,38,38,0.5)] focus:ring-[#DC2626]/30'
                    : 'bg-gradient-to-r from-[#0E3F8A] to-[#1565C0] hover:from-[#0A254D] hover:to-[#0C458F] shadow-[0_10px_24px_-8px_rgba(21,101,192,0.5)] focus:ring-[#1565C0]/30'
                }`}
              >
                {loading ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                    <span>{loadingLabel}</span>
                  </>
                ) : (
                  <>
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{confirmLabel}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
