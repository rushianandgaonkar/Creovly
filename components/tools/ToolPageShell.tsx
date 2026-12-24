'use client';

import React from 'react';
import { Download, Plus } from 'lucide-react';
import ToolCard from '@/components/ui/ToolCard';
import Alert from '@/components/feedback/Alert';
import ToolWorkspaceLayout from './ToolWorkspaceLayout';
import { toolRegistry } from '@/config/site';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { toolFacts } from '@/config/tool-facts';
import type { FAQItem } from '@/types';
import { toolGuidance } from '@/config/tool-guidance';
import ToolDemonstration from './ToolDemonstration';
import ToolSteps from './ToolSteps';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { translations, getToolDescription } from '@/config/i18n';
import { toolSeoContent } from '@/config/tool-guidance-i18n';
import { guideLinks } from '@/config/guide-links';
import { getToolTitle } from '@/lib/tool-titles';

export interface ToolPageShellProps {
  title: string;
  description: string;
  category: string;
  categoryHref: string;
  toolSlug: string;
  faqs?: FAQItem[];
  workspace?: React.ReactNode;
  results?: React.ReactNode;
  children?: React.ReactNode;
  educationalContent?: React.ReactNode;
  className?: string;
}

const previewFaqs: FAQItem[] = [
  {
    question: 'Can I use this tool to process my content yet?',
    answer:
      'This is a workspace preview. The controls show the planned workflow, and the results are fixed examples. Analysis, downloads, and exports are not available yet.',
  },
  {
    question: 'Are the sample results based on my inputs?',
    answer:
      'No. Changing an input does not update these illustrative results. They are not predictions or validated measurements.',
  },
];

export const ToolPageShell: React.FC<ToolPageShellProps> = ({
  title,
  description,
  category,
  categoryHref,
  toolSlug,
  faqs,
  workspace,
  results,
  children,
  educationalContent,
  className = '',
}) => {
  const { t, locale } = useI18n();
  const tool = toolRegistry.find((entry) => entry.slug === toolSlug);
  const isPreview = tool?.status !== 'available';

  const toolTrans = translations[locale]?.tools[toolSlug];
  const displayTitle = toolTrans?.title || title;
  const displayDescription = toolTrans?.description || description;
  const displayCategory = toolTrans?.categoryLabel || category;

  const slugToFaqKey: Record<string, keyof typeof t.tools.faqs> = {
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

  const localizedFaqs = slugToFaqKey[toolSlug] ? t.tools.faqs[slugToFaqKey[toolSlug]] : undefined;
  const displayedFaqs = localizedFaqs ?? faqs ?? (isPreview ? previewFaqs : []);

  const preferredRelated = toolGuidance[toolSlug]?.related ?? [];
  const relatedTools = toolRegistry
    .filter((entry) => entry.slug !== toolSlug)
    .sort((a, b) => {
      const aRank = preferredRelated.indexOf(a.slug);
      const bRank = preferredRelated.indexOf(b.slug);
      return (
        (aRank < 0 ? 99 : aRank) - (bRank < 0 ? 99 : bRank) ||
        Number(b.category === tool?.category) - Number(a.category === tool?.category)
      );
    })
    .slice(0, 3);


  const seo = toolSeoContent[locale] || toolSeoContent.en;
  const gl = guideLinks[locale] || guideLinks.en;
  const guideSentence = (href: string, text: { lead: string; link: string; end: string }) => (
    <p>
      {text.lead}{' '}
      <LocalizedLink href={href} className="text-link focus-ring rounded">
        {text.link}
      </LocalizedLink>
      {text.end}
    </p>
  );

  const specTable = (heading: string, rows: [string, string][], note: string) => (
    <div>
      <h2 className="t-title text-[var(--text-ink)]">{heading}</h2>
      <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="border-t border-[var(--border-hairline)] py-3">
            <dt className="text-sm text-[var(--text-muted)]">{label}</dt>
            <dd className="text-base font-semibold text-[var(--text-ink)] tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{note}</p>
    </div>
  );
  const templateBox = (Heading: 'h2' | 'h3', heading: string, text: string, file: string, action: string) => (
    <div className="rounded-xl bg-[var(--bg-canvas-subtle)] p-5 sm:p-6">
      <Heading className="t-title text-[var(--text-ink)]">{heading}</Heading>
      <p className="mt-2">{text}</p>
      <a href={`/templates/${file}`} download={file} className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-on-primary)] hover:bg-[var(--brand-primary-hover)]">
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        {action}
      </a>
    </div>
  );

  const renderGuidance = () => {
    if (toolSlug === 'youtube-thumbnail-compressor' && t.tools.guidance?.compressor) {
      const g = t.tools.guidance.compressor;
      return (
        <>
          <p>{g.p1}</p>
          <p>{g.p2}</p>
          <p>
            <a
              href="https://support.google.com/youtube/answer/72431?hl=en"
              className="text-link focus-ring rounded"
            >
              {g.linkText}
            </a>{' '}
            {g.linkSuffix}
          </p>
        </>
      );
    }
    if (toolSlug === 'youtube-thumbnail-resizer' && t.tools.guidance?.resizer) {
      const g = t.tools.guidance.resizer;
      const specs = seo.thumbnailSpecs;
      return (
        <>
          {specTable(specs.heading, [[specs.recommendedSize, specs.recommendedSizeVal], [specs.aspectRatio, specs.aspectRatioVal], [specs.maxSize, specs.maxSizeVal], [specs.formats, specs.formatsVal]], specs.note)}
          <p>{g.p1}</p>
          <p>{g.p2}</p>
          <p>{g.p3}</p>
          <p>{g.p4}</p>
          {guideSentence('/guides/youtube-thumbnail-blueprint', gl.resizer)}
        </>
      );
    }
    if (toolSlug === 'youtube-banner-size') {
      const specs = seo.bannerSpecs;
      return (
        <>
          {specTable(specs.heading, [[specs.recommendedSize, specs.recommendedSizeVal], [specs.safeArea, specs.safeAreaVal], [specs.maxSize, specs.maxSizeVal], [specs.formats, specs.formatsVal]], specs.note)}
          {templateBox('h3', specs.cardTitle, specs.cardDesc, 'youtube-banner-size-template.png', specs.downloadTemplateBtn)}
          {guideSentence('/guides/youtube-banner-size', gl.banner)}
        </>
      );
    }
    if (toolSlug === 'logo-background-remover' && t.tools.guidance?.logoRemover) {
      const g = t.tools.guidance.logoRemover;
      return (
        <>
          <p>{g.p1}</p>
          <p>{g.p2}</p>
          <p>{g.p3}</p>
        </>
      );
    }
    if (toolSlug === 'youtube-shorts-safe-zone' && t.tools.guidance?.shorts) {
      const g = t.tools.guidance.shorts;
      const tmpl = seo.shortsTemplate;
      return (
        <>
          <p>{g.p1}</p>
          {templateBox('h2', tmpl.heading, tmpl.body, 'youtube-shorts-safe-zone-template.png', tmpl.downloadBtn)}
          <p>{g.p2}</p>
          <p>{g.p3}</p>
          {guideSentence('/guides/youtube-shorts-safe-zone', gl.shorts)}
        </>
      );
    }
    if (toolSlug === 'youtube-title-checker' && t.tools.guidance?.titleChecker) {
      const g = t.tools.guidance.titleChecker;
      return (
        <>
          <p>{g.p1}</p>
          <p>{g.p2}</p>
          <p>{g.p3}</p>
        </>
      );
    }
    const about = {
      'youtube-link-generator': t.linkGenerator,
      'youtube-profile-picture-resizer': t.profilePicture,
      'engagement-rate-calculator': t.engagement,
      'youtube-thumbnail-downloader': t.thumbnailDownloader,
      'youtube-thumbnail-tester': t.thumbnailTester,
      'youtube-timestamp-generator': t.chapterGenerator,
      'words-to-minutes-calculator': t.scriptLength,
      'youtube-tag-generator': t.tagGenerator,
      'youtube-description-generator': t.descriptionGenerator,
      'youtube-channel-name-generator': t.channelName,
      'youtube-thumbnail-size': t.thumbnailSize,
      'best-time-to-post-on-youtube': t.bestTimeToPost,
      'youtube-hashtag-generator': t.hashtagGenerator,
      'youtube-banner-maker': t.bannerMaker,
    }[toolSlug];
    if (about) {
      const source = {
        'youtube-banner-maker': { href: 'https://support.google.com/youtube/answer/10456525', label: (about as any).sourceLabel },
        'youtube-thumbnail-size': { href: 'https://support.google.com/youtube/answer/72431', label: (about as any).sourceLabel },
        'youtube-hashtag-generator': { href: 'https://support.google.com/youtube/answer/6390658', label: (about as any).sourceLabel },
        'youtube-profile-picture-resizer': { href: 'https://support.google.com/youtube/answer/10456525', label: (about as any).sourceLabel },
        'youtube-timestamp-generator': { href: 'https://support.google.com/youtube/answer/9884579', label: (about as any).sourceLabel },
      }[toolSlug];
      return (
        <>
          <p>{about.about1}</p>
          <p>{about.about2}</p>
          {source && source.label && (
            <p>
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-link focus-ring rounded">
                {source.label}
              </a>
            </p>
          )}
        </>
      );
    }
    return educationalContent;
  };

  const activeGuidance = renderGuidance();
  const facts = locale === 'en' ? toolFacts[toolSlug] : undefined;
  const { step1Title, step1Heading, step1Body, step2Title, step2Heading, step2Body, step3Title, step3Heading, step3Body } = t.tools.shell.defaultSteps;

  return (
    <div className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 ${className}`}>
      <Breadcrumbs
        items={[
          { label: t.tools.shell.breadcrumbTools, href: '/tools' },
          ...(categoryHref === '/tools' ? [] : [{ label: displayCategory, href: categoryHref }]),
          { label: displayTitle },
        ]}
      />

      <PageHero tone={tool?.category} className="mb-4 grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h1 className="t-page">{displayTitle}</h1>
          <p className="mt-3 max-w-[58ch] text-base text-[var(--text-body)] sm:text-lg">{displayDescription}</p>
        </div>
        {facts ? (
          <dl className="text-base">
            {([['You add', facts.add], ['You get', facts.get], ['Limits', facts.limit]] as const).map(([label, value]) => (
              <div key={label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border-t border-[var(--field-rule)] py-2">
                <dt className="text-[var(--text-body)]">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="text-base font-semibold">
            {[t.home.hero.clientSide, t.home.hero.noAccount].map((fact) => (
              <li key={fact} className="border-t border-[var(--field-rule)] py-2">{fact}</li>
            ))}
          </ul>
        )}
      </PageHero>

      {isPreview && (
        <div className="mb-4">
          <Alert variant="info" title={t.tools.shell.previewAlertTitle}>
            {t.tools.shell.previewAlertBody}
          </Alert>
        </div>
      )}

      {children ?? <ToolWorkspaceLayout workspace={workspace} results={results} preview={isPreview} />}

      <div className="mt-12 sm:mt-20">
        {!isPreview && (
          <>
            <ToolSteps slug={toolSlug} />
            <ToolDemonstration slug={toolSlug} />
          </>
        )}

        <section className="doc-section" aria-labelledby="guide-heading">
          <div className="doc-head">
            <h2 id="guide-heading" className="t-section text-[var(--text-ink)]">
              {t.tools.shell.aboutHeading.replace('{title}', displayTitle)}
            </h2>
          </div>
          <div className="doc-body doc-prose">
            {activeGuidance ?? (
              <>
                <p>{t.tools.shell.previewAlertBody}</p>
                {[[step1Title, step1Heading, step1Body], [step2Title, step2Heading, step2Body], [step3Title, step3Heading, step3Body]].map(([label, heading, text]) => (
                  <div key={label} className="border-t border-[var(--border-hairline)] pt-4">
                    <h3 className="font-semibold text-[var(--text-ink)]">{label}: {heading}</h3>
                    <p className="mt-1">{text}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>

        {displayedFaqs.length > 0 && (
          <section className="doc-section" aria-labelledby="faq-heading">
            <div className="doc-head">
              <h2 id="faq-heading" className="t-section text-[var(--text-ink)]">{t.tools.shell.faqHeading}</h2>
            </div>
            <div className="doc-body">
              {displayedFaqs.map((faq) => (
                <details key={faq.question} className="fold">
                  <summary className="focus-ring">
                    {faq.question}
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </summary>
                  <div className="doc-prose pb-6">{faq.answer}</div>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-[var(--border-hairline)] pt-10 sm:pt-16" aria-labelledby="related-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-heading" className="t-section text-[var(--text-ink)]">{t.tools.shell.relatedHeading}</h2>
            <LocalizedLink href="/tools" className="text-link focus-ring rounded text-base">{t.tools.shell.relatedViewAll}</LocalizedLink>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((relTool) => (
              <ToolCard
                key={relTool.id}
                toolId={relTool.id}
                category={relTool.category}
                title={getToolTitle(t, relTool.id, relTool.title)}
                description={getToolDescription(locale, relTool.id, relTool.description)}
                href={relTool.href}
                badge={relTool.badge}
                status={relTool.status}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ToolPageShell;
