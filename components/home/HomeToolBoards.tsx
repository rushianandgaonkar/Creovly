import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ToolIllustration from '@/components/tools/ToolIllustration';
import { toolCategories, toolRegistry } from '@/config/site';
import { defaultLocale, translatePath, type Locale } from '@/config/i18n';
import { getMessages } from '@/messages';
import { getToolTitle, shortToolTitle } from '@/lib/tool-titles';

const boards = {
  thumbnail: { span: 'lg:col-span-12', pictures: ['youtube-thumbnail-tester', 'youtube-banner-size', 'youtube-shorts-safe-zone'] },
  title: { span: 'lg:col-span-7', pictures: ['youtube-title-checker', 'youtube-timestamp-generator'] },
  'money-growth': { span: 'lg:col-span-5', pictures: ['youtube-revenue-calculator'] },
};

/** Every tool on one screen, one colour field per category. */
export default function HomeToolBoards({ locale = defaultLocale }: { locale?: Locale }) {
  const t = getMessages(locale);

  return (
    <section id="tools" aria-labelledby="discover-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6">
      <div className="grid items-end gap-x-8 gap-y-4 lg:grid-cols-12">
        <h2 id="discover-heading" className="t-section lg:col-span-7">{t.home.carousel.heading}</h2>
        <p className="t-lead lg:col-span-5">{t.home.carousel.subheading}</p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        {toolCategories.map((category) => {
          const board = boards[category.id];
          const wide = category.id === 'thumbnail';
          const tools = toolRegistry.filter((tool) => tool.category === category.id);
          return (
            <article key={category.id} data-cat={category.id} className={`cat-field reveal flex flex-col rounded-xl p-6 sm:p-8 ${board.span}`}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-3xl leading-tight font-extrabold tracking-tight [font-stretch:82%] sm:text-4xl">{t.tools.categories[category.message].label}</h3>
                <span className="text-lg font-bold tabular-nums">{tools.length}</span>
              </div>
              <p className="mt-2 max-w-[60ch] text-base text-[var(--field-body)]">{t.tools.categories[category.message].description}</p>

              <div className={`mt-6 grid grow gap-x-10 gap-y-8 ${wide ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'content-between'}`}>
                <div className={`grid gap-3 ${board.pictures.length > 1 ? 'grid-cols-2' : ''} ${wide ? 'content-start' : ''}`} aria-hidden="true">
                  {board.pictures.map((id, index) => (
                    <div key={id} className={`relative overflow-clip rounded-lg [--art-bg:var(--bg-canvas)] ${wide && index === 0 ? 'col-span-2 aspect-[16/8]' : 'aspect-[16/10]'} ${board.pictures.length === 1 ? 'aspect-[16/8]' : ''}`}>
                      <ToolIllustration toolId={id} />
                    </div>
                  ))}
                </div>
                <ul className={wide ? '' : 'gap-x-8 sm:columns-2'}>
                  {tools.map((tool) => (
                    <li key={tool.id} className="break-inside-avoid border-t border-[var(--field-rule)]">
                      <Link href={translatePath(tool.href, locale)} className="row-link focus-ring rounded-sm py-2.5 text-base leading-snug font-semibold">
                        {shortToolTitle(getToolTitle(t, tool.id, tool.title))}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-base"><Link href={translatePath('/tools', locale)} className="text-link focus-ring rounded">{t.home.carousel.viewDirectory}</Link></p>
    </section>
  );
}
