'use client';

import ToolCard from '@/components/ui/ToolCard';
import { toolRegistry } from '@/config/site';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { guides as staticGuides } from '@/lib/guides';
import { getToolDescription } from '@/config/i18n';
import { getToolTitle } from '@/lib/tool-titles';
import { useI18n, LocalizedLink } from '@/lib/i18n';

export default function GuidesContent() {
  const { t, locale } = useI18n();
  const guidesIndex = t.guides.index;
  const guideItems = t.guides.items;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: t.guides.article.breadcrumbGuides }]} />

      <PageHero className="mb-6 sm:mb-10">
        <h1 className="t-page">{guidesIndex.heading}</h1>
        <p className="mt-3 max-w-[62ch] text-base text-[var(--text-body)] sm:text-lg">{guidesIndex.subheading}</p>
      </PageHero>

      <div className="border-b border-[var(--border-hairline-strong)]">
        {staticGuides.map((guide) => {
          const localized = guideItems[guide.slug as keyof typeof guideItems];
          return (
            <article key={guide.slug} className="group relative grid gap-x-10 gap-y-2 border-t border-[var(--border-hairline-strong)] py-7 first:border-t-0 lg:grid-cols-12">
              <div className="flex gap-x-4 text-sm text-[var(--text-muted)] lg:order-3 lg:col-span-2 lg:flex-col lg:text-right">
                <span>{localized?.category || guide.category}</span>
                <span>{localized?.readTime || guide.readTime}</span>
              </div>
              <h2 className="text-2xl leading-tight font-bold decoration-2 underline-offset-4 group-hover:underline lg:col-span-5">
                <LocalizedLink href={`/guides/${guide.slug}`} className="focus-ring rounded after:absolute after:inset-0">
                  {localized?.title || guide.title}
                </LocalizedLink>
              </h2>
              <div className="lg:col-span-5">
                <p className="text-base text-[var(--text-body)]">{localized?.description || guide.description}</p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{t.guides.article.lastVerifiedPrefix} {guide.lastVerified}</p>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-20 sm:mt-28" aria-labelledby="guide-tools-heading">
        <h2 id="guide-tools-heading" className="t-section">{t.guides.article.relatedToolsHeading}</h2>
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {toolRegistry.slice(0, 3).map((tool) => (
            <ToolCard
              key={tool.id}
              toolId={tool.id}
              category={tool.category}
              title={getToolTitle(t, tool.id, tool.title)}
              description={getToolDescription(locale, tool.id, tool.description)}
              href={tool.href}
              badge={tool.badge}
              status={tool.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
