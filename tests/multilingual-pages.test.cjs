const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function loadTsModule(filePath, customRequire = null) {
  const code = fs.readFileSync(path.resolve(filePath), 'utf8');
  const compiled = ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', compiled);
  const req =
    customRequire ||
    ((id) => {
      if (id.startsWith('./') || id.startsWith('../')) {
        const dir = path.dirname(filePath);
        return loadTsModule(path.join(dir, id.endsWith('.ts') ? id : id + '.ts'), req);
      }
      if (id === '@/types') return {};
      if (id === '@/config/i18n') return loadTsModule('config/i18n.ts', req);
      if (id === '@/config/site') return loadTsModule('config/site.ts', req);
      if (id === '@/lib/guides') return loadTsModule('lib/guides.ts', req);
      if (id === '@/config/page-dates') return loadTsModule('config/page-dates.ts', req);
      return {};
    });
  fn(mod.exports, req, mod);
  return mod.exports;
}

const LOCALES = ['en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'];
const TOOLS = [
  'youtube-thumbnail-compressor',
  'youtube-thumbnail-resizer',
  'youtube-banner-size',
  'logo-background-remover',
  'youtube-shorts-safe-zone',
  'youtube-title-checker',
  'youtube-channel-name-generator',
  'youtube-tag-generator',
  'youtube-description-generator',
  'youtube-revenue-calculator',
  'youtube-rpm-calculator',
  'youtube-watch-hours-calculator',
  'youtube-monetization-calculator',
  'youtube-link-generator',
  'youtube-profile-picture-resizer',
  'engagement-rate-calculator',
  'youtube-thumbnail-downloader',
  'youtube-thumbnail-tester',
  'youtube-timestamp-generator',
  'words-to-minutes-calculator',
  'youtube-thumbnail-size',
  'best-time-to-post-on-youtube',
  'youtube-hashtag-generator',
  'youtube-cpm-calculator',
  'youtube-banner-maker',
];

const OG_LOCALES = {
  en: 'en_US',
  es: 'es_ES',
  ja: 'ja_JP',
  fr: 'fr_FR',
  de: 'de_DE',
  pt: 'pt_BR',
  ko: 'ko_KR',
  it: 'it_IT',
};

const i18nConfig = loadTsModule('config/i18n.ts');
const metadataLib = loadTsModule('lib/metadata.ts');

test('all canonical and alternate URLs use https://creovly.com and never www.creovly.com', () => {
  const metaMod = loadTsModule('lib/metadata.ts');
  const sitemapMod = loadTsModule('app/sitemap.ts');
  const meta = metaMod.createPageMetadata({ title: 'Test', description: 'Test', path: '/tools/youtube-rpm-calculator' });
  assert.ok(meta.alternates.canonical.startsWith('https://creovly.com/'));
  assert.ok(!meta.alternates.canonical.includes('www.creovly.com'));
  for (const [lang, url] of Object.entries(meta.alternates.languages)) {
    assert.ok(url.startsWith('https://creovly.com'), `Alternate ${lang} must not use www: ${url}`);
    assert.ok(!url.includes('www.creovly.com'));
  }
  const sitemapEntries = sitemapMod.default();
  const nonDefaultPrefixes = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'].map((l) => `https://creovly.com/${l}`);
  assert.equal(sitemapEntries.length, 44, `Expected 44 English canonical URLs in sitemap, got ${sitemapEntries.length}`);
  for (const slug of ['youtube-thumbnail-readability-checker', 'youtube-thumbnail-variant-maker']) {
    const path = `/tools/${slug}`;
    const canonical = `https://creovly.com${path}`;
    const entry = sitemapEntries.find(({ url }) => url === canonical);
    assert.ok(entry, `Sitemap is missing ${path}`);
    assert.deepEqual(entry.alternates.languages, { en: canonical, 'x-default': canonical });
    assert.equal(i18nConfig.translatePath(path, 'es'), path);
  }
  for (const entry of sitemapEntries) {
    assert.ok(entry.url.startsWith('https://creovly.com'), `Sitemap URL must not use www: ${entry.url}`);
    assert.ok(!entry.url.includes('www.creovly.com'));
    assert.ok(
      !nonDefaultPrefixes.some((p) => entry.url === p || entry.url.startsWith(`${p}/`)),
      `Sitemap should omit localized URLs: ${entry.url}`
    );
  }
});

function getMessages(locale) {
  const dict = loadTsModule(`messages/${locale}/index.ts`);
  return dict.default || dict.messages || dict[`messages${locale.charAt(0).toUpperCase() + locale.slice(1)}`] || dict;
}

test('all 8 languages generate complete page metadata with canonical URLs and reciprocal hreflangs', () => {
  for (const locale of LOCALES) {
    const meta = metadataLib.createPageMetadata({
      title: 'Creovly Test Title',
      description: 'Creovly Test Description',
      path: '/privacy',
      locale,
    });

    const expectedCanonical =
      locale === 'en' ? 'https://creovly.com/privacy' : `https://creovly.com/${locale}/privacy`;
    assert.equal(meta.alternates.canonical, expectedCanonical);

    // Verify reciprocal hreflang entries
    for (const altLocale of LOCALES) {
      const expectedHref =
        altLocale === 'en'
          ? 'https://creovly.com/privacy'
          : `https://creovly.com/${altLocale}/privacy`;
      assert.equal(
        meta.alternates.languages[altLocale],
        expectedHref,
        `Missing/mismatched hreflang ${altLocale} on ${locale} page`
      );
    }
    assert.equal(meta.alternates.languages['x-default'], 'https://creovly.com/privacy');

    // Verify OpenGraph locale
    assert.equal(meta.openGraph.locale, OG_LOCALES[locale]);
  }
});

test('all 11 tool pages generate unique, localized metadata across all 8 languages', () => {
  for (const toolSlug of TOOLS) {
    for (const locale of LOCALES) {
      const meta = metadataLib.createToolMetadata(toolSlug, locale);
      const dict = i18nConfig.translations[locale];
      const toolTrans = dict.tools[toolSlug];

      assert.ok(toolTrans, `Tool translation missing for ${toolSlug} in ${locale}`);
      assert.ok(meta.title, `Metadata title missing for ${toolSlug} in ${locale}`);
      assert.ok(meta.description, `Metadata description missing for ${toolSlug} in ${locale}`);
      assert.ok(
        meta.keywords && meta.keywords.length >= 3,
        `Keywords missing for ${toolSlug} in ${locale}`
      );

      const expectedCanonical =
        locale === 'en'
          ? `https://creovly.com/tools/${toolSlug}`
          : `https://creovly.com/${locale}/tools/${toolSlug}`;
      assert.equal(meta.alternates.canonical, expectedCanonical);

      // Verify hreflang mapping
      for (const altLocale of LOCALES) {
        const expectedHref =
          altLocale === 'en'
            ? `https://creovly.com/tools/${toolSlug}`
            : `https://creovly.com/${altLocale}/tools/${toolSlug}`;
        assert.equal(meta.alternates.languages[altLocale], expectedHref);
      }
      assert.equal(
        meta.alternates.languages['x-default'],
        `https://creovly.com/tools/${toolSlug}`
      );
    }
  }
});

test('all tool pages have localized shell metadata and content in all 7 non-default locales', () => {
  const i18n = loadTsModule('config/i18n.ts');
  const NON_DEFAULT = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'];
  for (const loc of NON_DEFAULT) {
    const locTools = i18n.translations[loc]?.tools;
    assert.ok(locTools, `Missing tools for ${loc}`);
    for (const [slug, data] of Object.entries(locTools)) {
      assert.ok(data.title && data.title.length > 3, `Title too short for ${slug} in ${loc}`);
      assert.ok(data.description && data.description.length > 10, `Description too short for ${slug} in ${loc}`);
      assert.ok(data.categoryLabel && data.categoryLabel.length > 2, `Category label too short for ${slug} in ${loc}`);
    }
  }
});

test('all 8 languages render complete Privacy content with verified legal disclosures', () => {
  const REQUIRED_STORAGE_KEYS = [
    'creovly-studio-draft-v1',
    'creovly-checklist',
    'creovly-theme',
    'creovly-consent', // must match CONSENT_STORAGE_KEY in lib/consent.ts
    'creovly_channel_name_favorites',
  ];

  for (const locale of LOCALES) {
    const messages = getMessages(locale);
    const privacy = messages.pages.privacy;

    assert.ok(privacy, `Privacy page translations missing for ${locale}`);
    assert.ok(privacy.heading && privacy.heading.length > 3);
    assert.ok(privacy.subheading && privacy.subheading.length > 10);
    assert.ok(privacy.lastUpdated && privacy.lastUpdated.length > 3);

    const sections = privacy.sections;
    assert.ok(sections, `Privacy sections missing for ${locale}`);

    // Verify 6 distinct legal sections
    assert.ok(sections.clientSideTitle);
    assert.ok(sections.dataCollectTitle);
    assert.ok(sections.storageTitle);
    assert.ok(sections.analyticsTitle);
    assert.ok(sections.platformTitle);
    assert.ok(sections.contactTitle);

    // Verify localStorage inventory contains all 4 required keys
    const lsContent = JSON.stringify(sections.storageKeys);
    for (const key of REQUIRED_STORAGE_KEYS) {
      assert.ok(
        lsContent.includes(key),
        `Privacy section 3 in locale '${locale}' must disclose key '${key}'`
      );
    }

    // Verify Google Analytics disclosure
    const analyticsContent = JSON.stringify(sections.analyticsBody);
    assert.ok(
      analyticsContent.includes('Google Analytics') || analyticsContent.includes('GA4'),
      `Privacy section 4 in locale '${locale}' must reference Google Analytics`
    );

    // Verify contact form link
    assert.ok(
      sections.contactFormLink && sections.contactFormLink.length > 2,
      `Privacy section 6 in locale '${locale}' must provide contact form link`
    );
  }
});

test('all 8 languages render complete Terms of Service with verified legal clauses', () => {
  for (const locale of LOCALES) {
    const messages = getMessages(locale);
    const terms = messages.pages.terms;

    assert.ok(terms, `Terms page translations missing for ${locale}`);
    assert.ok(terms.heading && terms.heading.length > 3);
    assert.ok(terms.subheading && terms.subheading.length > 10);

    const sections = terms.sections;
    assert.ok(sections, `Terms sections missing for ${locale}`);

    // Verify 6 legal sections
    assert.ok(sections.purposeTitle);
    assert.ok(sections.ipTitle);
    assert.ok(sections.disclaimerTitle);
    assert.ok(sections.trademarksTitle);
    assert.ok(sections.liabilityTitle);
    assert.ok(sections.contactTitle);

    // Verify contact form link in terms
    assert.ok(
      sections.contactFormLink && sections.contactFormLink.length > 2,
      `Terms section 6 in locale '${locale}' must provide contact form link`
    );
  }
});

test('all 8 languages render complete About and Contact page content', () => {
  for (const locale of LOCALES) {
    const messages = getMessages(locale);

    // About Page
    const about = messages.pages.about;
    assert.ok(about, `About translations missing for ${locale}`);
    assert.ok(about.breadcrumb && about.breadcrumb.length >= 2);
    assert.ok(about.sections.missionTitle && about.sections.missionTitle.length > 3);
    assert.ok(about.sections.principlesTitle && about.sections.principlesTitle.length > 3);
    assert.equal(about.sections.principles.length, 4, `About principles in '${locale}' must have 4 entries`);
    assert.ok(about.sections.developerTitle && about.sections.developerTitle.length > 3);
    assert.ok(about.sections.developerBio.includes('{name}'), `About developerBio in '${locale}' must keep {name}`);
    assert.ok(about.sections.portraitAlt.includes('{name}'), `About portraitAlt in '${locale}' must keep {name}`);
    assert.ok(about.glanceTools.includes('{count}'), `About glanceTools in '${locale}' must keep {count}`);
    assert.ok(about.sections.feedbackTitle && about.sections.feedbackTitle.length > 3);

    // Contact Page
    const contact = messages.pages.contact;
    assert.ok(contact, `Contact translations missing for ${locale}`);
    assert.ok(contact.sidebar.directTitle && contact.sidebar.directTitle.length > 3);
    assert.equal(contact.sidebar.responseBody, undefined, `Contact in '${locale}' must not promise a response time`);
    assert.ok(contact.sidebar.featuresTitle && contact.sidebar.featuresTitle.length > 3);
    assert.ok(contact.form.launchEmailApp && contact.form.launchEmailApp.length > 3);
    assert.ok(contact.form.copiedNotification && contact.form.copiedNotification.length > 1);
  }
});

test('all 8 languages render educational guidance and interactive UI strings', () => {
  const GUIDANCE_KEYS = [
    'compressor',
    'resizer',
    'logoRemover',
    'shorts',
    'titleChecker',
  ];

  for (const locale of LOCALES) {
    const messages = getMessages(locale);

    // Tool guidance
    for (const toolKey of GUIDANCE_KEYS) {
      const guidance = messages.tools.guidance[toolKey];
      assert.ok(guidance, `Tool guidance missing for ${toolKey} in ${locale}`);
      assert.ok(guidance.p1 && guidance.p1.length > 10, `p1 missing/short for ${toolKey} in ${locale}`);
      assert.ok(guidance.p2 && guidance.p2.length > 10, `p2 missing/short for ${toolKey} in ${locale}`);
    }

    // Home Carousel
    const carousel = messages.home.carousel;
    assert.ok(carousel, `Carousel translations missing for ${locale}`);
    assert.ok(carousel.heading && carousel.heading.length > 3);
    assert.ok(carousel.viewDirectory && carousel.viewDirectory.length > 3);

    // Checklist
    const checklist = messages.checklist;
    assert.ok(checklist.hero.tag && checklist.hero.tag.length >= 2);
    assert.ok(checklist.status.auditReadiness && checklist.status.auditReadiness.length >= 2);
    assert.ok(checklist.status.completeLabel && checklist.status.completeLabel.length >= 2);
    assert.ok(checklist.status.storageNotice && checklist.status.storageNotice.length > 5);

    // Guides
    const guides = messages.guides;
    assert.ok(guides.index.readGuide && guides.index.readGuide.length > 2);
    assert.ok(guides.article.author && guides.article.author.length > 3);
    assert.ok(guides.article.sourcesDescription && guides.article.sourcesDescription.length > 5);

    // Studio Hero Workspace
    const ws = messages.home.studioWorkspace;
    assert.ok(ws, `studioWorkspace missing for ${locale}`);
    assert.ok(ws.colTitle && ws.colTitle.length > 3, `colTitle missing in ${locale}`);
    assert.ok(ws.videoTitleLabel && ws.videoTitleLabel.length > 3, `videoTitleLabel missing in ${locale}`);
    assert.ok(ws.sampleTitle1 && ws.sampleTitle1.length > 10, `sampleTitle1 missing in ${locale}`);
    assert.ok(ws.sampleTitle2 && ws.sampleTitle2.length > 10, `sampleTitle2 missing in ${locale}`);
    assert.ok(ws.sampleTitle3 && ws.sampleTitle3.length > 10, `sampleTitle3 missing in ${locale}`);
    assert.ok(ws.colThumbnail && ws.colThumbnail.length > 3, `colThumbnail missing in ${locale}`);
    assert.ok(ws.colChecklist && ws.colChecklist.length > 3, `colChecklist missing in ${locale}`);
    assert.ok(ws.checkAspect && ws.checkAspect.length > 3, `checkAspect missing in ${locale}`);
    assert.ok(ws.checkFileSize && ws.checkFileSize.length > 3, `checkFileSize missing in ${locale}`);
    assert.ok(ws.checkSafeZone && ws.checkSafeZone.length > 3, `checkSafeZone missing in ${locale}`);
    assert.ok(ws.exportZip && ws.exportZip.length > 5, `exportZip missing in ${locale}`);
  }
});

test('all 8 languages provide complete localized guide articles with sections, examples, checklists, and FAQs', () => {
  const guidesConfig = loadTsModule('config/guides-i18n.ts');
  const GUIDE_SLUGS = [
    'youtube-thumbnail-blueprint',
    'decoding-youtube-rpm',
    'youtube-shorts-safe-zone',
    'youtube-banner-size',
    'youtube-monetization-requirements',
    'how-to-change-youtube-thumbnail',
    'how-much-does-youtube-pay-per-1000-views',
  ];

  for (const locale of LOCALES) {
    for (const slug of GUIDE_SLUGS) {
      const guide = guidesConfig.localizedGuides[locale]?.[slug];
      assert.ok(guide, `Guide ${slug} missing in ${locale}`);
      assert.ok(guide.title && guide.title.length > 5, `Title missing for ${slug} in ${locale}`);
      assert.ok(guide.description && guide.description.length > 10, `Description missing for ${slug} in ${locale}`);
      assert.ok(guide.contentSections && guide.contentSections.length >= 3, `Sections missing for ${slug} in ${locale}`);
      for (const section of guide.contentSections) {
        assert.ok(section.heading && section.heading.length > 3, `Heading missing in ${slug} (${locale})`);
        assert.ok(section.body && section.body.length > 20, `Body missing in ${slug} (${locale})`);
      }
      assert.ok(guide.workedExample && guide.workedExample.title, `Worked example missing for ${slug} in ${locale}`);
      assert.ok(guide.workedExample.steps && guide.workedExample.steps.length >= 3, `Steps missing for ${slug} in ${locale}`);
      assert.ok(guide.checklist && guide.checklist.length >= 3, `Checklist missing for ${slug} in ${locale}`);
      assert.ok(guide.faqs && guide.faqs.length >= 3, `FAQs missing for ${slug} in ${locale}`);
    }
  }
});

