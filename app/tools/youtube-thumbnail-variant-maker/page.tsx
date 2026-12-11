import { createPageMetadata, getTool } from '@/lib/metadata';
import ToolPageShell from '@/components/tools/ToolPageShell';
import ThumbnailVariantMaker from '@/components/tools/ThumbnailVariantMaker';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, toolSoftwareApplicationJsonLd } from '@/lib/structured-data';

const tool = getTool('youtube-thumbnail-variant-maker');

export const metadata = createPageMetadata({
  title: tool.title,
  description: tool.description,
  path: tool.href,
  ogImage: '/og/youtube-thumbnail-resizer.png',
});

export default function ThumbnailVariantPage() {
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
            The maker produces three layouts in your selected format. For a clean comparison, use the same
            headline and source photo across the three crops. If your publishing app selects a cover from the
            video, add your chosen cover as a frame before exporting the video.
          </p>
        }
      >
        <ThumbnailVariantMaker />
      </ToolPageShell>
    </>
  );
}
