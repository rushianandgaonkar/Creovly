import { createPageMetadata } from '@/lib/metadata';
import HomeToolBoards from '@/components/home/HomeToolBoards';
import CreatorHero from '@/components/home/CreatorHero';
import WorkflowShowcase from '@/components/home/WorkflowShowcase';
import WorkflowDestinations from '@/components/home/WorkflowDestinations';
import { HomeTasks, HomeTrust } from '@/components/home/HomeTasksAndTrust';
import HomeGuide from '@/components/home/HomeGuide';
import JsonLd from '@/components/seo/JsonLd';
import { homeWebApplicationJsonLd } from '@/lib/structured-data';

export const metadata = createPageMetadata({
  title: 'Free YouTube Creator Tools for Thumbnails & Titles | Creovly',
  description:
    'Explore free YouTube creator tools by Creovly. Compress and resize thumbnails, analyze titles, check Shorts safe zones, and calculate revenue.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeWebApplicationJsonLd()} />
      <CreatorHero />

      <HomeToolBoards />

      <HomeTasks />

      <WorkflowShowcase />

      <WorkflowDestinations />

      <HomeTrust />

      <HomeGuide />
    </>
  );
}
