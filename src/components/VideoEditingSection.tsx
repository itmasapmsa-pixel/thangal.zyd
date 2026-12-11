import { motion } from 'motion/react';
import { ArrowUpRight, Film, Play, Plus } from 'lucide-react';
import { VIDEO_SERVICES, type PortfolioItemView } from '../types/studio';

interface VideoEditingSectionProps {
  videos: PortfolioItemView[];
  onOrderVideo: (serviceName?: string) => void;
  onAddVideoClick: () => void;
  onSelectVideo: (item: PortfolioItemView) => void;
}

export function VideoEditingSection({
  videos,
  onOrderVideo,
  onAddVideoClick,
  onSelectVideo,
}: VideoEditingSectionProps) {
  return (
    <section id="video-editing" className="pt-4 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
              Video Post-Production
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Video Editing Services
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
              Precision pacing, cinematic color grading, and crisp sound design tailored for creators, brands, and live events.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOrderVideo('Video Editing')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-5 py-3 text-sm font-bold text-white studio-accent-glow hover:brightness-110 transition-all whitespace-nowrap shrink-0"
          >
            <span>ORDER VIDEO EDITING</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* 5 Video Service Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VIDEO_SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className={`group flex flex-col justify-between rounded-2xl studio-surface p-5 hover:border-[#3B82F6]/45 transition-colors ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-400">
                  <span className="font-mono-tabular text-[#93C5FD] font-semibold">
                    {service.index}
                  </span>
                  <span>{service.format}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOrderVideo(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#93C5FD] transition-colors whitespace-nowrap"
                >
                  Book this edit
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Showcase / + Add Video */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Edited Video Showcase
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Uploaded studio reels and video edits
              </p>
            </div>

            <button
              type="button"
              onClick={onAddVideoClick}
              aria-label="Add Video"
              className="inline-flex items-center gap-2 rounded-xl studio-glass px-4 py-2.5 text-sm font-semibold text-white border border-[#3B82F6]/40 hover:border-[#3B82F6] hover:bg-[#3B82F6]/15 transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-[#93C5FD]" />
              <span>Add Video</span>
            </button>
          </div>

          {videos.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#090A0F] p-10 sm:p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#93C5FD]">
                <Film className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-white">
                No videos added yet
              </h4>
              <p className="mt-1.5 text-sm text-zinc-400 max-w-md mx-auto">
                Press + to verify studio access and upload your edited reels, YouTube cuts, or cinematic films.
              </p>
              <button
                type="button"
                onClick={onAddVideoClick}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>+ Add Video</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  className="group text-left rounded-2xl studio-surface overflow-hidden hover:border-[#3B82F6]/50 transition-all"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    {video.thumbnailUrl ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <video
                        src={video.mediaUrl}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white group-hover:scale-110 transition-transform">
                        <Play className="h-5 w-5 fill-white ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-base font-bold text-white truncate">
                      {video.title}
                    </h4>
                    <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                      <span className="truncate">{video.category}</span>
                      {video.description && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{video.description}</span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
