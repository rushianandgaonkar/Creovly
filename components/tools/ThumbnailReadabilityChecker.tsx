'use client';

import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent, type MouseEvent } from 'react';
import Alert from '@/components/feedback/Alert';
import DropZone from '@/components/form/DropZone';
import Select from '@/components/form/Select';
import Button from '@/components/ui/Button';
import { decodeImage } from '@/lib/image-compression';
import { pixelContrast, type ColorSample } from '@/lib/thumbnail-readability';
import ToolWorkspaceLayout from './ToolWorkspaceLayout';

const checks = [
  { id: 'legibility', label: 'Mobile text legibility', hint: 'Can you read the main words immediately at this size?' },
  { id: 'face', label: 'Face or subject prominence', hint: 'Can you recognize the face, expression, or main subject at a glance?' },
  { id: 'hierarchy', label: 'Text hierarchy', hint: 'Does one phrase catch your eye first, with any supporting text clearly secondary?' },
];
const reviewOptions = [
  { value: 'pending', label: 'To review' },
  { value: 'ready', label: 'Looks good' },
  { value: 'revise', label: 'Needs work' },
  { value: 'skip', label: 'Doesn’t apply' },
];

const mobileWidth = 240;
const maximumHeight = 420;

export default function ThumbnailReadabilityChecker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pending = useRef(0);
  const [preview, setPreview] = useState<ImageData>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState<Record<string, string>>({});
  const [samples, setSamples] = useState<ColorSample[]>([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => () => { pending.current++; }, []);
  useEffect(() => {
    if (preview) canvas.current?.getContext('2d')?.putImageData(preview, 0, 0);
  }, [preview]);

  function reset() {
    pending.current++;
    setPreview(undefined);
    setSamples([]);
    setReview({});
    setError('');
    setLoading(false);
  }

  async function load(file: File) {
    reset();
    const request = pending.current;
    setLoading(true);
    try {
      const bitmap = await decodeImage(file);
      try {
        if (request !== pending.current) return;
        const scale = Math.min(1, mobileWidth / bitmap.width, maximumHeight / bitmap.height);
        const surface = document.createElement('canvas');
        surface.width = Math.max(1, Math.round(bitmap.width * scale));
        surface.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = surface.getContext('2d');
        if (!context) throw new Error('Image preview is unavailable in this browser.');
        context.fillStyle = '#fff';
        context.fillRect(0, 0, surface.width, surface.height);
        context.imageSmoothingQuality = 'high';
        context.drawImage(bitmap, 0, 0, surface.width, surface.height);
        setCursor({ x: Math.floor(surface.width / 2), y: Math.floor(surface.height / 2) });
        setPreview(context.getImageData(0, 0, surface.width, surface.height));
      } finally {
        bitmap.close();
      }
    } catch (caught) {
      if (request === pending.current) setError(caught instanceof Error ? caught.message : 'Could not open this image.');
    } finally {
      if (request === pending.current) setLoading(false);
    }
  }

  function paste(event: ClipboardEvent<HTMLElement>) {
    const image = Array.from(event.clipboardData.items).find((item) => item.kind === 'file' && item.type.startsWith('image/'));
    const file = image?.getAsFile();
    if (!file) return;
    event.preventDefault();
    void load(file);
  }

  function sample(event: MouseEvent<HTMLButtonElement>) {
    if (!preview) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? Math.max(0, Math.min(preview.width - 1, Math.floor((event.clientX - box.left) / box.width * preview.width))) : cursor.x;
    const y = event.detail ? Math.max(0, Math.min(preview.height - 1, Math.floor((event.clientY - box.top) / box.height * preview.height))) : cursor.y;
    const index = (y * preview.width + x) * 4;
    const color: ColorSample = [preview.data[index], preview.data[index + 1], preview.data[index + 2]];
    setCursor({ x, y });
    setSamples((previous) => previous.length === 2 ? [color] : [...previous, color]);
  }

  function moveCursor(event: KeyboardEvent<HTMLButtonElement>) {
    if (!preview) return;
    const movement: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = movement[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 1;
    setCursor(({ x, y }) => ({
      x: Math.max(0, Math.min(preview.width - 1, x + direction[0] * step)),
      y: Math.max(0, Math.min(preview.height - 1, y + direction[1] * step)),
    }));
  }

  const ratio = samples.length === 2 ? pixelContrast(samples[0], samples[1]) : undefined;

  return (
    <ToolWorkspaceLayout
      workspace={
        <section onPaste={paste} aria-label="Thumbnail input" className="space-y-4">
          <DropZone id="readability-image" label="Select thumbnail" maxSizeMB={20} onFileSelect={load} onError={(message) => { reset(); setError(message); }} />
          <label className="block space-y-1 text-sm">
            <span>Or paste an image from your clipboard</span>
            <input readOnly aria-label="Paste thumbnail image" placeholder="Focus here and press Ctrl+V or ⌘V" className="focus-ring block w-full rounded-md border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3 py-2" />
          </label>
          {error && <Alert variant="error">{error}</Alert>}
          {loading && <p role="status" className="text-sm">Opening thumbnail…</p>}
          {(preview || loading) && <Button variant="outline" size="sm" onClick={reset}>Clear image</Button>}
          {preview && (
            <figure className="space-y-2">
              <figcaption className="text-sm font-medium">Mobile preview · {preview.width} px wide</figcaption>
              <button
                type="button"
                aria-label="Sample a color from the thumbnail"
                aria-describedby="readability-sampling"
                onClick={sample}
                onKeyDown={moveCursor}
                className="focus-ring group relative block max-w-full cursor-crosshair"
              >
                <canvas ref={canvas} width={preview.width} height={preview.height} className="block h-auto max-w-full" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_black] group-focus-visible:block"
                  style={{ left: `${(cursor.x + 0.5) / preview.width * 100}%`, top: `${(cursor.y + 0.5) / preview.height * 100}%` }}
                />
              </button>
              <p id="readability-sampling" className="text-xs text-[var(--text-muted)]">Pick a solid pixel inside a letter, then one on its immediate background. With the keyboard, move the target with the arrow keys and press Enter to sample.</p>
            </figure>
          )}
        </section>
      }
      results={preview ? (
        <div className="space-y-5">
          <h2 className="text-base font-semibold">Readability checklist</h2>
          <div className="space-y-2 rounded-lg bg-[var(--bg-canvas-subtle)] p-3">
            <h3 className="text-sm font-semibold">Sampled text contrast</h3>
            <p role="status" className="text-sm">
              {ratio === undefined
                ? (samples.length ? 'Text color sampled. Pick a background color next.' : 'Pick two colors in the preview.')
                : `${ratio.toFixed(2)}:1 · ${ratio >= 4.5 ? 'Meets the 4.5:1 reference' : 'Below the 4.5:1 reference'} for this pair.`}
            </p>
            {ratio !== undefined && <p className="text-xs text-[var(--text-muted)]">Sample other areas if the background varies behind the text.</p>}
            {samples.length > 0 && <Button variant="outline" size="sm" onClick={() => setSamples([])}>Clear samples</Button>}
          </div>
          {checks.map(({ id, label, hint }) => (
            <div key={id} className="space-y-1">
              <Select id={`readability-${id}`} label={label} options={reviewOptions} value={review[id] ?? 'pending'} aria-describedby={`readability-hint-${id}`} onChange={(event) => setReview({ ...review, [id]: event.target.value })} />
              <p id={`readability-hint-${id}`} className="text-xs text-[var(--text-muted)]">{hint}</p>
            </div>
          ))}
        </div>
      ) : <p className="text-sm text-[var(--text-muted)]">Add a thumbnail to start the mobile readability checklist.</p>}
    />
  );
}
