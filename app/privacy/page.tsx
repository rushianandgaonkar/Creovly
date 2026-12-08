import { createPageMetadata } from '@/lib/metadata';
import PrivacyContent from '@/components/pages/PrivacyContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description:
    'How Creovly handles your data: image tools process your files in your browser, preferences stay in local storage, and analytics run only if you allow them.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Privacy Policy', href: '/privacy' }])} />
      <PrivacyContent />
    </>
  );
}
