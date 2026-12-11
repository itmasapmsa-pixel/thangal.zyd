import { useState } from 'react';
import { Check, Copy, Instagram, Phone, ArrowRight, X } from 'lucide-react';
import { CONTACT_NUMBER, INSTAGRAM_ID, STUDIO_NAME } from '../types/studio';

interface OrderContactModalProps {
  isOpen: boolean;
  serviceLabel: string;
  onClose: () => void;
  onProceedToForm: (serviceLabel: string) => void;
}

export function OrderContactModal({
  isOpen,
  serviceLabel,
  onClose,
  onProceedToForm,
}: OrderContactModalProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'insta' | null>(null);

  if (!isOpen) return null;

  const copyValue = async (value: string, field: 'phone' | 'insta') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Direct Studio Order & Contact"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl studio-glass p-6 sm:p-7 border border-white/15 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-8">
          <p className="text-xs font-medium text-[#A78BFA] tracking-wide">
            {STUDIO_NAME}
          </p>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Order {serviceLabel}
          </h3>
          <p className="text-sm text-zinc-400 mt-1.5">
            Message us on WhatsApp or Instagram using the number and ID below, or fill out the project brief form.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#07080D] border border-white/10 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#93C5FD]">
                <Phone className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-zinc-400">WhatsApp Number</p>
                <p className="font-mono-tabular text-base font-semibold text-white truncate">
                  {CONTACT_NUMBER}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyValue(CONTACT_NUMBER, 'phone')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Number
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#07080D] border border-white/10 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#C4B5FD]">
                <Instagram className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-zinc-400">Instagram ID</p>
                <p className="font-mono-tabular text-sm font-semibold text-white truncate">
                  {INSTAGRAM_ID}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyValue(INSTAGRAM_ID, 'insta')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedField === 'insta' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy ID
                </>
              )}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onProceedToForm(serviceLabel);
          }}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
        >
          Fill Project Brief Form
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
