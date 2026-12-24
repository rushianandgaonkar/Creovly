import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { nonDefaultLocales, translations, type Locale } from '@/config/i18n';
import { createPageMetadata } from '@/lib/metadata';
import HomeToolBoards from '@/components/home/HomeToolBoards';
import CreatorHero from '@/components/home/CreatorHero';
import WorkflowShowcase from '@/components/home/WorkflowShowcase';
import WorkflowDestinations from '@/components/home/WorkflowDestinations';
import { HomeTasks, HomeTrust } from '@/components/home/HomeTasksAndTrust';
import JsonLd from '@/components/seo/JsonLd';
import { homeWebApplicationJsonLd } from '@/lib/structured-data';

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ locale }));
}

interface LocalizedPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!nonDefaultLocales.includes(locale as Locale)) {
    return {};
  }
  const loc = locale as Locale;
  const content = translations[loc];
  return createPageMetadata({
    title: content.home.title,
    description: content.home.description,
    path: `/${loc}`,
    locale: loc,
    keywords: [
      content.home.title,
      content.home.subtitle,
      ...Object.values(content.tools).map((t) => t.title),
    ],
  });
}

export default async function LocalizedHomePage({ params }: LocalizedPageProps) {
  const { locale } = await params;
  if (!nonDefaultLocales.includes(locale as Locale)) {
    notFound();
  }
  const loc = locale as Locale;
  const content = translations[loc];

  return (
    <>
      <JsonLd data={homeWebApplicationJsonLd(loc)} />
      <CreatorHero
        title={content.home.title}
        subtitle={content.home.subtitle}
        description={content.home.description}
        launchStudioText={content.home.launchStudio}
        exploreToolsText={content.home.exploreTools}
        studioHref={`/${loc}/studio`}
        toolsHref={`#tools`}
        locale={loc}
      />

      <HomeToolBoards locale={loc} />

      <HomeTasks locale={loc} />

      <WorkflowShowcase locale={loc} />

      <WorkflowDestinations />

      <HomeTrust locale={loc} />
    </>
  );
}
