import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Film, Palette, Play } from 'lucide-react';
import { CONTACT_NUMBER, INSTAGRAM_ID, STUDIO_NAME, type StudioPage } from '../types/studio';

interface HeroSectionProps {
  onNavigate: (page: StudioPage) => void;
  onWatchIntro: () => void;
}

export function HeroSection({ onNavigate, onWatchIntro }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-6 sm:pt-10 pb-8 sm:pb-10">
      {/* Focused atmospheric backdrop accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#3B82F6]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/5 h-96 w-96 rounded-full bg-[#7C3AED]/12 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typographic Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2 sm:py-6"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] tracking-tight studio-text-gradient [text-wrap:balance]">
              {STUDIO_NAME}
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
              Professional Video Editing &amp; Poster Designing Studio.
            </p>

            {/* Two Large Interactive Service Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('video-editing')}
                className="group relative inline-flex items-center justify-between sm:justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-6 py-4 text-sm sm:text-base font-bold text-white studio-accent-glow hover:brightness-110 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true">🎬</span>
                  <Film className="h-4 w-4 hidden sm:inline" />
                  <span>VIDEO EDITING</span>
                </span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('poster-designing')}
                className="group inline-flex items-center justify-between sm:justify-center gap-3 rounded-2xl studio-glass px-6 py-4 text-sm sm:text-base font-bold text-white border border-white/15 hover:border-[#8B5CF6]/60 hover:bg-white/[0.06] active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true">🎨</span>
                  <Palette className="h-4 w-4 hidden sm:inline text-[#C4B5FD]" />
                  <span>POSTER DESIGNING</span>
                </span>
                <ArrowDownRight className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>

            <div className="mt-4 flex items-center">
              <button
                type="button"
                onClick={onWatchIntro}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-200 hover:border-[#3B82F6]/50 hover:bg-white/10 hover:text-white transition-all whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#93C5FD]" />
                <span>Watch Intro</span>
              </button>
            </div>
          </motion.div>

          {/* Right Visual Suite Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C11] studio-accent-glow">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_studio_suite_1796988881962.jpg"
                  alt="Dark creative video editing and poster design studio workstation"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D111D] via-[#0B0C11] to-[#170F26] p-6 text-center">
                  <Film className="h-10 w-10 text-[#93C5FD] mb-3" />
                  <p className="font-display text-lg font-bold text-white">{STUDIO_NAME}</p>
                  <p className="text-xs text-zinc-400 mt-1">Cinema Post-Production &amp; Poster Studio</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-[#050507]/20 to-transparent"
              />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs text-zinc-200">
                <span className="font-medium">{STUDIO_NAME} Creative Suite</span>
                <button
                  type="button"
                  onClick={onWatchIntro}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-black/70 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:border-[#3B82F6] transition-colors"
                >
                  <Play className="h-3 w-3 fill-white" />
                  <span>Intro</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Studio Spec & Direct Contact Bar */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl studio-surface p-5">
          <div>
            <p className="text-xs text-zinc-400">Video Post-Production</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Reels · YouTube · Cinema
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-400">Graphic Direction</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Business · Events · Social
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-400">WhatsApp Number</p>
            <p className="mt-1 font-mono-tabular text-base font-semibold text-[#93C5FD]">
              {CONTACT_NUMBER}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-400">Instagram Handle</p>
            <p className="mt-1 font-mono-tabular text-base font-semibold text-[#C4B5FD]">
              {INSTAGRAM_ID}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
