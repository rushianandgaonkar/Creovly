export const tools = {
  shell: {
    breadcrumbHome: 'Home',
    breadcrumbTools: 'Tools',
    badgeInBrowser: '100% In-Browser Execution',
    badgeUpdatedSpecs: 'Updated Specifications',
    previewAlertTitle: 'Workspace preview',
    previewAlertBody: 'Explore the planned interface. Results are fixed samples; processing, calculations, downloads, and exports are not available yet.',
    guidanceLabel: 'Reference & Standards',
    aboutHeading: 'About {title}',
    defaultSteps: {
      step1Title: '01. Prepare',
      step1Heading: 'Upload & Configure',
      step1Body: 'Set up your parameters or load creator sample assets with one click.',
      step2Title: '02. Inspect',
      step2Heading: 'Compare & Validate',
      step2Body: 'Check file dimensions, byte limits, and visual framing against YouTube specifications.',
      step3Title: '03. Export',
      step3Heading: 'Export Ready Files',
      step3Body: 'Save production-ready files directly to your device with clean naming formats.',
    },
    faqBadge: 'Documentation & FAQ',
    faqHeading: 'Frequently Asked Questions',
    relatedBadge: 'Workflow Continuity',
    relatedHeading: 'Related Creator Tools',
    relatedSubheading: 'Complementary utilities for your YouTube pre-publish checklist',
    relatedViewAll: 'View all tools',
    workbenchControls: 'Workbench Controls',
    inputLocal: 'INPUT // LOCAL',
    outputInspection: 'Output & Inspection',
    sampleResults: 'Sample Results',
    previewMode: 'PREVIEW MODE',
    liveSpec: 'LIVE SPEC',
  },
  directory: {
    heading: 'Creator Pre-Publish Utilities',
    subheading: 'Free tools to check thumbnails, draft titles, frame Shorts and estimate YouTube earnings. No sign-up needed, and image tools work on your files in your browser.',
    completeCatalog: 'Complete Catalog',
    searchPlaceholder: 'Search tools...',
    filterAll: 'All',
    toolsCount: '{count} {label} {status}',
    toolSingular: 'tool',
    toolPlural: 'tools',
    statusFound: 'found',
    statusAvailable: 'available',
    emptyTitle: 'No tools found',
    emptyText: 'No creator tools match your search "{query}". Try searching for "compress", "title", "rpm", or clear filters.',
    clearFilters: 'Clear search filters',
  },
  categories: {
    thumbnail: {
      title: 'Thumbnail & Packaging Tools',
      label: 'Thumbnails & Shorts',
      description: 'Prepare your YouTube thumbnail with local resizing and compression, and manual Shorts framing guides.',
    },
    title: {
      title: 'Title Tools',
      label: 'Titles',
      description: 'Check character counts, test mobile truncation limits, and analyze title hooks.',
    },
    moneyGrowth: {
      title: 'Money & Growth Tools',
      label: 'Money & Growth',
      description: 'Model creator revenue scenarios, calculate net RPM per 1,000 views, and track watch-hour progress.',
    },
  },
  faqs: {
    compressor: [
      {
        question: 'How to compress a YouTube thumbnail without losing quality?',
        answer: 'Upload your thumbnail and select JPEG (the format officially recommended by YouTube along with PNG). While WebP is supported for website embedding, YouTube officially recommends JPG or PNG for Studio uploads. Setting quality between 75% and 85% reduces file weight dramatically while keeping fine text and faces sharp.',
      },
      {
        question: 'How to reduce YouTube thumbnail size under 2MB?',
        answer: 'Set the target file size slider to under 2 MB in the compressor. YouTube accepts thumbnails up to 50 MB, but a smaller file uploads faster, especially on a phone connection.',
      },
      {
        question: 'How to make a YouTube thumbnail file smaller?',
        answer: 'Convert heavy PNG illustrations to optimized JPEGs, ensure dimensions match 1280×720 rather than 4K, and compress to remove unneeded metadata and redundant pixel data.',
      },
      {
        question: 'What is the maximum file size for a YouTube thumbnail?',
        answer: "Custom video thumbnails can be up to 50 MB, whether you upload from a computer or the YouTube Studio mobile app. YouTube lists JPG and PNG as formats.",
      },
      {
        question: 'How to compress a PNG thumbnail for YouTube?',
        answer: 'Upload your PNG and apply client-side compression. If the file is large and doesn’t need transparency, converting to high-quality JPEG will shrink file weight by up to 80% without losing sharpness.',
      },
    ],
    resizer: [
      {
        question: 'What is the best YouTube thumbnail size in 2026?',
        answer: "YouTube recommends 3840 × 2160 pixels at 16:9, with a minimum width of 640 pixels. 1280 × 720 is still a common size and meets both rules. Keep files under 50 MB and save as JPG or PNG.",
      },
      {
        question: 'How to resize an image for a YouTube thumbnail?',
        answer: 'Select the 1280 × 720 (16:9) preset in the resizer, adjust the crop alignment or padding to fit your artwork, and download the production-ready JPEG or PNG file.',
      },
      {
        question: 'How to convert an image to 1280x720 pixels?',
        answer: 'Load your image into the resizer, choose the 1280 × 720 preset, and select either "Crop to Fill" to eliminate black bars or "Fit with Padding" to keep 100% of the original content without distortion.',
      },
      {
        question: 'What is the YouTube thumbnail aspect ratio?',
        answer: 'YouTube video thumbnails use a 16:9 widescreen aspect ratio. YouTube Shorts use vertical 9:16 framing, while channel profile pictures require a 1:1 square ratio.',
      },
      {
        question: 'Why does my YouTube thumbnail look blurry?',
        answer: 'Thumbnails appear blurry when exported below 1280 × 720 resolution, when heavily compressed below 50% quality, or when upscaled from lower-resolution video freeze frames.',
      },
    ],
    banner: [
      {
        question: 'What is the official YouTube banner size?',
        answer: 'The recommended YouTube banner size is 2560 × 1440 pixels with a 16:9 aspect ratio. The minimum upload dimension is 2048 × 1152 pixels, and the maximum file size is 6 MB.',
      },
      {
        question: 'What is the YouTube banner size for all devices and mobile safe area?',
        answer: 'The central safe area for all devices is 1546 × 423 pixels (centered horizontally and vertically). All channel names, logos, social links, and key text must sit inside this box so they remain visible across mobile phones, tablets, desktops, and TVs.',
      },
      {
        question: 'How does the YouTube banner size converter work?',
        answer: 'Upload any image into the banner tool to scale and reposition it on the 2560 × 1440 canvas. You can inspect exact crop previews for desktop, tablet, and mobile displays, then export a ready-to-upload banner.',
      },
      {
        question: 'Why is my YouTube banner cropped or blurry on mobile?',
        answer: 'YouTube crops banners differently by screen size: TVs show the full 2560 × 1440 canvas, while smartphones only show the central 1546 × 423 slice. Graphics outside this zone are cut off. Uploading below 2560 × 1440 also triggers compression blur.',
      },
      {
        question: 'How can I download a free YouTube banner size template?',
        answer: 'Download our free transparent 2560 × 1440 PNG overlay template directly from this tool page. Drop it onto your timeline or canvas in Canva, Photoshop, Premiere Pro, or DaVinci Resolve for pixel-perfect safe zone alignment.',
      },
    ],
    logoRemover: [
      {
        question: 'How to remove background from a logo?',
        answer: 'Upload your logo, select the background color, and click Remove background. Export a clean, transparent PNG directly in your browser with zero fees and no account required.',
      },
      {
        question: 'How to make a logo background transparent?',
        answer: 'Use this tool to detect and eliminate border-connected background pixels. Exporting as a PNG preserves the alpha channel so your logo overlays cleanly on any background color.',
      },
      {
        question: 'How to remove white background from a logo?',
        answer: 'Select white as your background color and adjust the tolerance slider to clean edge fringes. Enclosed white lettering stays protected while outer white borders are removed.',
      },
      {
        question: 'How to convert a JPG logo to transparent PNG?',
        answer: 'Since JPG does not support transparency, simply changing the file extension will not work. Process your JPG through this tool to strip the solid background, then download the resulting PNG.',
      },
      {
        question: 'How to remove logo background without losing quality?',
        answer: 'Upload your highest-resolution source file and maintain full original dimensions during export. All pixel processing executes locally with lossless canvas operations.',
      },
    ],
    shorts: [
      {
        question: 'What is the safe zone for YouTube Shorts?',
        answer: 'The Shorts safe zone is the central 9:16 area clear of native platform overlays—including the bottom title, sound icon, channel avatar, and the right-side like/comment buttons.',
      },
      {
        question: 'How to keep text inside the YouTube Shorts safe zone?',
        answer: 'Center critical titles and captions in the middle 60% of the screen. Avoid the top 15% (header/search) and bottom 25% (channel info and sound tags) to prevent UI obstruction.',
      },
      {
        question: 'What are the YouTube Shorts safe zone dimensions?',
        answer: 'Shorts use a 1080 × 1920 canvas (9:16). While exact UI margins shift across phones, reserving ~280px at the bottom, ~140px at the top, and ~120px on the right keeps key content protected across devices.',
      },
      {
        question: 'Where should captions be placed in YouTube Shorts?',
        answer: 'Position captions in the lower-middle section of the screen, just above the video description bar and indented from the right-hand action column so viewers can read without interference.',
      },
      {
        question: 'How to prevent YouTube Shorts buttons from covering text?',
        answer: 'Maintain a minimum 120-pixel margin from the right edge of your 1080×1920 canvas. Use Creovly’s interactive overlay tool to test a representative video frame before publishing.',
      },
    ],
    titleChecker: [
      {
        question: 'How long should a YouTube title be?',
        answer: 'Aim for 50–60 characters. While YouTube permits up to 100 characters in YouTube Studio, mobile search feeds and suggested rails frequently truncate titles after 50–60 characters. Place your primary hook and keywords upfront before the cutoff.',
      },
      {
        question: 'What is the maximum character limit for YouTube titles?',
        answer: 'YouTube enforces a strict maximum limit of 100 characters, including spaces, numbers, and emojis. Titles exceeding 100 characters will be rejected upon upload in YouTube Studio.',
      },
      {
        question: 'How to write SEO-friendly YouTube titles?',
        answer: 'Front-load your primary target keyword within the first 40 characters, address user search intent clearly, and eliminate filler words to balance search indexing with high mobile click-through rates.',
      },
      {
        question: 'Why should creators use a Title Checker before publishing?',
        answer: 'A Title Checker tests whether your headline will cut off on mobile devices (the 50–60 character truncation cutoff), checks keyword prominence in the first 40 characters, and flags formatting issues like all-caps shouting or excessive punctuation that lower viewer trust and CTR.',
      },
      {
        question: 'Do emojis in YouTube titles hurt SEO?',
        answer: 'Emojis do not harm search indexing when used sparingly (1–2 relevant symbols), but avoid replacing core keyword text with emojis since search algorithms parse written terms.',
      },
    ],
    channelName: [
      {
        question: 'How do I change my YouTube channel name?',
        answer: 'On desktop, sign in to YouTube Studio, open Customization > Profile, enter your new name under Name, and click Publish. On mobile, open the YouTube app, tap your profile picture > View channel > Edit (pencil icon) next to your name, enter the new name, and tap Save (or in the YouTube Studio app, tap your profile picture > Edit > Edit icon next to Name > Save). Updates can take a few days to appear across YouTube.',
      },
      {
        question: 'Can you change your YouTube channel name?',
        answer: 'Yes. You can change your YouTube channel name up to twice within a 14-day period without losing subscribers, videos, or watch time. Changing your channel name removes a verification badge (you will need to reapply), and if your channel has channel name translations, delete them before updating.',
      },
      {
        question: 'How does the YouTube channel name generator work?',
        answer: 'Enter your niche keywords, pick a content category, and choose a style archetype. The generator combines creative formulas, linguistic patterns, and brandable affixes locally in your browser to produce instant name suggestions.',
      },
      {
        question: 'Is the YouTube channel name generator free to use?',
        answer: 'Yes! Creovly provides a free, rule-based channel name generator with zero registration, no credits, and no paywalls. You can generate, remix, and copy unlimited channel name ideas.',
      },
      {
        question: 'What makes a good YouTube channel name?',
        answer: 'A strong YouTube channel name is easy to spell, memorable, 2–3 words or under 20 characters, clearly communicates your niche, and has an available matching @handle.',
      },
      {
        question: 'How do I check if my YouTube handle is available?',
        answer: 'Visit youtube.com/@yourdesiredhandle or navigate to YouTube Studio > Customization > Profile to confirm handle availability before finalizing your channel brand.',
      },
    ],
    tagGenerator: [
      {
        question: 'How does the YouTube tag generator work?',
        answer: 'Enter your video topic, title, or target search query. The tool instantly generates structured keyword clusters—including exact matches, long-tail queries, broad topic categories, and common misspellings—and formats them with a live 500-character limit counter.',
      },
      {
        question: 'Do YouTube tags still matter for SEO?',
        answer: 'YouTube states that video tags play a minimal role compared to titles, thumbnails, and descriptions. However, tags are specifically valuable for capturing search traffic when viewers misspell keywords or search for alternative phrasing.',
      },
      {
        question: 'What is the character limit for YouTube tags?',
        answer: 'YouTube Studio allows a maximum of 500 characters across all video tags combined (including comma separators). Creovly’s tag generator tracks your character count in real time so you never exceed the platform cutoff.',
      },
      {
        question: 'How do I add tags to my YouTube video?',
        answer: 'Open YouTube Studio, select your video, scroll down to the "Show more" button in the Details tab, find the "Tags" section, and paste your comma-separated tag list directly into the input field.',
      },
      {
        question: 'Are YouTube tags separated by commas or hashtags?',
        answer: 'In YouTube Studio’s tag box, tags are separated by commas (not hashtags). Hashtags (#) should be placed inside your video title or description, whereas keyword tags belong in the dedicated Studio metadata field.',
      },
    ],
    descriptionGenerator: [
      {
        question: 'How does the YouTube description generator work?',
        answer: 'Select a video format template (such as tutorial, review, vlog, or gaming), enter your video title, key points, and chapter timestamps. The generator structures a professional, SEO-optimized YouTube video description with above-the-fold hooks, social links, and disclaimers.',
      },
      {
        question: 'What is the character limit for YouTube video descriptions?',
        answer: 'YouTube permits up to 5,000 characters per video description. Creovly’s generator features a live character counter to ensure your description remains within platform limits while maximizing search discoverability.',
      },
      {
        question: 'Why are the first three lines of a YouTube description so important?',
        answer: 'The first 150 to 200 characters (the first 2–3 lines) appear above the "...more" fold in mobile feeds, suggested video cards, and search engine snippets. Front-loading your primary hook and call to action here dramatically increases viewer engagement.',
      },
      {
        question: 'How do video chapters and timestamps work in YouTube descriptions?',
        answer: 'To enable automatic chapters on your video timeline, your description must start with a timestamp at "00:00", contain at least three timestamps in ascending chronological order, and have each chapter be at least 10 seconds long.',
      },
      {
        question: 'Do hashtags in YouTube descriptions help SEO?',
        answer: 'Yes. Placing 2 to 3 relevant hashtags at the bottom of your description helps YouTube categorize your content. The first three hashtags will also display as clickable discovery links above your video title on mobile.',
      },
    ],
    revenue: [
      {
        question: 'How much money does YouTube pay for 1,000 views?',
        answer: 'Creators typically earn between $1.50 and $6.00 per 1,000 long-form views, though niches like finance or software can exceed $15+. Actual payouts depend on audience geography, seasonality, and niche RPM.',
      },
      {
        question: 'How much does YouTube pay for 100,000 views?',
        answer: 'At an average RPM of $2.50 to $5.00, 100,000 views generates approximately $250 to $500. Higher-paying niches (B2B, tech) can earn $1,000+ for the same view volume.',
      },
      {
        question: 'How much money can you make from 1 million YouTube views?',
        answer: 'One million long-form views typically yields between $2,000 and $7,000 depending on your channel RPM. Lifestyle content may earn closer to $1,500, while business and finance channels can exceed $10,000.',
      },
      {
        question: 'How to calculate YouTube earnings from views?',
        answer: 'Use the standard formula: Estimated Earnings = (Total Views ÷ 1,000) × RPM. For instance, 80,000 views at a $4.00 RPM produces $320 in net creator revenue.',
      },
      {
        question: 'Does this work for Shorts?',
        answer: 'Yes, but you must enter your Shorts-specific RPM and view volume. YouTube Shorts monetize through the pooled Creator Pool at lower RPMs (typically $0.03 to $0.12 per 1,000 views) compared to long-form video ad revenue.',
      },
    ],
    rpm: [
      {
        question: 'How to calculate RPM on YouTube?',
        answer: 'Divide your net earned revenue by total views and multiply by 1,000: RPM = (Total Revenue ÷ Total Views) × 1,000. If you earned $240 from 60,000 views, your RPM is $4.00.',
      },
      {
        question: 'What is a good RPM on YouTube?',
        answer: 'An RPM between $3.00 and $6.00 is solid for general entertainment. Niche educational, tech, and financial channels frequently see RPMs between $8.00 and $25.00+.',
      },
      {
        question: 'What is the difference between YouTube RPM and CPM?',
        answer: 'CPM is what advertisers pay per 1,000 ad impressions before platform splits. RPM is what the creator actually receives per 1,000 total views after YouTube’s 45% revenue cut and non-monetized views are accounted for.',
      },
      {
        question: 'How to calculate YouTube RPM from views and earnings?',
        answer: 'Enter your exact YouTube Studio estimated revenue and total views for the same date range. Creovly calculates your exact net earnings per 1,000 views instantly.',
      },
      {
        question: 'Why is my YouTube RPM so low?',
        answer: 'Common causes include viewers from lower-CPM geographic regions, high mobile/Shorts viewership ratios, January post-holiday advertiser pullbacks, or content in low-competition advertiser categories.',
      },
    ],
    watchHours: [
      {
        question: 'How to calculate 4,000 watch hours on YouTube?',
        answer: 'Multiply 4,000 hours by 60 to get 240,000 total watch minutes. Divide 240,000 by your average view duration in minutes to calculate the total views needed to qualify for the YouTube Partner Program.',
      },
      {
        question: 'How many views is 4,000 watch hours?',
        answer: 'If your average view duration is 4 minutes, you need 60,000 views (60,000 × 4 = 240,000 minutes = 4,000 hours). At an 8-minute duration, you need only 30,000 views.',
      },
      {
        question: 'How long does it take to get 4,000 watch hours?',
        answer: 'Publishing 1–2 long-form videos weekly with consistent 4–6 minute view durations typically takes consistent creators 3 to 9 months to reach 4,000 valid public watch hours.',
      },
      {
        question: 'Do YouTube Shorts count toward 4,000 watch hours?',
        answer: 'No. Watch hours accumulated from the vertical Shorts Feed do not count toward the 4,000-hour threshold. Shorts have a separate qualification path requiring 10 million Shorts views in 90 days.',
      },
      {
        question: 'Do unlisted or deleted videos count toward watch hours?',
        answer: 'No. YouTube only counts public watch hours from currently active public videos within the rolling 365-day qualification window.',
      },
    ],
    monetization: [
      {
        question: 'How do YouTubers make money beside AdSense?',
        answer: 'Top creators diversify through brand sponsorships, affiliate marketing links, channel memberships, digital products, coaching, and merchandise alongside platform ad revenue.',
      },
      {
        question: 'How much should I charge for a YouTube sponsorship?',
        answer: 'Industry baselines range between $20 and $50 per 1,000 projected views. A video expected to achieve 50,000 views commonly commands a sponsorship fee between $1,000 and $2,500.',
      },
      {
        question: 'How to calculate total creator net income?',
        answer: 'Combine platform ad payouts, sponsorship deal fees, affiliate commissions, and membership earnings, then deduct production costs, software subscriptions, and contractor expenses.',
      },
      {
        question: 'When should a creator start monetizing outside YouTube?',
        answer: 'You can begin affiliate marketing and sponsorships from your first upload. You do not need to wait for 1,000 subscribers or YPP qualification to recommend tools you use.',
      },
      {
        question: 'Why are operating costs important in creator revenue modeling?',
        answer: 'Gross revenue misleads creators. Factoring in editing, equipment depreciation, software subscriptions, and taxes reveals your actual take-home profit per upload.',
      },
    ],
    linkGenerator: [
      {
        question: 'How do I link to a specific time in a YouTube video?',
        answer: 'Paste the video URL, enter the start time (90, 1:30 or 1m30s) and copy the short or full link. Both add the time in seconds: youtu.be/ID?t=90 or youtube.com/watch?v=ID&t=90s. On desktop you can also click Share on YouTube and tick “Start at”.',
      },
      {
        question: 'Does ?t= work on YouTube Shorts?',
        answer: 'Shorts links (youtube.com/shorts/…) open in the Shorts player, which plays from the beginning and ignores t=. This tool builds a regular watch link from the same video ID: on desktop it opens the standard player, where the start time applies, but the YouTube app may still switch it to the Shorts player.',
      },
      {
        question: 'Where should I put a subscribe link?',
        answer: 'Anywhere people can click: video descriptions, pinned comments, your channel links, newsletters, your website and link-in-bio pages. For posters, cards and stream overlays, download the QR code.',
      },
      {
        question: 'Does the subscribe link work on mobile?',
        answer: 'In a mobile browser, signed-in viewers see the subscribe confirmation. If the link opens in the YouTube app instead, the app may show the channel page without the confirmation, so viewers tap Subscribe themselves. Test it on your own phone before you share it.',
      },
    ],
    profilePicture: [
      {
        question: 'How do I change my YouTube profile picture?',
        answer: 'On desktop, sign in to YouTube Studio, open Customization > Profile (or Branding), click Change or Upload under Picture, adjust the crop, click Done, and click Publish. On mobile, open the YouTube app, tap your profile picture > View channel > Edit (pencil icon), tap your profile picture, choose or take a photo, and tap Save. Changes can take a few minutes to appear across YouTube.',
      },
      {
        question: 'What size is a YouTube profile picture?',
        answer: 'YouTube shows profile pictures at 98 × 98 px and accepts square JPG, PNG, BMP or non-animated GIF files up to 15 MB, displayed as a circle. Creovly exports 800 × 800 px (1:1) so the picture stays sharp on high-resolution screens.',
      },
      {
        question: 'Why is my profile picture blurry?',
        answer: 'Usually the source is smaller than 800 px, or you zoomed into a small part of it, so it gets stretched on high-resolution screens. Start from a larger image, zoom out and export at 800 × 800. Heavy JPG compression also softens edges, so use PNG for logos and text.',
      },
      {
        question: 'Why does YouTube crop my picture to a circle?',
        answer: 'YouTube shows every channel icon as a circle and hides the corners of your square image. Keep faces, logos and text inside the circle in the crop box: the corners stay in the file, but YouTube does not show them.',
      },
      {
        question: 'Does changing my YouTube profile picture change my Google Account photo too?',
        answer: 'Yes. Your channel icon and your Google Account profile picture are linked, so changing one changes the other. If the channel uses a Brand Account, the change applies to that Brand Account, not to your personal account.',
      },
    ],
    thumbnailDownloader: [
      {
        question: 'How do I download a YouTube thumbnail?',
        answer: 'Paste the video link, find the largest size the video has and click Download JPG. The image comes straight from YouTube’s image server (i.ytimg.com). If your browser blocks the direct download, the image opens in a new tab, where you can right-click or long-press it and save it.',
      },
      {
        question: 'Why is the max resolution version missing?',
        answer: 'YouTube creates the 1280 × 720 version only for some videos, usually ones uploaded in HD or with an HD custom thumbnail. Older and low-resolution videos stop at 640 × 480 or 480 × 360. Those two sizes are 4:3, so a 16:9 thumbnail appears with black bars at the top and bottom.',
      },
      {
        question: 'Can I use someone else’s YouTube thumbnail?',
        answer: 'Thumbnails are images owned by the creator, and copyright applies to them like any other artwork. Saving one for reference, research or commentary is common, but reusing it in your own videos, ads or products needs the owner’s permission. This is general information, not legal advice.',
      },
      {
        question: 'Does it work with Shorts and live streams?',
        answer: 'Yes. Paste a Shorts, live, embed or youtu.be link and the tool reads the same video ID. Shorts thumbnails are stored in the same sizes, so a vertical video’s image may include bars or show a cropped frame.',
      },
    ],
    thumbnailTester: [
      {
        question: 'What size should a YouTube thumbnail be?',
        answer: "Use 16:9 with a minimum width of 640 px. YouTube recommends 3840 × 2160, and 1280 × 720 also works. Save as JPG or PNG, under 50 MB. YouTube shows the same image from about 168 px wide in suggested videos to full width on phones, so test it small before you publish.",
      },
      {
        question: 'Is my thumbnail uploaded anywhere?',
        answer: 'No. The tester shows your image from a local copy in your browser. Nothing is sent to Creovly or to YouTube, and the preview is gone when you close or reset the page.',
      },
      {
        question: 'How do I A/B test thumbnails on YouTube itself?',
        answer: 'Where it is available, YouTube Studio on desktop has Test & compare: you add up to three thumbnails to one video, YouTube shows them to different viewers and keeps the one with the highest share of watch time. Use this tester first to shortlist the versions worth testing.',
      },
      {
        question: 'Why is my title cut off in the preview?',
        answer: 'YouTube shows up to two lines of title in the home feed, search results and suggested videos, and ends longer titles with “…”. Put the words that matter first. The Title Checker shows where a title is cut on mobile.',
      },
    ],
    chapterGenerator: [
      {
        question: 'How do I add chapters to a YouTube video?',
        answer: 'In YouTube Studio, open the video’s details and paste a timestamp list into the description, one chapter per line. The first timestamp must be 0:00, you need at least three, they must run in order and each chapter has to last at least 10 seconds. Save, and YouTube splits the progress bar into chapters.',
      },
      {
        question: 'Why aren’t my YouTube chapters showing?',
        answer: 'Usually one rule is broken: the list doesn’t start at 0:00, it has fewer than three timestamps, a time is out of order, or one chapter is shorter than 10 seconds. Paste your list here to see which line is the problem. After you fix and save it, chapters can take a little while to appear.',
      },
      {
        question: 'What is the difference between timestamps and chapters?',
        answer: 'Any time like 2:15 in a description or comment becomes a link that jumps to that moment. When the description has a list that follows the chapter rules, YouTube also splits the progress bar into named sections, which are the chapters.',
      },
      {
        question: 'Can chapters show up in Google Search?',
        answer: 'Google can show a video’s chapters as “key moments” under the result, linking straight to each section. Short, descriptive chapter titles make those links clearer for people searching.',
      },
    ],
    scriptLength: [
      {
        question: 'How many words is a 10-minute video?',
        answer: 'At an average pace of about 150 words per minute, a 10-minute video needs around 1,500 words of script. Slower delivery (120 words per minute) needs about 1,200 words and faster delivery (180) about 1,800. Pauses, B-roll and on-screen demos add time without adding words.',
      },
      {
        question: 'What speaking pace should I use?',
        answer: 'About 150 words per minute fits most relaxed narration. Tutorials and explainers often run slower, around 120, while energetic or comedy videos can reach 180 or more. For the most accurate estimate, time yourself reading one minute of your script and enter that number as a custom pace.',
      },
      {
        question: 'How are Japanese and Korean scripts counted?',
        answer: 'They are counted by characters, without spaces, because word counts don’t work the same way. Around 300 characters per minute is a common estimate for Japanese narration; adjust the custom pace to match your own delivery.',
      },
      {
        question: 'Does the estimate include pauses and editing?',
        answer: 'It includes only the pause per paragraph you set. Cuts, B-roll, music breaks and screen recordings change the final length, so use the estimate for planning and check it with a read-through.',
      },
    ],
    engagement: [
      {
        question: 'What is a good engagement rate?',
        answer: 'There is no single number. Rates depend on niche, audience size, platform, format and whether you divide by views, followers or reach, and smaller accounts often see higher rates than large ones. Published benchmarks vary widely by source, so Creovly compares a post with your own multi-post average instead.',
      },
      {
        question: 'Views or followers: which should I use?',
        answer: 'Use views to learn how people who saw a post reacted. It is the default for YouTube and TikTok, where many views come from recommendations rather than followers. Use followers to compare against your audience size, the common Instagram method. Reach, when you have it, counts the accounts that actually saw the post. Only compare rates calculated the same way.',
      },
      {
        question: 'Why is YouTube engagement lower than Instagram?',
        answer: 'YouTube rates are usually divided by views, and videos collect many views from people who watch without liking or commenting. Instagram rates are often divided by followers, a number that is frequently smaller than the views a post reaches, which pushes the percentage up. The formulas differ; the audiences are not necessarily better.',
      },
      {
        question: 'Do Shorts count differently?',
        answer: 'The formula is the same: interactions divided by views. But YouTube counts a Shorts view each time a Short starts or replays, so Shorts rates can differ a lot from long-form videos. Calculate Shorts and long-form separately and compare each with its own average.',
      },
    ],
    thumbnailSize: [
      {
        question: 'What is the YouTube thumbnail size?',
        answer: 'YouTube recommends 3840 × 2160 pixels at a 16:9 aspect ratio for video thumbnails. The minimum width is 640 pixels. 1280 × 720 is also widely used and meets the requirements.',
      },
      {
        question: 'What is the YouTube Shorts thumbnail size?',
        answer: 'YouTube recommends 2160 × 3840 pixels at a 9:16 aspect ratio for Shorts, with a minimum height of 640 pixels.',
      },
      {
        question: 'What is the maximum YouTube thumbnail file size?',
        answer: '50 MB for video thumbnails, on desktop and in the mobile app. Podcast thumbnails uploaded from the mobile app are limited to 10 MB. If your file is bigger, compress it first.',
      },
      {
        question: 'Is 1280 × 720 still a good thumbnail size?',
        answer: 'Yes. It is 16:9 and wider than the 640-pixel minimum. YouTube now recommends 3840 × 2160, so use a larger size if your design and file size allow.',
      },
      {
        question: 'Which file formats can I use for a YouTube thumbnail?',
        answer: 'YouTube’s help page lists JPG and PNG. Convert WebP or other formats before uploading.',
      },
      {
        question: 'Why can’t I upload a custom thumbnail?',
        answer: 'Custom thumbnails need a verified YouTube account. Verify your account in YouTube Studio, then try again.',
      },
      {
        question: 'Is my image uploaded when I check it?',
        answer: 'No. Your browser reads the image’s size and type on your device. Nothing is sent to Creovly.',
      },
    ],
    bestTimeToPost: [
      {
        question: 'What is the best time to post on YouTube?',
        answer: 'It depends on your audience. Publish a little before your viewers are most active, which you can see in YouTube Studio under Analytics, Audience, “When your viewers are on YouTube.”',
      },
      {
        question: 'How long before my audience’s peak should I publish?',
        answer: 'Many creators publish one to three hours before the peak so the video is live when viewers arrive. Treat that as a starting point and compare results in Analytics.',
      },
      {
        question: 'Where do I find when my viewers are on YouTube?',
        answer: 'Open YouTube Studio, go to Analytics, select the Audience tab and find the “When your viewers are on YouTube” card. It appears once your channel has enough viewing data.',
      },
      {
        question: 'What if my channel is new and has no audience data yet?',
        answer: 'Choose the time zone where most of your target viewers live and an hour when they are usually free, such as early evening. Adjust once Studio shows real data.',
      },
      {
        question: 'Should I post at the same time every week?',
        answer: 'A regular schedule helps returning viewers know when to expect new videos. Use Studio’s scheduling to publish at your chosen time even when you are offline.',
      },
      {
        question: 'Does this tool use my YouTube data?',
        answer: 'No. It only uses the hour and time zones you choose and runs in your browser.',
      },
    ],
    hashtagGenerator: [
      {
        question: 'How many hashtags should I use on YouTube?',
        answer: 'Use a few that describe the video. If a video has more than 60 hashtags, YouTube ignores all of them. This generator caps the list at 15 so you can choose the most relevant ones.',
      },
      {
        question: 'Where do YouTube hashtags appear?',
        answer: 'Hashtags in your title and description become clickable links. Up to three hashtags from the description can also appear by your title.',
      },
      {
        question: 'Can a YouTube hashtag have spaces?',
        answer: 'No. Join words together, as in #TwoWords or #twowords. The generator does this for you.',
      },
      {
        question: 'What is the difference between hashtags and tags?',
        answer: 'Tags go in the Tags field in YouTube Studio and are not shown to viewers. Hashtags are visible in the title or description and link to other videos with the same hashtag.',
      },
      {
        question: 'Should I add #Shorts to my Shorts?',
        answer: 'It is optional. The toggle only adds the hashtag; a video’s format, not the hashtag, makes it a Short.',
      },
      {
        question: 'Does this generator use AI or send my text anywhere?',
        answer: 'No. It builds hashtags from the words you type, in your browser.',
      },
    ],
    cpm: [
      {
        question: 'What is CPM on YouTube?',
        answer: 'CPM is the cost advertisers pay per 1,000 ad impressions, before YouTube’s revenue share. YouTube Analytics also shows playback-based CPM, the cost per 1,000 monetized playbacks.',
      },
      {
        question: 'What is the difference between CPM and RPM?',
        answer: 'CPM is measured before YouTube’s share and counts only ads. RPM is what you earn per 1,000 views after the share, across all revenue sources and all views, including ones without ads.',
      },
      {
        question: 'How do I calculate YouTube earnings from CPM?',
        answer: 'Multiply views by your monetized playback rate to get monetized playbacks. Divide by 1,000 and multiply by playback-based CPM for gross revenue. Multiply by your revenue share to get your estimated earnings.',
      },
      {
        question: 'How much of the ad revenue does a creator get?',
        answer: 'For long-form videos in the YouTube Partner Program, creators receive 55% of net ad revenue. Shorts use a different revenue-sharing model, so change the share field if you are estimating Shorts.',
      },
      {
        question: 'What is a monetized playback?',
        answer: 'A view where the viewer saw at least one ad, or left during a pre-roll ad. Not every view shows an ad, so monetized playbacks are lower than views.',
      },
      {
        question: 'Why does CPM change from month to month?',
        answer: 'Advertiser demand varies with audience country, season, ad format and topic. Use figures from the same period in your own Analytics for the closest estimate.',
      },
    ],
    bannerMaker: [
      {
        question: 'What size should a YouTube banner be?',
        answer: '2560 × 1440 pixels is recommended. The minimum is 2048 × 1152 at 16:9, and the file must be 6 MB or smaller. This maker always exports 2560 × 1440.',
      },
      {
        question: 'What is the YouTube banner safe area?',
        answer: 'The centre 1546 × 423 pixels of a 2560 × 1440 banner (1235 × 338 at the minimum size). It is the only part every device shows, so keep text and logos inside it.',
      },
      {
        question: 'Why is my banner cropped on mobile?',
        answer: 'Phones show only the safe area in the middle of the banner. Anything outside it, including text near the edges, is cut off. Use the Phone preview to check.',
      },
      {
        question: 'Can I use my own photo?',
        answer: 'Yes. Add a JPG, PNG or WebP and it fills the banner like a cover image. Use Darken photo to keep your text readable on busy pictures.',
      },
      {
        question: 'What format does the banner download in?',
        answer: 'PNG at 2560 × 1440. If a detailed photo makes the PNG larger than 6 MB, the maker saves a JPG instead so it stays under YouTube’s limit.',
      },
      {
        question: 'Is my photo uploaded anywhere?',
        answer: 'No. The banner is drawn in your browser and downloaded straight to your device.',
      },
    ],
  },
  guidance: {
    compressor: {
      p1: 'Every image uses the same target, format, and maximum quality settings. Changing settings or selecting a replacement batch clears previous outputs so you cannot download results from stale settings. Removing an individual image keeps the other completed results.',
      p2: 'Dimensions are preserved. Re-encoding can change colors or remove embedded metadata. If the original is retained, its metadata is retained too. Samples load one image; upload multiple files to test a batch.',
      linkText: 'Check YouTube’s current thumbnail guidance',
      linkSuffix: 'before uploading.',
    },
    resizer: {
      p1: 'Prepare YouTube thumbnail size (1280×720), channel banner, profile picture, or watermark assets from a still JPEG, PNG or WebP with this free YouTube thumbnail resizer. Crop to fill trims edges; fit entire image adds padding. All exports remain rectangular.',
      p2: 'The banner preset uses 2560 × 1440. Its preview guide scales the central 1235 × 338 text/logo area published for a 2048 × 1152 banner. The 800 × 800 profile canvas is a Creovly preset, with an illustrative circle guide. The watermark canvas is 150 × 150; it prepares an asset without placing it on a video or removing its background.',
      p3: 'Guides never appear in downloaded files. Review your artwork in YouTube’s own upload preview. YouTube specifies banners at 6 MB or smaller and watermark images below 1 MB. See YouTube’s channel branding guidelines for current requirements.',
      p4: 'Inputs are limited to 20 MB, 24 megapixels and 8,192 pixels per side. Output canvases use the same dimension limits. Resizing changes dimensions, not a target file size. Enlarging cannot recover detail. Exports may remove metadata or change colors.',
    },
    logoRemover: {
      p1: 'Choose an existing logo with a solid background, confirm the background color, and adjust tolerance. Select Remove background, inspect the actual before/after images, then download a transparent PNG.',
      p2: 'This tool removes matching colors connected to the image border. It preserves enclosed areas, including enclosed background inside letters. Similar foreground colors touching the background can also be removed. Complex photos, gradients, shadows, and anti-aliased edges may need a dedicated editor.',
      p3: 'Processing stays in your browser. Images are not saved between visits. Original dimensions are preserved; PNG output may be larger than your source file.',
    },
    shorts: {
      p1: 'Choose a still frame. The tool fits it into a 9:16 canvas, adding black padding when needed. Adjust the reserved margins to approximate the player layout you want to plan around. The defaults are starting assumptions, not official YouTube measurements.',
      p2: 'Enable the content box and position it over your important text or subject. The checker reports whether that box overlaps your chosen margins. It does not detect actual content or analyze a video.',
      p3: 'Create a PNG guide to download a 1080 × 1920 annotated planning reference. The download always includes the guide, even when the on-screen overlay is hidden. Use your clean source for publishing and inspect it in the actual Shorts player.',
    },
    titleChecker: {
      p1: 'Creovly’s free Title Checker inspects headline length, keyword hook placement, capitalization, whitespace, and punctuation. Enter your draft title and, optionally, an exact target keyword to verify formatting and mobile readability before publishing.',
      p2: 'YouTube lists a 100-character title limit. This tool uses a conservative UTF-16 character-unit count, including spaces; some emoji use more than one unit. Check final acceptance in YouTube Studio. The word count splits on whitespace and is less useful for languages that do not use spaces.',
      p3: 'The preview wraps into two lines at your chosen width. It is an illustration, not a replica of every YouTube surface. Feedback does not predict CTR, rankings, truthfulness, or platform policy compliance.',
    },
  },
};

