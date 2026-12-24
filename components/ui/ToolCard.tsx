'use client';

import Badge from './Badge';
import type { ToolDefinition } from '@/types';
import ToolIllustration from '@/components/tools/ToolIllustration';
import { useI18n, LocalizedLink } from '@/lib/i18n';

export interface ToolCardProps extends Pick<ToolDefinition, 'title' | 'description' | 'href' | 'category' | 'badge' | 'status'> {
  toolId: string;
  headingAs?: 'h2' | 'h3' | 'h4';
}

/** Picture on the category colour, then the name and what it does. The whole tile is the link. */
export default function ToolCard({ toolId, title, description, href, category, badge, status, headingAs: Heading = 'h3' }: ToolCardProps) {
  const { t } = useI18n();
  const badgeLabels = { Popular: t.common.badges.popular, New: t.common.badges.new, Free: t.common.badges.free };
  const note = status === 'preview' ? t.common.badges.preview : status === 'available' ? badge && badgeLabels[badge] : 'Planned';

  return (
    <LocalizedLink href={href} className="tool-tile focus-ring group block rounded-xl">
      <span data-cat={category} className="block aspect-[16/10] overflow-clip rounded-xl">
        <ToolIllustration toolId={toolId} />
      </span>
      <Heading className="mt-4 flex items-start justify-between gap-3 text-xl leading-tight font-bold tracking-tight text-[var(--text-ink)] decoration-2 underline-offset-4 group-hover:underline">
        {title}
        {note && <Badge>{note}</Badge>}
      </Heading>
      <p className="mt-1.5 line-clamp-3 text-base text-[var(--text-body)]">{description}</p>
    </LocalizedLink>
  );
}
