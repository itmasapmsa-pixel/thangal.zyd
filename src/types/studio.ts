export const STUDIO_NAME = '-zYd_eDITZz...-';
export const CONTACT_NUMBER = '8943291456';
export const INSTAGRAM_ID = '@SYD_FAHMAN_HERE';
export const CREATOR_USERNAME = '3969';

export type StudioPage =
  | 'home'
  | 'video-editing'
  | 'poster-designing'
  | 'portfolio'
  | 'reviews'
  | 'contact';

export type MediaType = 'video' | 'poster';

export const VIDEO_SERVICES = [
  {
    id: 'reels',
    index: '01',
    title: 'Instagram Reels Editing',
    summary: 'Fast-paced cuts, beat-synced transitions, kinetic captions, and retention-first pacing built for vertical feeds.',
    format: '9:16 Vertical · 60fps',
  },
  {
    id: 'youtube',
    index: '02',
    title: 'YouTube Video Editing',
    summary: 'Long-form narrative structuring, B-roll layering, motion graphics callouts, and clean audio mastering.',
    format: '16:9 4K Master',
  },
  {
    id: 'cinematic',
    index: '03',
    title: 'Cinematic Video Editing',
    summary: 'Film-grade color grading, sound design atmospheres, speed ramping, and dramatic visual storytelling.',
    format: 'Cinema Grade · LUTs',
  },
  {
    id: 'events',
    index: '04',
    title: 'Birthday & Event Videos',
    summary: 'Highlight reels and emotional memory films edited with licensed-feel pacing, titles, and clean polish.',
    format: 'Highlights & Full Cut',
  },
  {
    id: 'promo-video',
    index: '05',
    title: 'Promotional Videos',
    summary: 'Sharp commercial edits, product showcases, and brand launch teasers built to drive conversions.',
    format: 'Commercial Ready',
  },
] as const;

export const POSTER_SERVICES = [
  {
    id: 'business-poster',
    index: '01',
    title: 'Business Promotional Posters',
    summary: 'High-impact brand offers, product launches, and commercial flyers with clean typographic hierarchy.',
    format: 'Print & Digital HD',
  },
  {
    id: 'event-poster',
    index: '02',
    title: 'Event Posters',
    summary: 'Concerts, club nights, college fests, and live showcases crafted with bold lighting and visual depth.',
    format: 'A3 / Social Ready',
  },
  {
    id: 'birthday-poster',
    index: '03',
    title: 'Birthday Posters',
    summary: 'Custom portrait manipulation, atmospheric studio lighting, and celebratory typography made personal.',
    format: 'Custom Retouching',
  },
  {
    id: 'instagram-post',
    index: '04',
    title: 'Instagram Social Media Posts',
    summary: 'Scroll-stopping feed carousels, story graphics, and cohesive grid aesthetics tailored to your brand.',
    format: '1080×1350 / Stories',
  },
  {
    id: 'festival-poster',
    index: '05',
    title: 'Festival Posters',
    summary: 'Vibrant cultural, seasonal, and festive campaign artwork balanced with modern studio polish.',
    format: 'Multi-Format Export',
  },
] as const;

export const ALL_SERVICE_OPTIONS = [
  ...VIDEO_SERVICES.map((s) => s.title),
  ...POSTER_SERVICES.map((s) => s.title),
] as const;

export interface StoredPortfolioRecord {
  id: string;
  type: MediaType;
  title: string;
  category: string;
  description: string;
  fileName: string;
  mimeType: string;
  mediaBlob: Blob;
  thumbnailBlob?: Blob;
  createdAt: number;
}

export interface PortfolioItemView {
  id: string;
  type: MediaType;
  title: string;
  category: string;
  description: string;
  fileName: string;
  mimeType: string;
  mediaUrl: string;
  thumbnailUrl?: string;
  createdAt: number;
}
