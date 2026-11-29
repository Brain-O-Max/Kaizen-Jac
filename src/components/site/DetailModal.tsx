'use client';

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DetailModalProps {
  // Small label at the top (category, tag…).
  label?: string;
  labelClass?: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

// "View Details" popup: closes on Esc, the ✕ button or a click outside, and stops the page behind from scrolling.
export default function DetailModal({ label, labelClass = 'text-blue-400', title, onClose, children, footer }: DetailModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[92vh] flex flex-col bg-slate-900 border border-slate-800 rounded-t-2xl sm:rounded-2xl shadow-2xl text-white"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-slate-800">
          <span className={`text-xs font-bold uppercase tracking-wider truncate ${labelClass}`}>{label}</span>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-4">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          {children}
        </div>

        {footer && <div className="px-5 py-3 border-t border-slate-800 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
