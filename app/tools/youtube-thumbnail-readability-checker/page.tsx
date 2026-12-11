import { createPageMetadata, getTool } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import ThumbnailReadabilityChecker from '@/components/tools/ThumbnailReadabilityChecker';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, toolSoftwareApplicationJsonLd } from '@/lib/structured-data';
import { LocalizedLink } from '@/lib/i18n';

const tool = getTool('youtube-thumbnail-readability-checker');

export const metadata = createPageMetadata({
  title: tool.title,
  description: tool.description,
  path: tool.href,
  ogImage: '/og/youtube-thumbnail-tester.png',
});

export default function ThumbnailReadabilityPage() {
  const schema = [
    breadcrumbJsonLd([{ name: 'Tools', href: '/tools' }, { name: tool.title, href: tool.href }]),
    toolSoftwareApplicationJsonLd(tool.slug),
  ].filter((item) => item !== null);

  return (
    <>
      <JsonLd data={schema} />
      <ToolPageShell
        title={tool.title}
        description={tool.description}
        category={tool.categoryLabel}
        categoryHref="/tools/thumbnail"
        toolSlug={tool.slug}
        educationalContent={
          <p>
            Review the draft at a small display size and measure pixel contrast wherever the text crosses a
            different background. Use the checklist to record which parts need a second pass, then compare
            the revised design in the <LocalizedLink href="/tools/youtube-thumbnail-tester" className="underline">YouTube Thumbnail Tester</LocalizedLink>.
          </p>
        }
      >
        <ThumbnailReadabilityChecker />
      </ToolPageShell>
    </>
  );
}
