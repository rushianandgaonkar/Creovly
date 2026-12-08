import { createPageMetadata } from '@/lib/metadata';
import ContactContent from '@/components/contact/ContactContent';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Contact Us',
  description:
    'Have feedback, a feature suggestion, or questions about Creovly? Reach out to our team and we will get back to you.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contact', href: '/contact' }])} />
      <ContactContent />
    </>
  );
}
