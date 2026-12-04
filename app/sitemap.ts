import type { MetadataRoute } from 'next';
import { siteConfig, toolRegistry } from '@/config/site';
import { guides } from '@/lib/guides';
import { getLanguageAlternates } from '@/config/i18n';
import { pageLastModified } from '@/config/page-dates';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  const basePaths = [
    '',
    '/studio',
    '/checklist',
    '/tools',
    '/tools/thumbnail',
    '/guides',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    ...toolRegistry.map((tool) => tool.href),
    ...guides.map((guide) => `/guides/${guide.slug}`),
  ];

  const allBaseRoutes = basePaths.map((path) => ({ path, lastModified: pageLastModified[path] }));

  // Keep only English canonical URLs in sitemap.xml so crawl budget focuses on the 42 primary pages.
  // Localized pages stay live and remain discoverable via hreflang alternates.
  const englishEntries: MetadataRoute.Sitemap = allBaseRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    alternates: {
      languages: getLanguageAlternates(route.path || '/', baseUrl),
    },
  }));

  return englishEntries;
}
