export type ColorSample = readonly [number, number, number];

function luminance(sample: ColorSample): number {
  const [red, green, blue] = sample.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function pixelContrast(first: ColorSample, second: ColorSample): number {
  const light = luminance(first);
  const dark = luminance(second);
  return (Math.max(light, dark) + 0.05) / (Math.min(light, dark) + 0.05);
}
