import { artworkPresets } from './artwork-presets';

const landscape = artworkPresets.find((preset) => preset.id === 'thumbnail')!;
const vertical = artworkPresets.find((preset) => preset.id === 'shorts')!;

export const variantFormats = {
  youtube: { label: 'YouTube video', width: landscape.width, height: landscape.height },
  shorts: { label: 'YouTube Shorts cover', width: vertical.width, height: vertical.height },
  tiktok: { label: 'TikTok cover', width: vertical.width, height: vertical.height },
};

export const thumbnailPacks = {
  neutral: { label: 'Classic', accent: '#ffd079', background: '#20201d', headline: 'Build Your First Studio', kicker: 'START HERE' },
  gaming: { label: 'Gaming', accent: '#cfff67', background: '#201338', headline: 'Beat the Final Boss', kicker: 'CHALLENGE RUN' },
  finance: { label: 'Finance', accent: '#99efd0', background: '#10342b', headline: 'Budget Your First $1,000', kicker: 'MONEY GUIDE' },
  cooking: { label: 'Cooking', accent: '#ffbb8d', background: '#542818', headline: 'One-Pan Dinner', kicker: '30 MINUTES' },
  education: { label: 'Education', accent: '#a9e0ff', background: '#162952', headline: 'Fractions Made Easy', kicker: 'QUICK LESSON' },
};

export type VariantFormat = keyof typeof variantFormats;
export type ThumbnailPack = keyof typeof thumbnailPacks;
