// Build: writes editable SVGs, high-resolution PNGs, the Figma board and the QC report.
// Run: node src/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterglow } from './afterglow.mjs';
import { neonTube, gridHorizon } from './variants.mjs';
import { render } from './render.mjs';
import { CANVAS, C, R, COLOR as K } from './tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'exports', ...p);
const write = (p, data) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); };
const SCALE = 4; // 466 -> 1864 px PNGs

// ---------------------------------------------------------------- 1. faces
const faces = {
  'VCM_Afterglow_Active': afterglow('active'),
  'VCM_Afterglow_AOD': afterglow('aod'),
  'VCM_Variant-B_Neon-Tube': neonTube(),
  'VCM_Variant-C_Grid-Horizon': gridHorizon(),
};
for (const [name, svg] of Object.entries(faces)) {
  const dir = name.includes('Variant') ? 'exploration' : 'final';
  write(out('svg', dir, `${name}.svg`), svg);
  write(out('png', dir, `${name}@${SCALE}x.png`), render(svg, CANVAS * SCALE).png);
}

// ---------------------------------------------------------------- 2. boards
// Scope gradient/clip/filter ids per frame so several faces can live in one SVG.
const scope = (svg, s) => svg
  .replace(/id="((?:grad|clip|fx)-[\w-]+)"/g, `id="$1-${s}"`)
  .replace(/url\(#((?:grad|clip|fx)-[\w-]+)\)/g, `url(#$1-${s})`);
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '');

function board(id, items, { w, h, bg, extra = '' }) {
  const body = items.map(({ svg, x, y, name, s }) =>
    `<g id="${name}" transform="translate(${x} ${y})">${inner(scope(svg, s))}</g>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect id="Board_Background" width="${w}" height="${h}" fill="${bg}"/>
${body}
${extra}
</svg>`;
}

// Exploration comparison sheet
const label = (x, y, t, sub) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Jost" font-size="22" font-weight="500" letter-spacing="3" fill="${K.warmWhite}">${t}</text>
<text x="${x}" y="${y + 28}" text-anchor="middle" font-family="Jost" font-size="15" font-weight="400" fill="${K.warmWhite}" opacity="0.55">${sub}</text>`;
const gap = 80, cw = CANVAS + gap;
const compare = board('VCM_Exploration_Compare', [
  { svg: faces['VCM_Afterglow_Active'], x: gap, y: gap, name: 'A_Afterglow', s: 'a' },
  { svg: faces['VCM_Variant-B_Neon-Tube'], x: gap + cw, y: gap, name: 'B_Neon-Tube', s: 'b' },
  { svg: faces['VCM_Variant-C_Grid-Horizon'], x: gap + 2 * cw, y: gap, name: 'C_Grid-Horizon', s: 'c' },
], {
  w: gap + 3 * cw, h: CANVAS + 2 * gap + 70, bg: '#0B0B12',
  extra: [
    label(gap + C, CANVAS + gap + 50, 'A  AFTERGLOW', 'Recommended'),
    label(gap + cw + C, CANVAS + gap + 50, 'B  NEON TUBE', 'Explored'),
    label(gap + 2 * cw + C, CANVAS + gap + 50, 'C  GRID HORIZON', 'Explored'),
  ].join('\n'),
});
write(out('svg', 'exploration', 'VCM_Exploration_Compare.svg'), compare);
write(out('png', 'exploration', 'VCM_Exploration_Compare@2x.png'), render(compare, (gap + 3 * cw) * 2).png);

// Final presentation / Figma board: Active + AOD frames + palette
const swatches = [
  ['Midnight', K.midnight, '60'], ['Dusk', K.dusk, '30'], ['Warm White', K.warmWhite, '10'],
  ['Neon Pink', K.neonPink, '10'], ['Electric Cyan', K.electricCyan, '10'], ['Sunset Orange', K.sunsetOrange, '10'],
];
const bw = gap + 2 * cw, sy = CANVAS + gap + 110;
const sw = (bw - 2 * gap - 5 * 24) / 6;
const palette = `<g id="Palette">
${swatches.map(([n, c, g], i) => {
  const x = gap + i * (sw + 24);
  return `<g id="Swatch_${n.replace(' ', '-')}"><rect x="${f2(x)}" y="${sy}" width="${f2(sw)}" height="64" rx="10" fill="${c}" stroke="#2A2A3E" stroke-width="1"/>
<text x="${f2(x)}" y="${sy + 92}" font-family="Jost" font-size="15" font-weight="500" fill="${K.warmWhite}">${n}</text>
<text x="${f2(x)}" y="${sy + 114}" font-family="Jost" font-size="13" font-weight="400" fill="${K.warmWhite}" opacity="0.55">${c}  /  ${g}% group</text></g>`;
}).join('\n')}
</g>`;
function f2(n) { return +n.toFixed(1); }
const boardSvg = board('VCM_Afterglow_Figma-Board', [
  { svg: faces['VCM_Afterglow_Active'], x: gap, y: gap, name: 'Frame_01_Active', s: 'act' },
  { svg: faces['VCM_Afterglow_AOD'], x: gap + cw, y: gap, name: 'Frame_02_Always-On', s: 'aod' },
], {
  w: bw, h: sy + 160, bg: '#0B0B12',
  extra: [label(gap + C, CANVAS + gap + 50, 'ACTIVE', 'Full colour, live seconds'),
          label(gap + cw + C, CANVAS + gap + 50, 'ALWAYS-ON', 'Low-power, no second hand'), palette].join('\n'),
});
write(path.join(root, 'figma', 'VCM_Afterglow_Figma-Board.svg'), boardSvg);
write(out('png', 'final', 'VCM_Afterglow_Presentation@2x.png'), render(boardSvg, bw * 2).png);

// ---------------------------------------------------------------- 2b. live HTML prototype
const proto = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vice City Minimal / Afterglow prototype</title>
<style>
  @font-face { font-family: Jost; font-weight: 300; src: url(../fonts/Jost-300.ttf); }
  @font-face { font-family: Jost; font-weight: 400; src: url(../fonts/Jost-400.ttf); }
  @font-face { font-family: Jost; font-weight: 500; src: url(../fonts/Jost-500.ttf); }
  html, body { margin: 0; height: 100%; background: #0B0B12; display: grid; place-items: center; font-family: Jost, sans-serif; color: #F3EDE4; }
  .watch { width: min(80vmin, 466px); aspect-ratio: 1; border-radius: 50%; box-shadow: 0 0 0 10px #15151F, 0 30px 80px #000; overflow: hidden; }
  .watch svg { width: 100%; height: 100%; display: block; }
  .face[hidden] { display: none; }
  .controls { margin-top: 28px; display: flex; gap: 12px; }
  button { font: 500 13px Jost, sans-serif; letter-spacing: 1.5px; background: none; color: inherit; border: 1px solid #2A2A3E; border-radius: 999px; padding: 8px 18px; cursor: pointer; }
  input { accent-color: #FF2E88; }
  .wrap { display: grid; justify-items: center; }
</style></head>
<body><div class="wrap">
  <div class="watch">
    <div class="face" id="active">${scope(faces['VCM_Afterglow_Active'], 'act')}</div>
    <div class="face" id="aod" hidden>${scope(faces['VCM_Afterglow_AOD'], 'aod')}</div>
  </div>
  <div class="controls">
    <button id="toggle">ALWAYS-ON</button>
    <label>Battery <input id="battery" type="range" min="1" max="100" value="72"></label>
  </div>
</div>
<script>
const C = ${C}, DAYS = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
const faces = [...document.querySelectorAll('.face')];
const q = (face, sel) => face.querySelector(sel);
function setBattery(pct) {
  const lit = Math.max(1, Math.min(5, Math.ceil(pct / 20)));
  faces.forEach((face) => {
    const aod = face.id === 'aod';
    for (let n = 1; n <= 5; n++) {
      const band = q(face, '[id^="Sun-Band_' + n + '"]');
      const on = n <= lit;
      if (aod) { band.setAttribute('fill', on ? '${K.neonPink}' : 'none'); band.setAttribute('opacity', on ? 0.45 : 0); }
      else band.setAttribute('fill', on ? 'url(#grad-sun-act)' : '${K.segmentOff}');
    }
    q(face, '#Battery_Value').textContent = pct + '%';
  });
}
function tick() {
  const now = new Date();
  const s = now.getSeconds() + now.getMilliseconds() / 1000, m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60;
  faces.forEach((face) => {
    q(face, '#Hand_Hour').setAttribute('transform', 'rotate(' + h * 30 + ' ' + C + ' ' + C + ')');
    q(face, '#Hand_Minute').setAttribute('transform', 'rotate(' + m * 6 + ' ' + C + ' ' + C + ')');
    const sec = q(face, '#Hand_Second');
    if (sec) sec.setAttribute('transform', 'rotate(' + s * 6 + ' ' + C + ' ' + C + ')');
    q(face, '#Day').textContent = DAYS[now.getDay()];
    q(face, '#Date').textContent = String(now.getDate()).padStart(2, '0');
  });
  requestAnimationFrame(tick);
}
document.getElementById('toggle').onclick = (e) => {
  faces.forEach((f) => (f.hidden = !f.hidden));
  e.target.textContent = faces[0].hidden ? 'ACTIVE' : 'ALWAYS-ON';
};
const slider = document.getElementById('battery');
slider.oninput = () => setBattery(+slider.value);
if (navigator.getBattery) navigator.getBattery().then((b) => { const u = () => { slider.value = Math.round(b.level * 100); setBattery(+slider.value); }; u(); b.onlevelchange = u; });
tick();
</script></body></html>`;
write(path.join(root, 'prototype', 'index.html'), proto);

// ---------------------------------------------------------------- 3. quality checks
const S = 2; // QC render scale
const px = (svg, bg) => render(svg, CANVAS * S, bg);
const forEachPx = (img, fn) => {
  for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
    const i = (y * img.width + x) * 4;
    const d = Math.hypot((x + 0.5) / S - C, (y + 0.5) / S - C);
    fn(img.pixels[i], img.pixels[i + 1], img.pixels[i + 2], img.pixels[i + 3], d);
  }
};
const qc = {};

// 3a. Functional layers must not paint outside the inner circle (tested at 8 hand positions).
let worstR = 0, outside = 0;
for (let k = 0; k < 8; k++) {
  const t = { hours: k * 1.5, minutes: k * 7.5, seconds: k * 7.5 };
  const svg = afterglow('active', { ...(await import('./tokens.mjs')).DEMO, ...t }, ['indices', 'comps', 'hands']);
  forEachPx(px(svg), (r, g, b, a, d) => { if (a > 6) { worstR = Math.max(worstR, d); if (d > R.inner) outside++; } });
}
qc.innerCircle = { limitRadius: R.inner, maxPaintedRadius: +worstR.toFixed(1), pixelsOutside: outside, pass: outside === 0 };

// 3b. Outer ring layer contains no text and paints nothing inside the inner circle (base fill excluded).
const outerOnly = afterglow('active', undefined, ['outer']).replace(/<circle id="Bezel_Base"[^>]*\/>/, '');
let ringInside = 0, ringMin = 999;
forEachPx(px(outerOnly), (r, g, b, a, d) => { if (a > 6) { ringMin = Math.min(ringMin, d); if (d < R.inner - 6) ringInside++; } });
const ringGroup = faces['VCM_Afterglow_Active'].match(/<g id="01_Outer-Ring_Decorative">[\s\S]*?\n<\/g>/)[0];
qc.outerRing = { textElements: (ringGroup.match(/<text/g) || []).length, minPaintedRadius: +ringMin.toFixed(1),
  note: 'Halo glow may soften up to 6px inward; this is light spill, not content.', pass: ringInside === 0 && !/<text/.test(ringGroup) };

// 3c. 60-30-10 colour distribution on the active face (nearest palette anchor per screen pixel).
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const anchors = [
  ['midnight', K.midnightDeep], ['midnight', K.midnight], ['midnight', '#000000'], ['midnight', K.knurlCool],
  ['dusk', K.duskMid], ['dusk', K.dusk], ['dusk', K.knurlWarm], ['dusk', K.segmentOff],
  ['accent', K.warmWhite], ['accent', K.neonPink], ['accent', K.electricCyan], ['accent', K.sunsetOrange], ['accent', '#8A3A6A'],
].map(([g, h]) => [g, hex(h)]);
const counts = { midnight: 0, dusk: 0, accent: 0 }; let total = 0;
forEachPx(px(faces['VCM_Afterglow_Active']), (r, g, b, a, d) => {
  if (d > R.screen) return; total++;
  let best = 1e9, grp = '';
  for (const [gname, [ar, ag, ab]] of anchors) { const e = (r - ar) ** 2 + (g - ag) ** 2 + (b - ab) ** 2; if (e < best) { best = e; grp = gname; } }
  counts[grp]++;
});
qc.colourDistribution = Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, +(100 * v / total).toFixed(1)]));

// 3d. WCAG contrast of each text colour against the dial colour sampled behind it.
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const L = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [h, l] = [L(a), L(b)].sort((x, y) => y - x); return +((h + 0.05) / (l + 0.05)).toFixed(1); };
const dialOnly = px(afterglow('active', undefined, ['outer', 'dial']));
const sample = (x, y) => { const i = (Math.round(y * S) * dialOnly.width + Math.round(x * S)) * 4; return [0, 1, 2].map((k) => dialOnly.pixels[i + k]); };
const mix = (fg, bg, a) => fg.map((c, i) => Math.round(c * a + bg[i] * (1 - a)));
const ww = hex(K.warmWhite);
qc.contrast = {
  'Day (cyan)': ratio(hex(K.electricCyan), sample(C - 95, C - 13)),
  'Date (warm white)': ratio(ww, sample(C - 95, C + 10)),
  'Steps (warm white)': ratio(ww, sample(C + 95, C)),
  'Battery % (warm white @72%)': ratio(mix(ww, sample(C, C + 100), 0.72), sample(C, C + 100)),
  'Hands (warm white)': ratio(ww, sample(C, C - 120)),
  minimumRequired: '4.5 (WCAG AA body text)',
};

// 3e. AOD lit-pixel ratio (AMOLED power proxy): share of screen pixels brighter than 5% luminance.
let lit = 0, aodTotal = 0;
forEachPx(px(faces['VCM_Afterglow_AOD']), (r, g, b, a, d) => { if (d > R.screen) return; aodTotal++; if (L([r, g, b]) > 0.05) lit++; });
qc.aodLitPixels = +(100 * lit / aodTotal).toFixed(1) + '%';

// 3f. Text inventory: only essential data may appear on the face.
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
qc.textOnFace = { active: texts(faces['VCM_Afterglow_Active']), aod: texts(faces['VCM_Afterglow_AOD']) };
// 3g. Official kit minimums: text >= 21 px, icons >= 25 px.
const sizes = [...faces['VCM_Afterglow_Active'].matchAll(/<text[^>]*font-size="([\d.]+)"/g)].map((m) => +m[1]);
const iconGroup = faces['VCM_Afterglow_Active'].match(/<g id="Steps_Icon"[\s\S]*?\n    <\/g>/)[0];
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS}" height="${CANVAS}" viewBox="0 0 ${CANVAS} ${CANVAS}">${iconGroup}</svg>`;
let ix0 = 1e9, ix1 = 0, iy0 = 1e9, iy1 = 0;
{ const img = px(iconSvg); for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (img.pixels[(y * img.width + x) * 4 + 3] > 20) { ix0 = Math.min(ix0, x); ix1 = Math.max(ix1, x); iy0 = Math.min(iy0, y); iy1 = Math.max(iy1, y); } }
qc.kitMinimums = { smallestTextPx: Math.min(...sizes), textRule: '>= 21', stepsIconPx: [+((ix1 - ix0 + 1) / S).toFixed(1), +((iy1 - iy0 + 1) / S).toFixed(1)], iconRule: '>= 25',
  pass: Math.min(...sizes) >= 21 && (ix1 - ix0 + 1) / S >= 25 && (iy1 - iy0 + 1) / S >= 25 };
qc.logos = 'none (no <image> elements, no brand marks)';
qc.imagesEmbedded = (faces['VCM_Afterglow_Active'].match(/<image/g) || []).length;

write(path.join(root, 'exports', 'qc-report.json'), JSON.stringify(qc, null, 2));
console.log(JSON.stringify(qc, null, 2));
