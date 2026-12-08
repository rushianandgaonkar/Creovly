import { createPageMetadata } from '@/lib/metadata';
import TermsContent from '@/components/pages/TermsContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Terms of Service',
  description:
    'Review the terms of service, acceptable use guidelines, and creator intellectual property rights for Creovly.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Terms of Service', href: '/terms' }])} />
      <TermsContent />
    </>
  );
}
