import { thumbnailPacks, variantFormats, type ThumbnailPack, type VariantFormat } from '../config/thumbnail-variants';
import { decodeImage } from './image-compression';
import { resizeGeometry } from './image-resize';

export interface VariantSettings {
  format: VariantFormat;
  pack: ThumbnailPack;
  headline: string;
  kicker: string;
  cropX: number;
  cropY: number;
}

const layouts = [
  { id: 'a', title: 'A · Left headline', align: 'left', vertical: 'top', zoom: 1 },
  { id: 'b', title: 'B · Right headline', align: 'right', vertical: 'bottom', zoom: 1.18 },
  { id: 'c', title: 'C · Tight crop', align: 'center', vertical: 'bottom', zoom: 1.45 },
] as const;

type Layout = (typeof layouts)[number];

function wrapHeadline(context: CanvasRenderingContext2D, headline: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of headline.split(/\s+/u)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
    // Keep long words or non-space-delimited titles within the canvas.
    if (context.measureText(line).width > maxWidth) {
      let segment = '';
      for (const character of line) {
        if (context.measureText(segment + character).width > maxWidth && segment) {
          lines.push(segment);
          segment = '';
        }
        segment += character;
      }
      line = segment;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function render(
  context: CanvasRenderingContext2D,
  image: ImageBitmap | undefined,
  options: VariantSettings,
  layout: Layout,
) {
  const { width, height } = context.canvas;
  const portrait = height > width;
  const sideBySide = !portrait && layout.align !== 'center';
  const top = portrait && layout.vertical === 'top';
  const pack = thumbnailPacks[options.pack];
  const inset = width * 0.07;
  const textWidth = sideBySide ? width * 0.41 : width - inset * 2;
  const align = layout.align;
  const textX = align === 'left' ? inset : align === 'right' ? width - inset : width / 2;
  const headline = options.headline.trim();
  const kicker = options.kicker.trim();

  context.fillStyle = pack.background;
  context.fillRect(0, 0, width, height);

  if (image) {
    context.imageSmoothingQuality = 'high';
    const geometry = resizeGeometry(image.width, image.height, width, height, 'cover', options.cropX, options.cropY, layout.zoom);
    context.drawImage(image, geometry.left, geometry.top, geometry.drawWidth, geometry.drawHeight);
  }

  const shade = sideBySide
    ? context.createLinearGradient(align === 'left' ? 0 : width, 0, align === 'left' ? width : 0, 0)
    : context.createLinearGradient(0, top ? 0 : height, 0, top ? height : 0);
  shade.addColorStop(0, pack.background);
  shade.addColorStop(sideBySide ? 0.47 : 0.35, `${pack.background}dd`);
  shade.addColorStop(sideBySide ? 0.83 : 0.66, `${pack.background}1a`);
  context.fillStyle = shade;
  context.fillRect(0, 0, width, height);

  let fontSize = Math.round(width * (sideBySide ? 0.083 : 0.11));
  context.font = `bold ${fontSize}px Arial, sans-serif`;
  let lines = wrapHeadline(context, headline, textWidth);
  while (lines.length > 3 && fontSize > width * 0.035) {
    fontSize -= 2;
    context.font = `bold ${fontSize}px Arial, sans-serif`;
    lines = wrapHeadline(context, headline, textWidth);
  }

  const lineHeight = fontSize * 1.08;
  const kickerSize = Math.round(width * 0.034);
  const gap = kicker ? kickerSize * 1.55 : 0;
  const lineBlock = lines.length * lineHeight + gap;
  const textY = sideBySide ? (height - lineBlock) / 2 : top ? height * 0.12 : height * (portrait ? 0.82 : 0.89) - lineBlock;
  const panelWidth = textWidth + inset * 0.7;
  const panelX = align === 'left' ? textX - inset * 0.35 : align === 'right' ? textX - panelWidth + inset * 0.35 : textX - panelWidth / 2;

  context.fillStyle = `${pack.background}e8`;
  context.fillRect(panelX, textY - inset * 0.3, panelWidth, lineBlock + inset * 0.52);
  context.textAlign = align;
  context.textBaseline = 'top';
  if (kicker) {
    context.font = `bold ${kickerSize}px Arial, sans-serif`;
    context.fillStyle = pack.accent;
    context.fillText(kicker, textX, textY, textWidth);
  }

  context.font = `bold ${fontSize}px Arial, sans-serif`;
  context.fillStyle = '#fff';
  lines.forEach((line, index) => {
    context.fillText(line, textX, textY + gap + index * lineHeight, textWidth);
  });
}

export async function makeThumbnailVariants(options: VariantSettings, file?: File) {
  const image = file ? await decodeImage(file) : undefined;
  const surface = document.createElement('canvas');
  const { width, height } = variantFormats[options.format];
  surface.width = width;
  surface.height = height;
  try {
    const context = surface.getContext('2d');
    if (!context) throw new Error('Your browser could not create a thumbnail canvas.');
    const results: { name: string; title: string; blob: Blob }[] = [];

    for (const layout of layouts) {
      render(context, image, options, layout);
      const blob = await new Promise<Blob | null>((resolve) => surface.toBlob(resolve, 'image/jpeg', 0.92));
      if (!blob || blob.type !== 'image/jpeg') throw new Error('Your browser could not export a JPEG.');
      results.push({ name: `creovly-${options.format}-variant-${layout.id}.jpg`, title: layout.title, blob });
    }
    return { width, height, results };
  } finally {
    image?.close();
    surface.width = 0;
    surface.height = 0;
  }
}
