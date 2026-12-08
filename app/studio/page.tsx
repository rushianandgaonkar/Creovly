import { createPageMetadata } from '@/lib/metadata';
import PublishStudio from '@/components/studio/PublishStudio';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, studioWebApplicationJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Publish Studio — Prepare your next YouTube upload',
  description: 'Prepare your title, description, and image in one local workspace. Review publishing checks, save a text draft, and download a project package.',
  path: '/studio',
});

export default function StudioPage() {
  const schemas = [
    studioWebApplicationJsonLd(),
    breadcrumbJsonLd([{ name: 'Publish Studio', href: '/studio' }]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <PublishStudio />
      </div>
    </>
  );
}
