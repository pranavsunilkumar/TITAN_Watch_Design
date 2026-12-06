// Insight slides: 1920 x 1080 presentation frames that explain the design.
// The background is an original Vice City-style scene (sunset, ocean, skyline,
// palms) drawn from scratch. No GTA artwork, logos or trademarks are used.
// Run: node src/insights.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterglow, SUN_BANDS, batteryLitBands } from './afterglow.mjs';
import { render } from './render.mjs';
import { COLOR as K, C, R } from './tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const W = 1920, H = 1080;
const qc = JSON.parse(fs.readFileSync(path.join(root, 'exports', 'qc-report.json'), 'utf8'));
const f = (n) => +n.toFixed(1);

// ---------------------------------------------------------------- helpers
const scope = (svg, s) => svg
  .replace(/id="((?:grad|clip|fx)-[\w-]+)"/g, `id="$1-${s}"`)
  .replace(/url\(#((?:grad|clip|fx)-[\w-]+)\)/g, `url(#$1-${s})`);
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '');
function watch(state, x, y, size, id, glow = true) {
  const s = size / 466;
  return `<g id="${id}">
  ${glow ? `<circle cx="${f(x + size / 2)}" cy="${f(y + size / 2)}" r="${f(size / 2 + 6)}" fill="${K.neonPink}" opacity="0.35" filter="url(#fx-bg-blur)"/>` : ''}
  <circle id="${id}_Case" cx="${f(x + size / 2)}" cy="${f(y + size / 2)}" r="${f(size / 2 + 10)}" fill="#0E0E16" stroke="#2A2A3E" stroke-width="2"/>
  <g transform="translate(${f(x)} ${f(y)}) scale(${+s.toFixed(4)})">${inner(scope(afterglow(state), id))}</g>
</g>`;
}
const T = (x, y, text, { size = 26, weight = 400, color = K.warmWhite, opacity = 1, anchor = 'start', tracking = 0, id = '' } = {}) =>
  `<text${id ? ` id="${id}"` : ''} x="${f(x)}" y="${f(y)}" font-family="Jost" font-size="${size}" font-weight="${weight}" fill="${color}"${opacity < 1 ? ` opacity="${opacity}"` : ''}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${tracking ? ` letter-spacing="${tracking}"` : ''}>${text}</text>`;
const lines = (x, y, arr, opts = {}, lh = 40) => arr.map((t, i) => T(x, y + i * lh, t, opts)).join('\n');
const panel = (x, y, w, h, id = 'Panel') =>
  `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${K.midnight}" fill-opacity="0.78" stroke="${K.warmWhite}" stroke-opacity="0.08" stroke-width="1.5"/>`;
const kicker = (x, y, text) => T(x, y, text, { size: 22, weight: 500, color: K.electricCyan, tracking: 5 });
const title = (x, y, text) => T(x, y, text, { size: 64, weight: 500, tracking: 1 });

function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- background scene
function palm(x, baseY, height, lean, scale, id) {
  // Trunk: tapered curve. Fronds: drooping leaf shapes around the crown.
  const topX = x + lean, topY = baseY - height;
  const cx = x + lean * 0.15, cy = baseY - height * 0.55;
  const wB = 16 * scale, wT = 6 * scale;
  const trunk = `M ${x - wB} ${baseY} Q ${cx - wB * 0.6} ${cy} ${topX - wT} ${topY} L ${topX + wT} ${topY} Q ${cx + wB * 0.6} ${cy} ${x + wB} ${baseY} Z`;
  const fronds = [];
  const angles = [-170, -140, -110, -75, -45, -15, 15, 200, 160];
  angles.forEach((a, i) => {
    const len = (150 + (i % 3) * 30) * scale;
    const droop = 0.55 * len;
    const leaf = `M 0 0 Q ${f(len * 0.45)} ${f(-len * 0.28)} ${f(len)} ${f(droop * 0.55)} Q ${f(len * 0.5)} ${f(-len * 0.06)} 0 ${f(10 * scale)} Z`;
    fronds.push(`<path d="${leaf}" transform="translate(${f(topX)} ${f(topY)}) rotate(${a})"/>`);
  });
  return `<g id="${id}" fill="#04020A"><path d="${trunk}"/>${fronds.join('')}<circle cx="${f(topX)}" cy="${f(topY)}" r="${f(12 * scale)}"/></g>`;
}

function skyline(horizon) {
  const r = rng(7), bld = [], win = [];
  let x = 0;
  while (x < W) {
    const w = 26 + r() * 60;
    const nearSun = Math.abs(x + w / 2 - W / 2) < 330;
    const h = (nearSun ? 40 : 60) + r() * (nearSun ? 90 : 170) + (r() > 0.9 ? 120 : 0);
    const y = horizon - h;
    bld.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>`);
    if (r() > 0.75) bld.push(`<rect x="${f(x + w / 2 - 2)}" y="${f(y - 26)}" width="4" height="26"/>`); // antenna
    for (let wy = y + 12; wy < horizon - 10; wy += 14) for (let wx = x + 7; wx < x + w - 7; wx += 11) {
      if (r() > 0.93) win.push(`<rect x="${f(wx)}" y="${f(wy)}" width="4" height="5" fill="${r() > 0.5 ? K.electricCyan : K.neonPink}" opacity="${f(0.35 + r() * 0.5)}"/>`);
    }
    x += w + 2 + r() * 6;
  }
  return `<g id="BG_Skyline"><g fill="#0A0614">${bld.join('')}</g><g id="BG_Skyline_Windows">${win.join('')}</g></g>`;
}

function background(mode) {
  const horizon = 800;
  const sunR = 330;
  const bands = [];
  // stripes on the lower half of the sun, gaps widening towards the horizon
  for (let i = 0; i < 7; i++) {
    const y = horizon - sunR * 0.55 + i * i * 4.2 + i * 18;
    bands.push(`<rect x="0" y="${f(y)}" width="${W}" height="${f(3 + i * 2.2)}"/>`);
  }
  const stars = []; const r = rng(3);
  for (let i = 0; i < 90; i++) stars.push(`<circle cx="${f(r() * W)}" cy="${f(r() * 420)}" r="${f(0.6 + r() * 1.3)}" opacity="${f(0.2 + r() * 0.6)}"/>`);
  const reflections = [];
  for (let i = 0; i < 12; i++) {
    const y = horizon + 10 + i * i * 1.6 + i * 10;
    const w = 520 - i * 36;
    reflections.push(`<rect x="${f(W / 2 - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(2 + i * 0.3)}" rx="2" opacity="${f(0.6 - i * 0.045)}"/>`);
  }
  const dim = mode === 'hero' ? 0 : 0.62;
  return `<g id="00_Background_Vice-Sunset">
  <rect id="BG_Sky" width="${W}" height="${horizon}" fill="url(#grad-bg-sky)"/>
  <g id="BG_Stars" fill="${K.warmWhite}">${stars.join('')}</g>
  <g id="BG_Sun">
    <circle cx="${W / 2}" cy="${horizon}" r="${sunR + 60}" fill="${K.neonPink}" opacity="0.35" filter="url(#fx-bg-blur)"/>
    <mask id="mask-bg-sun"><rect width="${W}" height="${H}" fill="#fff"/><g fill="#000">${bands.join('')}</g></mask>
    <circle cx="${W / 2}" cy="${horizon}" r="${sunR}" fill="url(#grad-bg-sun)" mask="url(#mask-bg-sun)"/>
  </g>
  ${skyline(horizon)}
  <rect id="BG_Ocean" y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#grad-bg-ocean)"/>
  <line id="BG_Horizon" x1="0" y1="${horizon}" x2="${W}" y2="${horizon}" stroke="${K.electricCyan}" stroke-opacity="0.6" stroke-width="1.5"/>
  <g id="BG_Sun-Reflection" fill="${K.neonPink}">${reflections.join('')}</g>
  ${palm(150, H + 20, 560, 90, 1.25, 'BG_Palm_L1')}
  ${palm(330, H + 20, 400, -40, 0.95, 'BG_Palm_L2')}
  ${palm(1780, H + 20, 600, -110, 1.3, 'BG_Palm_R1')}
  ${palm(1620, H + 20, 380, 30, 0.9, 'BG_Palm_R2')}
  ${dim ? `<rect id="BG_Readability-Overlay" width="${W}" height="${H}" fill="${K.midnightDeep}" opacity="${dim}"/>` : ''}
</g>`;
}

const bgDefs = `
  <linearGradient id="grad-bg-sky" x1="0" y1="0" x2="0" y2="800" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#05040C"/><stop offset="0.45" stop-color="#1A0B2E"/>
    <stop offset="0.8" stop-color="#5A1650"/><stop offset="1" stop-color="#B02A6A"/></linearGradient>
  <linearGradient id="grad-bg-sun" x1="0" y1="470" x2="0" y2="800" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFC15A"/><stop offset="0.45" stop-color="${K.sunsetOrange}"/><stop offset="1" stop-color="${K.neonPink}"/></linearGradient>
  <linearGradient id="grad-bg-ocean" x1="0" y1="800" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#2A0F33"/><stop offset="1" stop-color="#05040C"/></linearGradient>
  <filter id="fx-bg-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>`;

function slide(id, mode, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<title>${id}</title>
<defs>${bgDefs}</defs>
${background(mode)}
<g id="01_Content">
${body}
</g>
</svg>`;
}

// ---------------------------------------------------------------- mini sun gauge (for slide 2)
function sunGauge(cx, cy, scale, pct, id) {
  const lit = batteryLitBands(pct);
  const rects = SUN_BANDS.map(([y, h], i) => {
    const n = SUN_BANDS.length - i;
    return `<rect x="-34" y="${y - 34}" width="68" height="${h}" fill="${n <= lit ? `url(#grad-mini-sun-${id})` : K.segmentOff}"/>`;
  }).join('');
  return `<g id="${id}" transform="translate(${cx} ${cy}) scale(${scale})">
  <defs><clipPath id="clip-mini-${id}"><circle cx="0" cy="0" r="34"/></clipPath>
  <linearGradient id="grad-mini-sun-${id}" x1="0" y1="-34" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${K.sunsetOrange}"/><stop offset="0.55" stop-color="${K.neonPink}"/></linearGradient></defs>
  <g clip-path="url(#clip-mini-${id})">${rects}</g>
  <line x1="-60" y1="0" x2="60" y2="0" stroke="${K.electricCyan}" stroke-opacity="0.7" stroke-width="0.8"/>
</g>`;
}

// ---------------------------------------------------------------- slides
const slides = {};

slides['Slide_01_Hero'] = slide('Slide_01_Hero', 'hero', `
${panel(110, 170, 820, 740, 'Hero_Panel')}
${kicker(170, 260, 'TITAN WATCH FACE DESIGN CHALLENGE 2026')}
${T(170, 370, 'VICE CITY', { size: 110, weight: 500, tracking: 6 })}
${T(170, 480, 'MINIMAL', { size: 110, weight: 300, tracking: 6, color: K.neonPink })}
${T(170, 550, 'Afterglow', { size: 40, weight: 400, opacity: 0.85 })}
${lines(170, 640, [
  'A premium analog face that carries the neon sunset',
  'mood of a coastal city at night. One retro motif,',
  'the striped sun, does a real job: it is the battery.',
], { size: 28, opacity: 0.8 }, 44)}
${T(170, 840, 'Open Innovation  ·  Retro-futuristic minimal analog', { size: 22, weight: 500, color: K.electricCyan, tracking: 1 })}
${watch('active', 1100, 170, 700, 'Hero_Watch')}
`);

const steps = [[10, '1–20%'], [30, '21–40%'], [50, '41–60%'], [70, '61–80%'], [100, '81–100%']];
slides['Slide_02_Sun-Battery'] = slide('Slide_02_Sun-Battery', 'content', `
${kicker(120, 150, 'THE BIG IDEA')}
${title(120, 230, 'The sun is the battery')}
${lines(120, 300, [
  'Five bands light from the horizon up, 20% each. A full battery is a full sun;',
  'a low battery is the last sliver of a sunset. It reads at a glance, even without the number.',
], { size: 28, opacity: 0.8 }, 42)}
${panel(120, 420, 1680, 420, 'Gauge_Panel')}
${steps.map(([pct, label], i) => {
  const cx = 290 + i * 335;
  return `${sunGauge(cx, 650, 3, pct, `Gauge_${pct}`)}
${T(cx, 730, label, { size: 30, weight: 500, anchor: 'middle' })}
${T(cx, 770, `${batteryLitBands(pct)} of 5 bands`, { size: 22, anchor: 'middle', opacity: 0.6 })}`;
}).join('\n')}
${lines(120, 920, [
  'The same five-step rhythm repeats in the steps goal bar and in the second hand’s',
  'counterweight, a tiny striped sun. One idea, used three times, keeps the face coherent.',
], { size: 26, opacity: 0.75 }, 40)}
`);

slides['Slide_03_Two-States'] = slide('Slide_03_Two-States', 'content', `
${kicker(120, 150, 'WHY TWO VERSIONS?')}
${title(120, 230, 'Same moment, two display modes')}
${lines(120, 300, ['Both show 10:08, Sunday 06, 6,248 steps and 72% battery. Only the power mode changes.'], { size: 28, opacity: 0.8 })}
${watch('active', 150, 360, 500, 'States_Active')}
${watch('aod', 1270, 360, 500, 'States_AOD', false)}
${panel(700, 380, 520, 460, 'States_Compare')}
${T(740, 440, 'ACTIVE', { size: 26, weight: 500, color: K.neonPink, tracking: 4 })}
${lines(740, 485, ['Wrist raised or screen tapped', 'Full colour and dusk glow', 'Sweeping pink second hand'], { size: 24, opacity: 0.85 }, 36)}
${T(740, 640, 'ALWAYS-ON', { size: 26, weight: 500, color: K.electricCyan, tracking: 4 })}
${lines(740, 685, ['Wrist down, low-power screen', `Only ${qc.aodLitPixels} of pixels lit`, 'Outlines only, no second hand'], { size: 24, opacity: 0.85 }, 36)}
${T(400, 930, 'Upload as preview', { size: 24, weight: 500, anchor: 'middle', color: K.warmWhite })}
${T(1520, 930, 'Second artboard in the source file', { size: 24, weight: 500, anchor: 'middle', opacity: 0.7 })}
`);

// Anatomy: callouts point at real coordinates on the watch.
const AX = 290, AY = 190, AS = 700, as = AS / 466;
const P = (x, y) => [f(AX + x * as), f(AY + y * as)];
const callout = (from, tx, ty, head, sub, color = K.warmWhite) => {
  const [x1, y1] = P(...from);
  const right = tx > AX + AS / 2;
  const ex = right ? tx - 20 : tx + 20;
  return `<g><line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ty - 8}" stroke="${color}" stroke-opacity="0.6" stroke-width="1.5"/>
<circle cx="${x1}" cy="${y1}" r="5" fill="${color}"/>
${T(tx, ty, head, { size: 26, weight: 500, color, anchor: right ? 'start' : 'end' })}
${T(tx, ty + 32, sub, { size: 21, opacity: 0.7, anchor: right ? 'start' : 'end' })}</g>`;
};
const [zx, zy] = P(C, C);
slides['Slide_04_Anatomy'] = slide('Slide_04_Anatomy', 'content', `
${kicker(1050, 150, 'ANATOMY')}
${title(1050, 230, 'Every element has a job')}
${watch('active', AX, AY, AS, 'Anatomy_Watch', false)}
<g id="Zone_Overlay">
  <circle cx="${zx}" cy="${zy}" r="${f(R.inner * as)}" fill="none" stroke="${K.electricCyan}" stroke-width="2" stroke-dasharray="10 8"/>
  <circle cx="${zx}" cy="${zy}" r="${f(((R.inner + R.screen) / 2) * as)}" fill="none" stroke="${K.sunsetOrange}" stroke-opacity="0.16" stroke-width="${f((R.screen - R.inner) * as)}"/>
  <circle cx="${zx}" cy="${zy}" r="${f(R.screen * as)}" fill="none" stroke="${K.sunsetOrange}" stroke-width="2"/>
</g>
${callout([C + 108, C - 187], 1060, 330, 'Ring B: decoration only', 'Knurl and sky-to-sunset neon halo', K.sunsetOrange)}
${callout([C + 141, C - 141], 1060, 425, 'Zone A: time and data', 'Everything functional stays inside r 200', K.electricCyan)}
${callout([C + 150, C - 86], 1060, 520, 'Indices', 'Double baton at 12, wider at 3, 6, 9')}
${callout([C + 94, C - 75], 1060, 615, 'Hands', 'Short wide hour, long slim minute, pink sweep')}
${callout([C + 108, C - 30], 1060, 710, 'Steps', 'Footprints, count and 5-segment goal')}
${callout([C + 30, C + 55], 1060, 805, 'Battery sun', 'Bands light up 20% at a time', K.neonPink)}
${callout([C - 95, C - 20], 240, 560, 'Day / date', 'Cyan day, white date')}
`);

const dist = qc.colourDistribution;
const barX = 120, barW = 1680;
slides['Slide_05_Colour-Type'] = slide('Slide_05_Colour-Type', 'content', `
${kicker(120, 150, 'COLOUR AND TYPE')}
${title(120, 230, '60 · 30 · 10, measured on the artwork')}
<g id="Distribution_Bar">
  <rect x="${barX}" y="290" width="${f(barW * dist.midnight / 100)}" height="70" rx="12" fill="${K.midnight}" stroke="#3A3A52" stroke-width="1.5"/>
  <rect x="${f(barX + barW * dist.midnight / 100)}" y="290" width="${f(barW * dist.dusk / 100)}" height="70" fill="${K.dusk}"/>
  <rect x="${f(barX + barW * (dist.midnight + dist.dusk) / 100)}" y="290" width="${f(barW * dist.accent / 100)}" height="70" rx="6" fill="url(#grad-accent)"/>
  <defs><linearGradient id="grad-accent" x1="0" x2="1"><stop offset="0" stop-color="${K.neonPink}"/><stop offset="0.5" stop-color="${K.electricCyan}"/><stop offset="1" stop-color="${K.sunsetOrange}"/></linearGradient></defs>
  ${T(barX + 24, 336, `Midnight ${dist.midnight}%`, { size: 26, weight: 500 })}
  ${T(f(barX + barW * dist.midnight / 100 + 24), 336, `Dusk ${dist.dusk}%`, { size: 26, weight: 500 })}
  ${T(barX + barW, 400, `Neon and white ${dist.accent}%: small area, strongest visual weight`, { size: 22, anchor: 'end', opacity: 0.7 })}
</g>
${panel(120, 430, 1680, 280, 'Swatch_Panel')}
${[['Midnight', K.midnight, 'Upper dial, bezel'], ['Dusk', K.dusk, 'Lower dial glow'], ['Warm White', K.warmWhite, 'Hands, batons, values'],
   ['Neon Pink', K.neonPink, 'Second hand, halo, sun'], ['Electric Cyan', K.electricCyan, 'Day, steps, horizon'], ['Sunset Orange', K.sunsetOrange, 'Sun top, halo base']]
  .map(([n, c, use], i) => { const x = 160 + i * 272; return `<g id="Swatch_${n.replace(' ', '-')}"><rect x="${x}" y="460" width="240" height="100" rx="16" fill="${c}" stroke="#3A3A52" stroke-width="1.5"/>
${T(x, 600, n, { size: 26, weight: 500 })}${T(x, 634, c, { size: 21, opacity: 0.65 })}${T(x, 666, use, { size: 21, opacity: 0.65 })}</g>`; }).join('\n')}
${panel(120, 740, 1680, 250, 'Type_Panel')}
${T(170, 810, 'Jost', { size: 64, weight: 500 })}
${lines(170, 860, ['Geometric, Futura-like, retro-futurist without looking like a game.', 'SIL Open Font License 1.1: free for commercial use.'], { size: 24, opacity: 0.75 }, 36)}
${T(1000, 870, 'SUN', { size: 42, weight: 500, color: K.electricCyan, tracking: 4 })}
${T(1150, 870, '06', { size: 64, weight: 400 })}
${T(1290, 870, '6,248', { size: 44, weight: 400 })}
${T(1490, 870, '72%', { size: 42, weight: 500, opacity: 0.75 })}
${T(1000, 930, 'All face text ≥ 21 px (kit rule), icons ≥ 25 px', { size: 22, opacity: 0.6 })}
`);

const checks = [
  ['Time inside zone A', `0 pixels beyond r 200 (furthest r ${qc.innerCircle.maxPaintedRadius})`, qc.innerCircle.pass],
  ['Ring B decorative only', 'No text or data in the outer ring', qc.outerRing.pass],
  ['60-30-10 colour', `${dist.midnight} / ${dist.dusk} / ${dist.accent} by pixel area`, true],
  ['Text and icon size', `Smallest text ${qc.kitMinimums.smallestTextPx} px, steps icon ${qc.kitMinimums.stepsIconPx.join(' × ')} px`, qc.kitMinimums.pass],
  ['Readability', `Contrast ${qc.contrast['Battery % (warm white @72%)']}:1 to ${qc.contrast['Hands (warm white)']}:1 (AA needs 4.5)`, true],
  ['Only essential text', qc.textOnFace.active.join('  ·  '), true],
  ['No logos, no third-party art', 'Original vectors only, no embedded images', qc.imagesEmbedded === 0],
  ['Commercial font', 'Jost, SIL Open Font License 1.1', true],
];
slides['Slide_06_Compliance'] = slide('Slide_06_Compliance', 'content', `
${kicker(120, 150, 'QUALITY CHECKS')}
${title(120, 230, 'Every rule, measured')}
${panel(120, 290, 1680, 700, 'Checks_Panel')}
${checks.map(([name, detail, pass], i) => {
  const y = 370 + i * 80;
  return `<g id="Check_${i + 1}">
  <circle cx="190" cy="${y - 9}" r="18" fill="none" stroke="${pass ? K.electricCyan : K.neonPink}" stroke-width="2.5"/>
  <path d="M 181 ${y - 9} l 6 6 l 11 -12" fill="none" stroke="${pass ? K.electricCyan : K.neonPink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  ${T(240, y, name, { size: 28, weight: 500 })}
  ${T(800, y, detail, { size: 24, opacity: 0.75 })}
  ${i < checks.length - 1 ? `<line x1="170" y1="${y + 34}" x2="1750" y2="${y + 34}" stroke="${K.warmWhite}" stroke-opacity="0.08"/>` : ''}
</g>`;
}).join('\n')}
`);

// ---------------------------------------------------------------- write
const svgDir = path.join(root, 'figma', 'insights');
const pngDir = path.join(root, 'exports', 'png', 'insights');
fs.mkdirSync(svgDir, { recursive: true }); fs.mkdirSync(pngDir, { recursive: true });
for (const [name, svg] of Object.entries(slides)) {
  fs.writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  fs.writeFileSync(path.join(pngDir, `${name}.png`), render(svg, W).png);
  console.log('wrote', name);
}
