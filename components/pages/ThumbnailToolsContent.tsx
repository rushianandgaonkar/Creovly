'use client';

import type { ReactNode } from 'react';
import { toolRegistry } from '@/config/site';
import ToolCard from '@/components/ui/ToolCard';
import Button from '@/components/ui/Button';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { getToolDescription } from '@/config/i18n';
import { getToolTitle } from '@/lib/tool-titles';

const link = (href: string, label: string) => <LocalizedLink href={href} className="text-link focus-ring rounded">{label}</LocalizedLink>;

const routine: { title: string; body: ReactNode }[] = [
  {
    title: 'Resize & Crop Canvas Geometry',
    body: <>Use the {link('/tools/youtube-thumbnail-resizer', 'Thumbnail Resizer')} to standardize to 1280×720 HD or 1920×1080 Full HD with focal crop alignment.</>,
  },
  {
    title: 'Optimize File Size & Format',
    body: <>Run the image through the {link('/tools/youtube-thumbnail-compressor', 'Thumbnail Compressor')} to make the file smaller so it uploads faster (YouTube supports up to 50 MB) and uses recommended JPG or PNG formats.</>,
  },
  {
    title: 'Verify Mobile Readability',
    body: <>Check off your visual assets on the {link('/checklist', 'Pre-Publish Checklist')} or bundle them into {link('/studio', 'Publish Studio')}.</>,
  },
];

export default function ThumbnailToolsContent() {
  const { t, locale, translateHref } = useI18n();
  const tools = toolRegistry.filter((tool) => tool.category === 'thumbnail');

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: t.tools.shell.breadcrumbTools, href: '/tools' }, { label: t.tools.categories.thumbnail.label }]} />

      <PageHero tone="thumbnail" className="mb-12">
        <h1 className="t-page">Thumbnail & Packaging Toolkit</h1>
        <p className="mt-3 max-w-[66ch] text-base text-[var(--text-body)] sm:text-lg">
          Check readability, create variants, resize artwork, and compress thumbnails in your browser.
          Creovly targets 2 MB for faster uploads on mobile connections, and YouTube accepts custom video thumbnails up to 50 MB on mobile and desktop.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={translateHref('/tools/youtube-thumbnail-compressor')} size="lg">Compress Thumbnail</Button>
          <Button href={translateHref('/tools/youtube-thumbnail-resizer')} size="lg" variant="outline">Resize & Crop Canvas</Button>
        </div>
      </PageHero>

      <section aria-labelledby="thumbnail-tools-heading">
        <h2 id="thumbnail-tools-heading" className="t-section">Thumbnail & Shorts Tools</h2>
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              toolId={tool.id}
              category={tool.category}
              title={getToolTitle(t, tool.id, tool.title)}
              description={getToolDescription(locale, tool.id, tool.description)}
              href={tool.href}
              status={tool.status}
            />
          ))}
        </div>
      </section>

      <section className="doc-section mt-20" aria-labelledby="routine-heading">
        <div className="doc-head"><h2 id="routine-heading" className="t-section">Standard 3-Step Packaging Routine</h2></div>
        <ol className="doc-body">
          {routine.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-[var(--border-hairline)] py-6 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_minmax(0,1fr)]">
              <span className="text-4xl leading-none font-extrabold tabular-nums [font-stretch:78%] sm:text-5xl" aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className="t-title">{step.title}</h3>
                <p className="mt-2 max-w-[60ch] text-base text-[var(--text-body)]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
