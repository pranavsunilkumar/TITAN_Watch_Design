// Shared SVG -> PNG rendering using resvg with the bundled Jost font files.
import { Resvg } from '@resvg/resvg-js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontFiles = ['Jost-300.ttf', 'Jost-400.ttf', 'Jost-500.ttf'].map((f) => path.join(root, 'fonts', f));

export function render(svg, width, background) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    background,
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Jost' },
    shapeRendering: 2, textRendering: 1, imageRendering: 0,
  });
  const img = r.render();
  return { png: img.asPng(), pixels: img.pixels, width: img.width, height: img.height };
}
