import { siteConfig, toolRegistry } from '@/config/site';
import { developer } from '@/config/developer';
import type { Locale } from '@/config/i18n';
import { defaultLocale, translatePath, translations } from '@/config/i18n';
import { getMessages } from '@/messages';
import { tools as enTools } from '@/messages/en/tools';
import { getLocalizedGuide } from '@/config/guides-i18n';
import { toolContent } from '@/config/tool-content';
import { getGuideOgImage } from '@/lib/guides';

interface BreadcrumbItem {
  name: string;
  href: string;
}

/**
 * Generate BreadcrumbList JSON-LD for any page.
 * Always starts with Home → then each segment.
 */
export function breadcrumbJsonLd(
  items: BreadcrumbItem[],
  locale: Locale = defaultLocale,
) {
  const messages = getMessages(locale);
  const homeLabel = messages?.tools?.shell?.breadcrumbHome || 'Home';
  const homePath = locale === defaultLocale ? '/' : `/${locale}`;

  const allItems: BreadcrumbItem[] = [
    { name: homeLabel, href: homePath },
    ...items,
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(translatePath(item.href, locale), siteConfig.url).toString(),
    })),
  };
}

/**
 * Generate WebSite JSON-LD for reference/testing. Organization and WebSite are declared once in RootLayout.
 */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

/**
 * Generate homepage WebApplication JSON-LD (rendered only on / and /{locale}).
 */
export function homeWebApplicationJsonLd(locale: Locale = defaultLocale) {
  const path = locale === defaultLocale ? '/' : `/${locale}`;
  const url = new URL(path, siteConfig.url).toString();
  const content = translations[locale] || translations.en;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: siteConfig.name,
    url,
    description: content.home.description || siteConfig.description,
    image: `${siteConfig.url}/og-image.png`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any (Modern Web Browser)',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    inLanguage: locale === defaultLocale ? 'en' : locale,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

/**
 * Generate WebApplication JSON-LD for Creovly Publish Studio.
 */
export function studioWebApplicationJsonLd(locale: Locale = defaultLocale) {
  const path = translatePath('/studio', locale);
  const url = new URL(path, siteConfig.url).toString();
  const content = translations[locale] || translations.en;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: siteConfig.flagship.name,
    url,
    description: content.studio.description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any (Modern Web Browser)',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    inLanguage: locale === defaultLocale ? 'en' : locale,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

/**
 * Generate Organization JSON-LD with site name, url and logo.
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.svg`,
    description: siteConfig.description,
  };
}

/**
 * AboutPage + the developer as a Person. Organization and WebSite are declared
 * once in the root layout and referenced here by @id.
 */
export function aboutPageJsonLd(locale: Locale = defaultLocale) {
  const about = getMessages(locale).pages.about;
  const url = new URL(translatePath('/about', locale), siteConfig.url).toString();
  const personId = `${siteConfig.url}/about#developer`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: about.heroChip,
        description: about.subheading,
        inLanguage: locale === defaultLocale ? 'en' : locale,
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        about: [{ '@id': `${siteConfig.url}/#organization` }, { '@id': personId }],
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: developer.name,
        url,
        image: `${siteConfig.url}${developer.portrait.src}`,
        description: about.sections.developerBio.replace('{name}', developer.name),
        sameAs: developer.links.map((link) => link.href),
      },
    ],
  };
}

/**
 * Generate SoftwareApplication JSON-LD for an individual tool page.
 * Follows Google Structured Data guidelines for SoftwareApplication / UtilityApplication.
 */
export function toolSoftwareApplicationJsonLd(
  toolSlug: string,
  locale: Locale = defaultLocale,
) {
  const tool = toolRegistry.find((t) => t.slug === toolSlug);
  if (!tool) return null;

  const localeData = translations[locale]?.tools?.[toolSlug];
  const title = localeData?.title || tool.title;
  const description = localeData?.description || tool.description;
  const path = translatePath(tool.href, locale);
  const url = new URL(path, siteConfig.url).toString();

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: title,
    url,
    description,
    applicationCategory: tool.applicationCategory ?? 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      logo: `${siteConfig.url}/favicon.svg`,
    },
  };
}

// Backward-compatibility alias
export const toolWebApplicationJsonLd = toolSoftwareApplicationJsonLd;

const slugToFaqKey: Record<string, string> = {
  'youtube-thumbnail-compressor': 'compressor',
  'youtube-thumbnail-resizer': 'resizer',
  'youtube-banner-size': 'banner',
  'youtube-channel-name-generator': 'channelName',
  'youtube-tag-generator': 'tagGenerator',
  'youtube-description-generator': 'descriptionGenerator',
  'logo-background-remover': 'logoRemover',
  'youtube-shorts-safe-zone': 'shorts',
  'youtube-title-checker': 'titleChecker',
  'youtube-revenue-calculator': 'revenue',
  'youtube-rpm-calculator': 'rpm',
  'youtube-watch-hours-calculator': 'watchHours',
  'youtube-monetization-calculator': 'monetization',
  'youtube-link-generator': 'linkGenerator',
  'youtube-profile-picture-resizer': 'profilePicture',
  'engagement-rate-calculator': 'engagement',
  'youtube-thumbnail-downloader': 'thumbnailDownloader',
  'youtube-thumbnail-tester': 'thumbnailTester',
  'youtube-timestamp-generator': 'chapterGenerator',
  'words-to-minutes-calculator': 'scriptLength',
  'youtube-thumbnail-size': 'thumbnailSize',
  'best-time-to-post-on-youtube': 'bestTimeToPost',
  'youtube-hashtag-generator': 'hashtagGenerator',
  'youtube-cpm-calculator': 'cpm',
  'youtube-banner-maker': 'bannerMaker',
};

/**
 * Generate FAQPage JSON-LD wrapping the FAQ section for an individual tool page.
 */
export function toolFaqJsonLd(toolSlug: string, locale: Locale = defaultLocale) {
  const faqKey = slugToFaqKey[toolSlug];
  const messages = getMessages(locale);
  const faqs = faqKey
    ? (messages.tools?.faqs as Record<string, { question: string; answer: string }[]>)?.[faqKey]
      || (enTools.faqs as Record<string, { question: string; answer: string }[]>)[faqKey]
    : toolContent[toolSlug]?.faqs;

  if (!faqs || !Array.isArray(faqs) || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate Article JSON-LD for a guide page.
 */
export function guideArticleJsonLd(guide: {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  lastVerified: string;
}, locale: Locale = defaultLocale) {
  const locGuide = getLocalizedGuide(guide.slug, locale);
  const headline = locGuide?.title || guide.title;
  const description = locGuide?.description || guide.description;
  const category = locGuide?.category || guide.category;
  const path = translatePath(`/guides/${guide.slug}`, locale);
  const url = new URL(path, siteConfig.url).toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    url,
    image: `${siteConfig.url}${getGuideOgImage(guide.slug)}`,
    datePublished: '2026-10-01T00:00:00Z',
    dateModified: '2026-11-03T00:00:00Z',
    author: {
      '@type': 'Person',
      '@id': `${siteConfig.url}/about#developer`,
      name: developer.name,
      url: `${siteConfig.url}/about`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    articleSection: category,
    inLanguage: locale === defaultLocale ? 'en' : locale,
  };
}

/**
 * Generate FAQPage JSON-LD for a guide page.
 */
export function guideFaqJsonLd(slug: string, locale: Locale = defaultLocale) {
  const locGuide = getLocalizedGuide(slug, locale);
  const faqs = locGuide?.faqs;
  if (!faqs || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
