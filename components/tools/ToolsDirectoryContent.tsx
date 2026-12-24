'use client';

import ToolDiscovery from '@/components/tools/ToolDiscovery';
import { toolRegistry } from '@/config/site';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { useI18n } from '@/lib/i18n';

export default function ToolsDirectoryContent() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: t.tools.shell.breadcrumbTools }]} />
      <PageHero className="mb-8">
        <h1 className="t-page">{t.tools.directory.heading}</h1>
        <p className="mt-3 max-w-[62ch] text-base text-[var(--text-body)] sm:text-lg">{t.tools.directory.subheading}</p>
      </PageHero>
      <ToolDiscovery tools={toolRegistry} />
    </div>
  );
}
