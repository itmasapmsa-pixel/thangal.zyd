import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { STUDIO_NAME } from '../types/studio';

const INTRO_VIDEO_SRC = '/assets/aistudio/download__1__17199527.mp4';

interface IntroOverlayProps {
  isOpen: boolean;
  startMuted: boolean;
  onClose: () => void;
}

export function IntroOverlay({ isOpen, startMuted, onClose }: IntroOverlayProps) {
  const [muted, setMuted] = useState(startMuted);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setMuted(startMuted);
  }, [startMuted, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && startMuted) {
      onClose();
      return;
    }

    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      el.muted = startMuted;
      el.play().catch(() => {
        // Fallback to muted playback if browser blocks unmuted autoplay
        el.muted = true;
        setMuted(true);
        el.play().catch(() => {});
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const fallbackTimer = window.setTimeout(() => {
      onClose();
    }, 6500);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(fallbackTimer);
    };
  }, [isOpen, startMuted, onClose]);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          role="dialog"
          aria-modal="true"
          aria-label={`${STUDIO_NAME} video intro`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black select-none"
        >
          <video
            ref={videoRef}
            src={INTRO_VIDEO_SRC}
            autoPlay
            muted={muted}
            playsInline
            preload="auto"
            onEnded={onClose}
            onError={onClose}
            className="h-full w-full object-contain sm:object-cover"
          />

          <div className="fixed bottom-5 right-5 z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute intro audio' : 'Mute intro audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/75 border border-white/20 text-white backdrop-blur-md hover:bg-black/90 transition-colors"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-black/75 border border-white/20 px-4 text-xs font-semibold text-white backdrop-blur-md hover:bg-black/90 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              <span>Close Intro</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
