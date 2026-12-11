import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_NUMBER, INSTAGRAM_ID, STUDIO_NAME, type StudioPage } from '../types/studio';

interface NavbarProps {
  activePage: StudioPage;
  onNavigate: (page: StudioPage) => void;
  onBookClick: () => void;
}

const NAV_ITEMS: { page: StudioPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'video-editing', label: 'Video Editing' },
  { page: 'poster-designing', label: 'Poster Design' },
  { page: 'portfolio', label: 'Portfolio' },
  { page: 'reviews', label: 'Reviews' },
  { page: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: StudioPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050507]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Single-element Studio Wordmark -> Home */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          {STUDIO_NAME}
        </button>

        {/* Zone 2: Clean single-line page switch links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-gradient-to-r after:from-[#3B82F6] after:to-[#8B5CF6] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-zinc-300 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0"
          >
            Book a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#08090F] px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`text-left rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                  activePage === item.page
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
              <span className="font-mono-tabular">{CONTACT_NUMBER}</span>
              <span className="font-mono-tabular">{INSTAGRAM_ID}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-4 py-3 text-sm font-semibold text-white"
            >
              Book a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
