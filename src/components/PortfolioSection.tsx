import { useState } from 'react';
import { Film, Image as ImageIcon, Layers, Maximize2, Play, Plus } from 'lucide-react';
import type { MediaType, PortfolioItemView } from '../types/studio';

interface PortfolioSectionProps {
  items: PortfolioItemView[];
  isLoading: boolean;
  onAddClick: (type: MediaType) => void;
  onSelectItem: (item: PortfolioItemView) => void;
}

type FilterMode = 'all' | 'video' | 'poster';

export function PortfolioSection({
  items,
  isLoading,
  onAddClick,
  onSelectItem,
}: PortfolioSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.type === filter);

  const videoCount = items.filter((i) => i.type === 'video').length;
  const posterCount = items.filter((i) => i.type === 'poster').length;

  return (
    <section id="portfolio" className="pt-6 pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
              Studio Archive
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Selected Portfolio
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
              Every published edit and poster added by the studio appears here in full resolution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter portfolio items"
              className="inline-flex items-center gap-1 rounded-xl bg-[#0B0C11] p-1 border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                All ({items.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'video'}
                onClick={() => setFilter('video')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === 'video'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Videos ({videoCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'poster'}
                onClick={() => setFilter('poster')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === 'poster'
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Posters ({posterCount})
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddClick(filter === 'poster' ? 'poster' : 'video')}
              aria-label="Add project to portfolio"
              className="inline-flex items-center gap-2 rounded-xl studio-glass px-4 py-2.5 text-xs sm:text-sm font-semibold text-white border border-white/15 hover:border-[#8B5CF6]/60 transition-all whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-[#93C5FD]" />
              <span>Add Work</span>
            </button>
          </div>
        </div>

        <div className="mt-10">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="h-64 rounded-2xl studio-surface animate-pulse bg-white/[0.03]"
                />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#090A0F] p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-zinc-300">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {filter === 'all'
                  ? 'Portfolio Ready for Your Work'
                  : filter === 'video'
                  ? 'No Videos Published Yet'
                  : 'No Posters Published Yet'}
              </h3>
              <p className="mt-2 text-sm text-zinc-400 max-w-md mx-auto">
                Click + to enter the studio username and upload your real edited videos or poster designs.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddClick('video')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6]/25 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <Film className="h-4 w-4 text-[#93C5FD]" />
                  <span>Add Video</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAddClick('poster')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED]/15 border border-[#7C3AED]/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#7C3AED]/25 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <ImageIcon className="h-4 w-4 text-[#C4B5FD]" />
                  <span>Add Poster</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className="group text-left rounded-2xl studio-surface overflow-hidden hover:border-[#8B5CF6]/50 transition-all"
                >
                  <div className="relative aspect-[4/3] bg-black overflow-hidden">
                    {item.type === 'video' ? (
                      <>
                        {item.thumbnailUrl ? (
                          <img
                            src={item.thumbnailUrl}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <video
                            src={item.mediaUrl}
                            muted
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white group-hover:scale-110 transition-transform">
                            <Play className="h-5 w-5 fill-white ml-0.5" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/70 border border-white/20 text-white">
                            <Maximize2 className="h-4 w-4" />
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-4">
                    <h4 className="font-display text-base font-bold text-white truncate">
                      {item.title}
                    </h4>
                    <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                      <span>{item.type === 'video' ? 'Video' : 'Poster'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.category}</span>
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
