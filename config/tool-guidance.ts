import type { CalculatorKind } from '@/lib/creator-calculators';

export interface ToolGuidance {
  /** English fallback; localized steps live in tool-guidance-i18n. */
  steps?: [ { title: string; body: string }, { title: string; body: string }, { title: string; body: string } ];
  related: [string, string, string];
  image?: { before: string; after: string; beforeLabel: string; afterLabel: string; note: string; transparent?: boolean; portrait?: boolean };
  calculator?: CalculatorKind;
  titleExample?: true;
}
const resizer = 'youtube-thumbnail-resizer';
const compressor = 'youtube-thumbnail-compressor';
const logo = 'logo-background-remover';
const shorts = 'youtube-shorts-safe-zone';
const title = 'youtube-title-checker';
const revenue = 'youtube-revenue-calculator';
const rpm = 'youtube-rpm-calculator';
const watch = 'youtube-watch-hours-calculator';
const income = 'youtube-monetization-calculator';
const banner = 'youtube-banner-size';
const description = 'youtube-description-generator';
const tags = 'youtube-tag-generator';

export const toolGuidance: Record<string, ToolGuidance> = {
  'youtube-thumbnail-readability-checker': {
    steps: [
      { title: 'Add a thumbnail', body: 'Choose a JPEG, PNG, or WebP file, or paste a copied image.' },
      { title: 'Sample the contrast', body: 'In the mobile preview, choose one pixel in the lettering and one on the adjacent background.' },
      { title: 'Review the checklist', body: 'Mark each visual check before deciding what to revise.' },
    ],
    related: ['youtube-thumbnail-variant-maker', 'youtube-thumbnail-tester', resizer],
  },
  'youtube-thumbnail-variant-maker': {
    steps: [
      { title: 'Write a headline', body: 'Choose a template pack and add your headline and optional supporting text.' },
      { title: 'Set a crop and export size', body: 'Add a source image if you have one and align the crop around its subject.' },
      { title: 'Generate three variants', body: 'Compare the layouts and download individual JPEGs or all three in a ZIP.' },
    ],
    related: ['youtube-thumbnail-readability-checker', 'youtube-thumbnail-tester', shorts],
  },
  [logo]: {
    steps: [
      { title: 'Choose your logo', body: 'Select a still JPEG, PNG, or WebP with a flat background. The starting color comes from its top-left pixel.' },
      { title: 'Remove the background', body: 'Confirm the color and adjust tolerance. Select Remove background to process the border-connected areas.' },
      { title: 'Inspect and download', body: 'Check edges on light, dark, and checkerboard previews, then download your transparent PNG.' },
    ], related: [resizer, compressor, title],
    image: { before: 'logo-source.png', after: 'logo-transparent.png', beforeLabel: 'Before · white background', afterLabel: 'After · transparent PNG', transparent: true, note: 'White background removed at 12% tolerance. Enclosed white lettering stays intact. The checkerboard indicates transparency and is not part of the file.' },
  },
  [resizer]: {
    steps: [
      { title: 'Choose your canvas', body: 'Start with a thumbnail, banner, profile picture or watermark preset, then choose a still JPEG, PNG or WebP image.' },
      { title: 'Set the framing', body: 'Adjust cropping or padding. Preview-only banner and circle guides help you position important content; custom sizes remain available.' },
      { title: 'Resize and review', body: 'Select Resize artwork and inspect the actual output. Download it, then check the crop in YouTube’s upload preview. Compress afterward if needed.' },
    ], related: [compressor, logo, title],
    image: { before: 'thumbnail-source.png', after: 'thumbnail-resized.jpg', beforeLabel: 'Before · 1600 × 1000', afterLabel: 'After · 1280 × 720', note: 'Center crop to fill a 16:9 canvas, exported as JPEG at 90% quality. Top and bottom edges are cropped; the image is not stretched.' },
  },
  [compressor]: {
    steps: [
      { title: 'Select your image', body: 'Select 1–10 still JPEG, PNG, or WebP thumbnails, up to 20 MB each and 50 MB total. Files are processed one at a time.' },
      { title: 'Choose a size target', body: 'Set the size target per image and a shared output format. Advanced settings limit JPEG or WebP quality.' },
      { title: 'Compare and download', body: 'Compress the batch, review each completed output, and download individually or as a ZIP. Failed or cancelled files are excluded from the ZIP.' },
    ], related: [resizer, title, logo],
    image: { before: 'compressor-source.jpg', after: 'thumbnail-compressed.jpg', beforeLabel: 'Before · original JPEG', afterLabel: 'After · compressed JPEG', note: 'Same 1600 × 1000 dimensions. JPEG, 2,000 KB target, maximum quality 90%. File sizes below are measured from these example files; results vary by image and browser.' },
  },
  [shorts]: {
    steps: [
      { title: 'Choose a still frame', body: 'Export a representative frame from your video, then select its JPEG, PNG, or WebP image.' },
      { title: 'Plan your margins', body: 'Adjust reserved edges and optionally place a content box over important text or a subject. Review any overlap.' },
      { title: 'Export the guide', body: 'Create the annotated PNG for reference. Keep your clean source for publishing and check the actual Shorts player.' },
    ], related: [resizer, title, compressor],
    image: { before: 'shorts-source.png', after: 'shorts-guide.png', beforeLabel: 'Before · clean still frame', afterLabel: 'After · annotated reference', portrait: true, note: 'Starting margins: top 10%, bottom 25%, left 5%, right 18%. The shaded edges are manual planning assumptions, not official YouTube safe zones. Annotations are included in this export.' },
  },
  [title]: {
    steps: [
      { title: 'Enter a draft', body: 'Paste your title and optionally add an exact topic phrase you want to check.' },
      { title: 'Review the feedback', body: 'Check character units, whitespace, punctuation, and phrase placement. Explore wrapping at different widths.' },
      { title: 'Refine the wording', body: 'Edit the title yourself, then copy it when ready. Check accuracy and final acceptance in YouTube Studio.' },
    ], related: [compressor, resizer, shorts], titleExample: true,
  },
  [revenue]: {
    steps: [
      { title: 'Enter monthly views', body: 'Use your own views or a planning assumption. For Shorts, use the engaged-view basis.' },
      { title: 'Set your RPM range', body: 'Supply lower and upper RPM assumptions after the platform share. No niche benchmark is inserted.' },
      { title: 'Calculate a scenario', body: 'Compare monthly and annual amounts, then copy the assumptions and formulas if useful.' },
    ], related: [rpm, income, watch], calculator: 'revenue',
  },
  [rpm]: {
    steps: [
      { title: 'Choose one period', body: 'Gather creator revenue and views covering the same dates and revenue scope.' },
      { title: 'Enter matching values', body: 'Enter revenue in USD and the corresponding views. Use engaged views for Shorts.' },
      { title: 'Calculate your RPM', body: 'Review revenue per 1,000 views and copy the calculation. This does not infer advertiser CPM.' },
    ], related: [revenue, income, watch], calculator: 'rpm',
  },
  [watch]: {
    steps: [
      { title: 'Set your starting point', body: 'Enter current hours and your chosen goal. These values do not confirm monetization eligibility.' },
      { title: 'Describe your pace', body: 'Enter additional monthly hours and average view duration in minutes.' },
      { title: 'Review the scenario', body: 'Calculate hours remaining, additional views, and a constant-pace timeline. Expiring hours are not simulated.' },
    ], related: [revenue, rpm, income], calculator: 'watch-hours',
  },
  [income]: {
    steps: [
      { title: 'Add platform assumptions', body: 'Enter monthly views and your platform RPM after the platform share.' },
      { title: 'Add income and costs', body: 'Include deals, fees, affiliates, other income, and costs. Avoid counting revenue already included in RPM twice.' },
      { title: 'Review the totals', body: 'Calculate monthly income and the amount after costs, before taxes. Annual results repeat the monthly scenario.' },
    ], related: [revenue, rpm, watch], calculator: 'monetization',
  },
  'youtube-link-generator': { related: [description, tags, title] },
  'youtube-profile-picture-resizer': { related: [banner, logo, resizer] },
  'engagement-rate-calculator': { related: [rpm, revenue, income] },
  'youtube-thumbnail-downloader': { related: ['youtube-thumbnail-tester', resizer, compressor] },
  'youtube-thumbnail-tester': { related: [title, resizer, compressor] },
  'youtube-timestamp-generator': { related: [description, 'words-to-minutes-calculator', 'youtube-link-generator'] },
  'words-to-minutes-calculator': { related: ['youtube-timestamp-generator', title, description] },
  'youtube-banner-maker': {
    steps: [
      { title: 'Add your name', body: 'Type your channel name and an optional tagline. The text sizes itself to fit the safe area.' },
      { title: 'Style the background', body: 'Pick colours and a font, or add your own photo and darken it until the text reads clearly.' },
      { title: 'Check and download', body: 'Switch between TV, desktop and phone previews, then download the 2560 x 1440 banner.' },
    ], related: [banner, 'youtube-profile-picture-resizer', logo],
  },
  'youtube-thumbnail-size': {
    steps: [
      { title: 'Choose video or Shorts', body: 'The recommended size, minimum, ratio and file limits update for the thumbnail type you pick.' },
      { title: 'Add your thumbnail', body: 'Drop in a JPG, PNG, WebP or GIF. Your browser reads its size and type; nothing is uploaded.' },
      { title: 'Fix what fails', body: 'Each rule shows pass, note, check or fix. Resize or compress the image if a rule needs it.' },
    ], related: [resizer, compressor, 'youtube-thumbnail-tester'],
  },
  'best-time-to-post-on-youtube': {
    steps: [
      { title: 'Find your peak hour', body: 'In YouTube Studio, open Analytics, then Audience, and read “When your viewers are on YouTube.”' },
      { title: 'Set your lead time', body: 'Choose how long before the peak the video should go live, and check both time zones.' },
      { title: 'Schedule the week', body: 'Use the publish times in the table when you schedule videos in YouTube Studio.' },
    ], related: [title, 'youtube-timestamp-generator', description],
  },
  'youtube-hashtag-generator': {
    steps: [
      { title: 'Describe your video', body: 'Type the topic and a few keywords, separated by commas or new lines.' },
      { title: 'Keep the relevant ones', body: 'Select a hashtag to leave it out. Add #Shorts if you want it.' },
      { title: 'Copy into your description', body: 'Copy the hashtags and paste them at the end of your description.' },
    ], related: [tags, description, title],
  },
  'youtube-cpm-calculator': {
    steps: [
      { title: 'Open the Revenue tab', body: 'In YouTube Analytics, note views, playback-based CPM and the share of playbacks that showed ads.' },
      { title: 'Enter your figures', body: 'Add them with your revenue share. Long-form ads in the Partner Program pay creators 55%.' },
      { title: 'Review the estimate', body: 'See gross ad revenue, your share and the ad RPM it implies.' },
    ], related: [rpm, revenue, income], calculator: 'cpm',
  },
};

export const titleDemonstration = {
  before: '  HOW TO PLAN YOUR FIRST YOUTUBE VIDEO!!!  ',
  after: 'How to plan your first YouTube video',
  phrase: 'YouTube video',
};
