'use client';

import Button from '@/components/ui/Button';
import { toolRegistry } from '@/config/site';
import StudioHeroWorkspace from './StudioHeroWorkspace';
import { useI18n } from '@/lib/i18n';

interface CreatorHeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  launchStudioText?: string;
  exploreToolsText?: string;
  studioHref?: string;
  toolsHref?: string;
  locale?: string;
}

export default function CreatorHero({
  title,
  subtitle,
  description,
  launchStudioText,
  exploreToolsText,
  studioHref = '/studio',
  toolsHref = '#tools',
}: CreatorHeroProps) {
  const { t } = useI18n();
  const hero = t.home.hero;
  const count = toolRegistry.filter((tool) => tool.status === 'available').length;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h1 className="t-display text-[var(--text-ink)]">
            {title || hero.title}
            <span className="sr-only">: {subtitle || hero.subtitle}</span>
          </h1>
          <p className="t-lead mt-6 max-w-[46ch]">{description || hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={toolsHref} size="lg">{exploreToolsText || hero.exploreToolsText.replace('{count}', String(count))}</Button>
            <Button href={studioHref} variant="outline" size="lg">{launchStudioText || hero.launchStudioText}</Button>
          </div>
          <p className="mt-6 text-sm text-[var(--text-muted)]">{hero.clientSide}. {hero.noAccount}.</p>
        </div>
        <StudioHeroWorkspace />
      </div>
    </section>
  );
}
