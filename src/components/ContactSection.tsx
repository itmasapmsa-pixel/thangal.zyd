import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Instagram, Phone, Send, AlertCircle } from 'lucide-react';
import {
  ALL_SERVICE_OPTIONS,
  CONTACT_NUMBER,
  INSTAGRAM_ID,
  STUDIO_NAME,
} from '../types/studio';

interface ContactSectionProps {
  preselectedService: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState<string>(
    preselectedService || ALL_SERVICE_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'phone' | 'insta' | 'brief' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const matched = ALL_SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedService.toLowerCase())
      );
      if (matched) {
        setService(matched);
      } else if (preselectedService.toLowerCase().includes('poster')) {
        setService(ALL_SERVICE_OPTIONS[5]);
      } else {
        setService(ALL_SERVICE_OPTIONS[0]);
      }
    }
  }, [preselectedService]);

  const copyText = async (text: string, key: 'phone' | 'insta' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please describe your project requirements.');
      return;
    }

    const formatted = `Hello ${STUDIO_NAME},\nName: ${name.trim()}\nService: ${service}\nProject Details: ${message.trim()}`;
    setSubmittedBrief(formatted);
  };

  return (
    <section id="contact" className="pt-6 pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Studio Contact Info (WhatsApp Number & Insta ID Only) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                Contact Studio
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Start Your Next Project
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Use our WhatsApp number or Instagram ID below, or prepare your project inquiry right here.
              </p>
            </div>

            <div className="rounded-2xl studio-surface p-6 space-y-5">
              <div>
                <p className="text-xs text-zinc-400">Studio</p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {STUDIO_NAME}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#93C5FD]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">WhatsApp Number</p>
                    <p className="font-mono-tabular text-lg font-bold text-white truncate">
                      {CONTACT_NUMBER}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyText(CONTACT_NUMBER, 'phone')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors shrink-0"
                >
                  {copiedKey === 'phone' ? (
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

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#C4B5FD]">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Instagram</p>
                    <p className="font-mono-tabular text-base font-bold text-white truncate">
                      {INSTAGRAM_ID}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyText(INSTAGRAM_ID, 'insta')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors shrink-0"
                >
                  {copiedKey === 'insta' ? (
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
          </div>

          {/* Right Contact & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl studio-glass p-6 sm:p-8 border border-white/10">
              {submittedBrief ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Project Brief Prepared
                      </h3>
                      <p className="text-sm text-zinc-400">
                        Copy your brief below and send it to {CONTACT_NUMBER} or {INSTAGRAM_ID}.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl bg-[#07080D] border border-white/10 p-4 text-sm text-zinc-200 font-sans">
                    {submittedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => copyText(submittedBrief, 'brief')}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                    >
                      {copiedKey === 'brief' ? (
                        <>
                          <Check className="h-4 w-4" />
                          Brief Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Brief
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedBrief(null);
                        setName('');
                        setMessage('');
                      }}
                      className="inline-flex items-center rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Send a Project Inquiry
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">
                      Tell us what you need edited or designed.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Enter your name"
                        className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-zinc-300 mb-1.5"
                      >
                        Select Service
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
                      >
                        {ALL_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#0B0C11] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-300 mb-1.5"
                    >
                      Project Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Share your idea, deadline, duration, or poster dimensions..."
                      className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6] resize-none"
                    />
                  </div>

                  {formError && (
                    <div className="flex items-center gap-2 text-sm text-rose-400">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-6 py-3.5 text-sm font-bold text-white studio-accent-glow hover:brightness-110 transition-all"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
