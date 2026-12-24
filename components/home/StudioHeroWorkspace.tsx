'use client';

import { useState } from 'react';
import { Check, TriangleAlert } from 'lucide-react';
import ColorBars from '@/components/ui/ColorBars';
import { useI18n } from '@/lib/i18n';

const PHONE_CUTOFF = 50;
const TITLE_LIMIT = 100;

/** Working preview: type a title and see where a phone feed cuts it, next to a sample thumbnail. */
export default function StudioHeroWorkspace() {
  const { t } = useI18n();
  const ws = t.home.studioWorkspace;

  const samples = [
    { name: ws.presetWorkflow, title: ws.sampleTitle1, src: '/examples/thumb-podcast.webp', width: 1280, height: 720, time: '14:20' },
    { name: ws.presetFraming, title: ws.sampleTitle2, src: '/examples/thumb-camera.webp', width: 1280, height: 720, time: '08:45' },
    { name: ws.presetShorts, title: ws.sampleTitle3, src: '/examples/shorts-source.webp', width: 1080, height: 1920, time: '00:54' },
  ];
  const [active, setActive] = useState(0);
  const [draft, setDraft] = useState<string | null>(null);
  const sample = samples[active];
  const title = draft ?? sample.title;
  const length = title.length;
  const landscape = sample.width > sample.height;

  const checks = [
    { label: ws.checkAspect, ok: landscape },
    { label: ws.checkHook, ok: length > 0 && length <= PHONE_CUTOFF },
  ];

  return (
    <div className="min-w-0">
      <div className="relative aspect-video overflow-clip rounded-xl bg-[var(--mast-bg)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={sample.src}
          src={sample.src}
          alt={ws.previewAlt}
          width={sample.width}
          height={sample.height}
          fetchPriority="high"
          className={`h-full w-full ${landscape ? 'object-cover' : 'object-contain'}`}
        />
        <span className="absolute right-3 bottom-3 rounded bg-black/85 px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">{sample.time}</span>
        <span className="absolute bottom-3 left-3 rounded bg-black/85 px-1.5 py-0.5 font-mono text-xs text-white">{sample.width} × {sample.height}</span>
        <ColorBars key={active} className="test-card" />
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="hero-studio-title" className="text-sm font-semibold text-[var(--text-ink)]">{ws.videoTitleLabel}</label>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">{ws.charsCount.replace('{count}', String(length))}</span>
        </div>
        <input
          id="hero-studio-title"
          type="text"
          value={title}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={ws.titlePlaceholder}
          aria-describedby="hero-title-status"
          className="focus-ring mt-2 h-12 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 text-base font-medium text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
        />

        {/* Character ruler: the first half is what a phone feed shows. */}
        <div className="relative mt-3 h-2 overflow-clip rounded-sm bg-[var(--bg-canvas-inset)]" aria-hidden="true">
          <div
            className={`h-full origin-left transition-transform duration-200 ${length <= PHONE_CUTOFF ? 'bg-[var(--bar-green)]' : 'bg-[var(--bar-yellow)]'}`}
            style={{ transform: `scaleX(${Math.min(length / TITLE_LIMIT, 1)})` }}
          />
          <span className="absolute inset-y-0 left-1/2 w-0.5 bg-[var(--text-ink)]" />
        </div>
        <p id="hero-title-status" className="mt-2 text-sm text-[var(--text-body)]">
          {length <= PHONE_CUTOFF ? ws.statusOptimal : length <= 70 ? ws.statusTruncates : ws.statusExceeds}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-4">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium" aria-live="polite">
          {checks.map((check) => (
            <li key={check.label} className={`flex items-center gap-1.5 ${check.ok ? 'text-[var(--state-success-text)]' : 'text-[var(--state-warning-text)]'}`}>
              {check.ok ? <Check className="h-4 w-4" aria-hidden="true" /> : <TriangleAlert className="h-4 w-4" aria-hidden="true" />}
              {check.label}
              <span className="sr-only">: {check.ok ? ws.badgePass : ws.badgeWarn}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-2" role="group" aria-label={ws.previewStyleLabel}>
          {samples.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={item.name}
              aria-pressed={active === index}
              onClick={() => { setActive(index); setDraft(null); }}
              className="focus-ring h-10 w-16 cursor-pointer overflow-clip rounded-md opacity-60 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-[var(--text-ink)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt="" width={64} height={40} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
