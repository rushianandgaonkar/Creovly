'use client';

import React from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import type { GuideItem } from '@/lib/guides';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ToolCard from '@/components/ui/ToolCard';
import { toolRegistry } from '@/config/site';
import WorkedExampleCard from './WorkedExampleCard';
import ActionChecklist from './ActionChecklist';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { getLocalizedGuide } from '@/config/guides-i18n';
import { translations, getToolDescription } from '@/config/i18n';
import { getToolTitle } from '@/lib/tool-titles';
import { toolSeoContent } from '@/config/tool-guidance-i18n';
import { guideLinks } from '@/config/guide-links';

// Guides that have a companion tool: slug -> CTA key and tool slugs.
const companionTools: Record<string, { cta: 'thumbnail' | 'banner' | 'shorts'; tools: string[] }> = {
  'youtube-thumbnail-blueprint': { cta: 'thumbnail', tools: ['youtube-thumbnail-size', 'youtube-thumbnail-resizer', 'youtube-thumbnail-compressor'] },
  'youtube-banner-size': { cta: 'banner', tools: ['youtube-banner-size'] },
  'youtube-shorts-safe-zone': { cta: 'shorts', tools: ['youtube-shorts-safe-zone'] },
};

const englishExactAnchors: Record<string, string> = {
  'youtube-thumbnail-size': 'YouTube Thumbnail Size',
  'youtube-banner-size': 'YouTube Banner Size',
};

interface GuideArticleProps {
  guide: GuideItem;
}

export default function GuideArticle({ guide }: GuideArticleProps) {
  const { locale, t } = useI18n();
  const relatedTools = toolRegistry.filter((t) => guide.relatedToolIds.includes(t.id));
  const locGuide = getLocalizedGuide(guide.slug, locale);

  const displayTitle = locGuide?.title || guide.title;
  const displayCategory = locGuide?.category || guide.category;
  const displayReadTime = locGuide?.readTime || guide.readTime;
  const displayDesc = locGuide?.description || guide.description;
  const displaySections = locGuide?.contentSections || guide.contentSections;
  const displayWorkedExample = locGuide?.workedExample || guide.workedExample;
  const displayChecklist = locGuide?.checklist || guide.checklist;
  const displayFaqs = locGuide?.faqs || [];
  const companion = companionTools[guide.slug];
  const specs = (toolSeoContent[locale] || toolSeoContent.en).thumbnailSpecs;

  // Map official sources, using localized descriptions where available
  const displaySources = guide.officialSources.map((source, idx) => ({
    ...source,
    description: locGuide?.officialSources?.[idx]?.description || source.description,
    label: locGuide?.officialSources?.[idx]?.label || source.label,
  }));

  const anchor = (index: number) => `section-${index + 1}`;

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: t.guides.article.breadcrumbGuides, href: '/guides' }, { label: displayTitle }]} />

      <PageHero className="mb-10 sm:mb-14">
        <h1 className="t-page max-w-[22ch]">{displayTitle}</h1>
        <p className="mt-4 max-w-[66ch] text-base text-[var(--text-body)] sm:text-lg">{displayDesc}</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[var(--text-body)]">
          <span>{t.guides.article.author}</span>
          <span>{t.guides.article.lastVerifiedPrefix} <time>{guide.lastVerified}</time></span>
          <span>{displayReadTime}</span>
          <span>{displayCategory}</span>
        </p>
      </PageHero>

      <div className="gap-x-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]">
        <div className="max-w-[46rem] min-w-0 space-y-12 text-lg leading-relaxed text-[var(--text-body)]">
          {companion && (
            <p>
              {guideLinks[locale]?.cta[companion.cta] ?? guideLinks.en.cta[companion.cta]}{' '}
              {companion.tools.map((slug, i) => {
                const entry = toolRegistry.find((tool) => tool.slug === slug);
                if (!entry) return null;
                return (
                  <React.Fragment key={slug}>
                    {i > 0 && ', '}
                    <LocalizedLink href={entry.href} className="text-link focus-ring rounded">
                      {(locale === 'en' && englishExactAnchors[slug]) || translations[locale]?.tools?.[slug]?.title || entry.title}
                    </LocalizedLink>
                  </React.Fragment>
                );
              })}
            </p>
          )}

          {guide.slug === 'youtube-thumbnail-blueprint' && (
            <section aria-labelledby="thumb-specs-heading">
              <h2 id="thumb-specs-heading" className="t-title text-2xl text-[var(--text-ink)]">{specs.heading}</h2>
              <table className="mt-3 w-full border-b border-[var(--border-hairline)] text-base">
                <tbody>
                  {[
                    [specs.recommendedSize, specs.recommendedSizeVal],
                    [specs.aspectRatio, specs.aspectRatioVal],
                    [specs.maxSize, specs.maxSizeVal],
                    [specs.formats, specs.formatsVal],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-t border-[var(--border-hairline)]">
                      <th scope="row" className="w-2/5 py-3 pr-4 text-left font-normal">{label}</th>
                      <td className="py-3 font-semibold text-[var(--text-ink)] tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-base text-[var(--text-muted)]">{specs.note}</p>
            </section>
          )}

          {displaySections.map((section, idx) => (
            <section key={section.heading} id={anchor(idx)} className="scroll-mt-24">
              <h2 className="t-title text-2xl text-[var(--text-ink)] sm:text-3xl">{section.heading}</h2>
              <p className="mt-3">{section.body}</p>
              {section.keyTakeaway && (
                <p data-cat="publishing" className="cat-field mt-5 rounded-lg p-4 text-base">
                  <strong className="font-bold">{t.guides.article.keyTakeawayPrefix} </strong>
                  {section.keyTakeaway}
                </p>
              )}
            </section>
          ))}

          <WorkedExampleCard example={displayWorkedExample} />
          <ActionChecklist items={displayChecklist} guideTitle={displayTitle} />

          {displayFaqs.length > 0 && (
            <section aria-labelledby="guide-faqs-heading">
              <h2 id="guide-faqs-heading" className="t-title mb-4 text-2xl text-[var(--text-ink)]">{t.tools.shell.faqHeading}</h2>
              {displayFaqs.map((faq) => (
                <details key={faq.question} className="fold">
                  <summary className="focus-ring">
                    {faq.question}
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </summary>
                  <p className="pb-6 text-base">{faq.answer}</p>
                </details>
              ))}
            </section>
          )}
        </div>

        <aside className="mt-14 space-y-10 text-base lg:sticky lg:top-24 lg:mt-0 lg:self-start">
          <nav aria-label={displayTitle} className="hidden lg:block">
            <ol>
              {displaySections.map((section, idx) => (
                <li key={section.heading} className="border-t border-[var(--border-hairline)]">
                  <a href={`#${anchor(idx)}`} className="focus-ring block rounded py-2.5 leading-snug text-[var(--text-body)] hover:text-[var(--text-ink)] hover:underline">{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          {displaySources.length > 0 && (
            <section aria-label="Official Documentation" className="border-t-2 border-[var(--text-ink)] pt-4">
              <h2 className="t-title text-[var(--text-ink)]">{t.guides.article.verifiedLabel}</h2>
              <p className="mt-2 text-[var(--text-body)]">{t.guides.article.sourcesDescription}</p>
              <ul className="mt-4 space-y-4">
                {displaySources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-link focus-ring rounded">
                      {source.label}
                      <ExternalLink className="ml-1.5 inline h-4 w-4 align-[-2px]" aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-sm text-[var(--text-body)]">{source.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {relatedTools.length > 0 && (
        <section className="mt-20 border-t border-[var(--border-hairline)] pt-12 sm:mt-28" aria-labelledby="guide-tools-heading">
          <h2 id="guide-tools-heading" className="t-section text-[var(--text-ink)]">{t.guides.article.relatedToolsHeading}</h2>
          <p className="t-lead mt-3 max-w-[60ch]">{t.guides.article.appliedUtilitiesDesc}</p>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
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
      )}
    </article>
  );
}
