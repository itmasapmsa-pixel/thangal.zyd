import { CONTACT_NUMBER, INSTAGRAM_ID, STUDIO_NAME, type StudioPage } from '../types/studio';

interface FooterProps {
  onNavigate: (page: StudioPage) => void;
}

const FOOTER_LINKS: { page: StudioPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'video-editing', label: 'Video Editing' },
  { page: 'poster-designing', label: 'Poster Design' },
  { page: 'portfolio', label: 'Portfolio' },
  { page: 'reviews', label: 'Reviews' },
  { page: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050507] py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left hover:opacity-90 transition-opacity"
          >
            <p className="font-display text-base font-bold text-white">
              {STUDIO_NAME}
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">
              Video Editing &amp; Poster Designing Studio
            </p>
          </button>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-400"
          >
            {FOOTER_LINKS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300 font-mono-tabular">
            <span>{CONTACT_NUMBER}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{INSTAGRAM_ID}</span>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-zinc-500">
          <p>&copy; {year} {STUDIO_NAME}. All rights reserved.</p>
          <p>WhatsApp Number: {CONTACT_NUMBER} · Instagram: {INSTAGRAM_ID}</p>
        </div>
      </div>
    </footer>
  );
}
