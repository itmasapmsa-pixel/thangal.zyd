import { useState } from 'react';
import { Check, Copy, Instagram, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT_NUMBER, INSTAGRAM_ID, STUDIO_NAME } from '../types/studio';

interface FloatingContactButtonProps {
  onOpenContact: () => void;
}

export function FloatingContactButton({ onOpenContact }: FloatingContactButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<'phone' | 'insta' | null>(null);

  const copyValue = async (val: string, field: 'phone' | 'insta') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(field);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      // Ignore if unavailable
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-2xl studio-glass p-4 border border-white/15 shadow-2xl">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <span className="font-display text-sm font-bold text-white">
              {STUDIO_NAME}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#07080D] p-2.5 border border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <Phone className="h-4 w-4 text-[#93C5FD] shrink-0" />
                <span className="font-mono-tabular text-xs font-semibold text-white truncate">
                  {CONTACT_NUMBER}
                </span>
              </div>
              <button
                type="button"
                onClick={() => copyValue(CONTACT_NUMBER, 'phone')}
                className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-white hover:bg-white/15 shrink-0"
              >
                {copied === 'phone' ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copied === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#07080D] p-2.5 border border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <Instagram className="h-4 w-4 text-[#C4B5FD] shrink-0" />
                <span className="font-mono-tabular text-xs font-semibold text-white truncate">
                  {INSTAGRAM_ID}
                </span>
              </div>
              <button
                type="button"
                onClick={() => copyValue(INSTAGRAM_ID, 'insta')}
                className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-white hover:bg-white/15 shrink-0"
              >
                {copied === 'insta' ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copied === 'insta' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenContact();
              }}
              className="block w-full text-center rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] py-2 text-xs font-semibold text-white hover:brightness-110 transition-all"
            >
              Open Contact Form
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Number and Instagram ID"
        className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-4 py-3 text-xs sm:text-sm font-bold text-white studio-accent-glow hover:brightness-110 transition-all whitespace-nowrap"
      >
        <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
        <span className="font-mono-tabular">{CONTACT_NUMBER}</span>
      </button>
    </div>
  );
}
