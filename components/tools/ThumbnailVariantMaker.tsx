'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { thumbnailPacks, variantFormats, type ThumbnailPack, type VariantFormat } from '@/config/thumbnail-variants';
import Alert from '@/components/feedback/Alert';
import DropZone from '@/components/form/DropZone';
import Input from '@/components/form/Input';
import Select from '@/components/form/Select';
import Button from '@/components/ui/Button';
import { createStudioZip } from '@/lib/studio-zip';
import { makeThumbnailVariants, type VariantSettings } from '@/lib/thumbnail-variants';
import { useBlobUrl } from './ImagePreview';
import ToolWorkspaceLayout from './ToolWorkspaceLayout';

type Generated = Awaited<ReturnType<typeof makeThumbnailVariants>>;
const initial: VariantSettings = { format: 'youtube', pack: 'neutral', headline: '', kicker: '', cropX: 50, cropY: 45 };
const formatOptions = Object.entries(variantFormats).map(([value, { label, width, height }]) => ({ value, label: `${label} · ${width} × ${height}` }));
const packOptions = Object.entries(thumbnailPacks).map(([value, { label }]) => ({ value, label }));
const horizontalOptions = [{ value: '0', label: 'Left' }, { value: '50', label: 'Center' }, { value: '100', label: 'Right' }];
const verticalOptions = [{ value: '0', label: 'Top' }, { value: '45', label: 'Center' }, { value: '100', label: 'Bottom' }];
const downloadClass = 'focus-ring rounded text-sm font-semibold text-[var(--brand-accent-deep)] underline';

function ExportCard({ variant, width, height, portrait }: { variant: Generated['results'][number]; width: number; height: number; portrait: boolean }) {
  const url = useBlobUrl(variant.blob);
  return (
    <figure className="space-y-2">
      <figcaption className="text-sm font-semibold">{variant.title}</figcaption>
      {url && <Image unoptimized src={url} alt={`Thumbnail variant ${variant.title}`} width={width} height={height} className={`block h-auto rounded-lg ${portrait ? 'w-44 max-w-full' : 'w-full'}`} />}
      {url && <a className={downloadClass} href={url} download={variant.name}>Download {variant.title[0]} JPEG</a>}
    </figure>
  );
}

export default function ThumbnailVariantMaker() {
  const [settings, setSettings] = useState(initial);
  const [file, setFile] = useState<File>();
  const [fileKey, setFileKey] = useState(0);
  const [output, setOutput] = useState<Generated>();
  const [archive, setArchive] = useState<Blob>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const archiveUrl = useBlobUrl(archive);

  function clearOutput() {
    setOutput(undefined);
    setArchive(undefined);
    setError('');
  }

  function update(values: Partial<VariantSettings>) {
    clearOutput();
    setSettings((current) => ({ ...current, ...values }));
  }

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!settings.headline.trim() || busy) return;
    clearOutput();
    setBusy(true);
    try {
      const generated = await makeThumbnailVariants(settings, file);
      setOutput(generated);
      setArchive(await createStudioZip(generated.results));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not finish the export.');
    } finally {
      setBusy(false);
    }
  }

  const pack = thumbnailPacks[settings.pack];

  return (
    <ToolWorkspaceLayout
      workspace={
        <form onSubmit={generate} className="space-y-4">
          <fieldset disabled={busy} className="space-y-4">
            <Select id="variant-pack" label="Template pack" options={packOptions} value={settings.pack} onChange={(event) => update({ pack: event.target.value as ThumbnailPack })} />
            <Input id="variant-headline" label="Headline" required maxLength={80} value={settings.headline} placeholder={pack.headline} onChange={(event) => update({ headline: event.target.value })} />
            <Input id="variant-kicker" label="Supporting text (optional)" maxLength={36} value={settings.kicker} placeholder={pack.kicker} onChange={(event) => update({ kicker: event.target.value })} />
            <Button variant="outline" size="sm" disabled={busy} onClick={() => update({ headline: pack.headline, kicker: pack.kicker })}>Use template text</Button>
            <DropZone key={fileKey} id="variant-photo" label="Background photo (optional)" maxSizeMB={20} disabled={busy} onFileSelect={(selected) => { clearOutput(); setFile(selected); }} onError={(message) => { setError(message); }} />
            {file && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Select id="variant-crop-x" label="Subject horizontal focus" options={horizontalOptions} value={String(settings.cropX)} onChange={(event) => update({ cropX: Number(event.target.value) })} />
                  <Select id="variant-crop-y" label="Subject vertical focus" options={verticalOptions} value={String(settings.cropY)} onChange={(event) => update({ cropY: Number(event.target.value) })} />
                </div>
                <Button variant="ghost" size="sm" disabled={busy} onClick={() => { clearOutput(); setFile(undefined); setFileKey((key) => key + 1); }}>Remove photo</Button>
              </>
            )}
            <Select id="variant-format" label="Export size" options={formatOptions} value={settings.format} onChange={(event) => update({ format: event.target.value as VariantFormat })} />
          </fieldset>
          <Button type="submit" disabled={busy || !settings.headline.trim()}>{busy ? 'Generating…' : 'Generate 3 variants'}</Button>
          {error && <Alert variant="error">{error}</Alert>}
        </form>
      }
      results={output ? (
        <div className="space-y-5">
          <p role="status" className="text-sm">{output.results.length} JPEGs · {output.width} × {output.height} px</p>
          {archiveUrl && <a className={downloadClass} href={archiveUrl} download={`creovly-${settings.format}-variants.zip`}>Download all 3 (ZIP)</a>}
          {output.results.map((variant) => (
            <ExportCard key={variant.name} variant={variant} width={output.width} height={output.height} portrait={output.height > output.width} />
          ))}
        </div>
      ) : <p role="status" className="text-sm text-[var(--text-muted)]">{busy ? 'Rendering your variants…' : 'Generate your variants to compare and download them here.'}</p>}
    />
  );
}
