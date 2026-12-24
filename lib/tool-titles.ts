import type { Messages } from '@/messages';

const titles: Record<string, (t: Messages) => string> = {
  'youtube-thumbnail-compressor': (t) => t.compressor.title,
  'youtube-thumbnail-resizer': (t) => t.resizer.title,
  'youtube-banner-size': (t) => t.banner.title,
  'youtube-channel-name-generator': (t) => t.channelName.title,
  'youtube-tag-generator': (t) => t.tagGenerator.title,
  'youtube-description-generator': (t) => t.descriptionGenerator.title,
  'logo-background-remover': (t) => t.logoRemover.title,
  'youtube-shorts-safe-zone': (t) => t.shorts.title,
  'youtube-title-checker': (t) => t.titleChecker.title,
  'youtube-revenue-calculator': (t) => t.calculator.revenue.title,
  'youtube-rpm-calculator': (t) => t.calculator.rpm.title,
  'youtube-watch-hours-calculator': (t) => t.calculator.watchHours.title,
  'youtube-monetization-calculator': (t) => t.calculator.monetization.title,
  'youtube-cpm-calculator': (t) => t.calculator.cpm.title,
  'youtube-link-generator': (t) => t.linkGenerator.title,
  'youtube-profile-picture-resizer': (t) => t.profilePicture.title,
  'engagement-rate-calculator': (t) => t.engagement.title,
  'youtube-thumbnail-downloader': (t) => t.thumbnailDownloader.title,
  'youtube-thumbnail-tester': (t) => t.thumbnailTester.title,
  'youtube-timestamp-generator': (t) => t.chapterGenerator.title,
  'words-to-minutes-calculator': (t) => t.scriptLength.title,
  'youtube-thumbnail-size': (t) => t.thumbnailSize.title,
  'best-time-to-post-on-youtube': (t) => t.bestTimeToPost.title,
  'youtube-hashtag-generator': (t) => t.hashtagGenerator.title,
  'youtube-banner-maker': (t) => t.bannerMaker.title,
};

/** Localized tool name; tools without a translation keep their registry title. */
export function getToolTitle(t: Messages, id: string, fallback: string): string {
  return titles[id]?.(t) || fallback;
}

/** Name for menus and dense lists, where "YouTube" on every row is noise. */
export function shortToolTitle(title: string): string {
  return title.replace(/^YouTube /, '');
}
