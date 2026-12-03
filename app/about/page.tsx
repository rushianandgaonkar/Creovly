import { createPageMetadata } from '@/lib/metadata';
import { translations } from '@/config/i18n';
import AboutContent from '@/components/pages/AboutContent';
import JsonLd from '@/components/seo/JsonLd';
import { aboutPageJsonLd, breadcrumbJsonLd } from '@/lib/structured-data';
import { getMessages } from '@/messages';

export const metadata = createPageMetadata({
  title: translations.en.about.title,
  description: translations.en.about.description,
  path: '/about',
  ogImage: '/og/about.png',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[aboutPageJsonLd(), breadcrumbJsonLd([{ name: getMessages('en').pages.about.breadcrumb, href: '/about' }])]} />
      <AboutContent />
    </>
  );
}
