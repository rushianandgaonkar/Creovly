import { Plus } from 'lucide-react';
import { toolRegistry } from '@/config/site';

const availableCount = toolRegistry.filter((tool) => tool.status === 'available').length;

const items = [
  {
    q: 'What is Creovly?',
    a: `Creovly is a pre-publish workspace for YouTube creators. It brings ${availableCount} working tools together: thumbnail compression and resizing, a title length checker, a Shorts safe zone guide, a logo background remover and revenue calculators.`,
  },
  {
    q: 'What should I check before uploading a video?',
    a: 'Confirm the thumbnail is 16:9 and within YouTube’s 50 MB file limit, keep key text clear of the timestamp badge, and check that the first words of your title still read well when a phone feed truncates it. Publish Studio gathers these checks in one place.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. The tools are free to use without signing up, and the image tools process files in your browser instead of uploading them.',
  },
  {
    q: 'Where do I start?',
    a: 'Pick a single tool from the lists above for a quick job, or open Publish Studio to prepare a title, description and thumbnail together and export them as a ZIP.',
  },
];

export default function HomeGuide() {
  return (
    <section aria-labelledby="home-guide-heading" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-32">
      <div className="doc-section">
        <h2 id="home-guide-heading" className="doc-head t-section">Common questions</h2>
        <div className="doc-body">
          {items.map((item, index) => (
            <details key={item.q} className="fold" open={index === 0}>
              <summary>{item.q}<Plus className="h-5 w-5" aria-hidden="true" /></summary>
              <p className="max-w-[68ch] pb-6 text-base leading-relaxed text-[var(--text-body)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
