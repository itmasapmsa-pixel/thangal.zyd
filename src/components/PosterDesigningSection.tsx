import { motion } from 'motion/react';
import { ArrowUpRight, Image as ImageIcon, Maximize2, Plus } from 'lucide-react';
import { POSTER_SERVICES, type PortfolioItemView } from '../types/studio';

interface PosterDesigningSectionProps {
  posters: PortfolioItemView[];
  onOrderPoster: (serviceName?: string) => void;
  onAddPosterClick: () => void;
  onSelectPoster: (item: PortfolioItemView) => void;
}

export function PosterDesigningSection({
  posters,
  onOrderPoster,
  onAddPosterClick,
  onSelectPoster,
}: PosterDesigningSectionProps) {
  return (
    <section id="poster-designing" className="pt-4 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
              Graphic &amp; Visual Direction
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Poster Designing Services
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
              High-contrast key art, expressive typography, and campaign-ready layouts engineered for both print and social feeds.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOrderPoster('Poster Designing')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] px-5 py-3 text-sm font-bold text-white studio-accent-glow hover:brightness-110 transition-all whitespace-nowrap shrink-0"
          >
            <span>ORDER POSTER</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* 5 Poster Service Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {POSTER_SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className={`group flex flex-col justify-between rounded-2xl studio-surface p-5 hover:border-[#8B5CF6]/45 transition-colors ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-400">
                  <span className="font-mono-tabular text-[#C4B5FD] font-semibold">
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
                  onClick={() => onOrderPoster(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#C4B5FD] transition-colors whitespace-nowrap"
                >
                  Commission poster
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Poster Gallery / + Add Poster */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Poster Design Gallery
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Published brand, event, birthday, and festival posters
              </p>
            </div>

            <button
              type="button"
              onClick={onAddPosterClick}
              aria-label="Add Poster"
              className="inline-flex items-center gap-2 rounded-xl studio-glass px-4 py-2.5 text-sm font-semibold text-white border border-[#8B5CF6]/40 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-[#C4B5FD]" />
              <span>Add Poster</span>
            </button>
          </div>

          {posters.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#090A0F] p-10 sm:p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#C4B5FD]">
                <ImageIcon className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-white">
                No posters added yet
              </h4>
              <p className="mt-1.5 text-sm text-zinc-400 max-w-md mx-auto">
                Press + to verify studio access and upload your promotional, event, birthday, or festival poster artwork.
              </p>
              <button
                type="button"
                onClick={onAddPosterClick}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>+ Add Poster</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posters.map((poster) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => onSelectPoster(poster)}
                  className="group text-left rounded-2xl studio-surface overflow-hidden hover:border-[#8B5CF6]/50 transition-all"
                >
                  <div className="relative aspect-[3/4] bg-[#07080D] overflow-hidden">
                    <img
                      src={poster.mediaUrl}
                      alt={poster.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/70 border border-white/20 text-white">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-base font-bold text-white truncate">
                      {poster.title}
                    </h4>
                    <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                      <span className="truncate">{poster.category}</span>
                      {poster.description && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{poster.description}</span>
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
