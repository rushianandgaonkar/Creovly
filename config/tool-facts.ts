export interface ToolFacts {
  add: string;
  get: string;
  limit: string;
}

/**
 * What each tool takes, returns and allows, read from the tool's own code.
 * English only: other locales show the site-wide facts instead. Update a row when its tool changes.
 */
export const toolFacts: Record<string, ToolFacts> = {
  'youtube-thumbnail-compressor': { add: '1 to 10 JPEG, PNG or WebP images', get: 'Smaller files, one by one or as a ZIP', limit: '20 MB each, 50 MB per batch' },
  'youtube-thumbnail-resizer': { add: 'A JPEG, PNG or WebP image', get: 'The image at a preset or custom size', limit: '20 MB file, up to 8192 px a side' },
  'youtube-thumbnail-size': { add: 'A JPEG, PNG, WebP or GIF image', get: 'A pass or fix note for each YouTube rule', limit: '50 MB, the same as YouTube' },
  'youtube-banner-size': { add: 'A JPEG, PNG or WebP image', get: 'A resized banner and a free safe area template', limit: '20 MB in; the result is checked against 6 MB' },
  'youtube-banner-maker': { add: 'Channel name, tagline, colours or a photo', get: 'A 2560 × 1440 banner image', limit: '60 characters for the name, 90 for the tagline' },
  'youtube-profile-picture-resizer': { add: 'A JPEG, PNG, WebP, GIF or BMP image', get: 'A square picture with a circle preview', limit: '20 MB file' },
  'logo-background-remover': { add: 'A logo on a flat background', get: 'A transparent PNG', limit: '20 MB file, up to 8 megapixels' },
  'youtube-shorts-safe-zone': { add: 'A vertical frame from your Short', get: 'An annotated guide and a transparent template', limit: '20 MB file' },
  'youtube-thumbnail-downloader': { add: 'A YouTube video, Shorts or youtu.be link', get: 'JPG thumbnails in up to five sizes', limit: '1280 × 720 at most, when the video has it' },
  'youtube-thumbnail-tester': { add: 'One or two thumbnails and a title', get: 'Previews in home, search, suggested and mobile', limit: '20 MB each, 100 characters for the title' },
  'youtube-thumbnail-readability-checker': { add: 'A JPEG, PNG or WebP thumbnail', get: 'A phone-size preview and a contrast sample', limit: '20 MB file' },
  'youtube-thumbnail-variant-maker': { add: 'A headline and an optional photo', get: 'Three JPEG layouts, or all three in a ZIP', limit: '80 characters for the headline' },
  'youtube-title-checker': { add: 'A video title', get: 'Length, cut-off point and keyword placement', limit: 'Checked against YouTube’s 100 characters' },
  'youtube-channel-name-generator': { add: 'A keyword or niche', get: 'Up to 20 name ideas at a time', limit: 'Ideas only: check the handle on YouTube' },
  'youtube-tag-generator': { add: 'A video topic', get: 'Grouped tags to copy, comma-separated', limit: 'Counted against YouTube’s 500 characters' },
  'youtube-hashtag-generator': { add: 'A video topic', get: 'Hashtags to pick and copy', limit: '15 hashtags at most' },
  'youtube-description-generator': { add: 'Summary, chapters, links and handles', get: 'A full description to paste into Studio', limit: 'Counted against YouTube’s 5,000 characters' },
  'youtube-timestamp-generator': { add: 'Notes with a time on each line', get: 'A clean chapter list and each chapter’s length', limit: 'Checks 0:00, 3 chapters and 10 seconds each' },
  'youtube-link-generator': { add: 'A video link and time, or a channel link', get: 'Short, full and embed links, or a QR code PNG', limit: '20 timestamps at a time' },
  'words-to-minutes-calculator': { add: 'A script, or a word count', get: 'Speaking time, and words needed for a target', limit: 'An estimate that depends on your pace' },
  'best-time-to-post-on-youtube': { add: 'Your audience’s peak hour and time zone', get: 'A publish time for each of the next 7 days', limit: 'Uses the peak you enter, not channel data' },
  'youtube-revenue-calculator': { add: 'Monthly views and an RPM range', get: 'Low and high earnings, monthly and yearly', limit: 'An estimate from the numbers you enter' },
  'youtube-rpm-calculator': { add: 'Revenue and views for the same period', get: 'Your earnings per 1,000 views', limit: 'Based only on the numbers you enter' },
  'youtube-cpm-calculator': { add: 'Views, monetized rate, CPM and your share', get: 'Gross ad revenue and your part of it', limit: 'An estimate from the numbers you enter' },
  'youtube-watch-hours-calculator': { add: 'Current hours, goal and monthly pace', get: 'Hours left, and months at this pace', limit: 'Assumes a steady pace, with no hours expiring' },
  'youtube-monetization-calculator': { add: 'Ads, sponsors, affiliates and costs', get: 'Monthly income before and after costs', limit: 'Before taxes, in US dollars' },
  'engagement-rate-calculator': { add: 'Likes, comments, shares and views', get: 'The rate, with the formula used', limit: '20 posts per average' },
};
