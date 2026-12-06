// Exploration variants B and C (Phase 2). Rendered for comparison only.
import { CANVAS, C, R, COLOR as K, DEMO } from './tokens.mjs';
import { polar, handAngles } from './afterglow.mjs';

const f = (n) => +n.toFixed(2);
const radial = (a, b, deg, attrs) => {
  const [x1, y1] = polar(a, deg), [x2, y2] = polar(b, deg);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
};
const commonDefs = `
  <filter id="fx-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6"/></filter>
  <linearGradient id="grad-halo" x1="0" y1="${C - R.halo}" x2="0" y2="${C + R.halo}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.electricCyan}"/><stop offset="0.5" stop-color="${K.neonPink}"/><stop offset="1" stop-color="${K.sunsetOrange}"/></linearGradient>
  <linearGradient id="grad-knurl" x1="0" y1="0" x2="0" y2="${CANVAS}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.knurlCool}"/><stop offset="1" stop-color="${K.knurlWarm}"/></linearGradient>`;

// ---------------------------------------------------------------- B: Neon Tube
export function neonTube(d = DEMO) {
  const a = handAngles(d);
  const tube = (id, color, body) => `<g id="${id}">
    <g opacity="0.8" filter="url(#fx-glow)" stroke="${color}">${body}</g>
    <g stroke="${color}">${body}</g></g>`;
  const idx = [];
  for (let h = 0; h < 12; h++) idx.push(radial(166, h % 3 === 0 ? 188 : 182, h * 30, ''));
  const handPath = (len, w) => `<path d="M ${C - w} ${C + 14} L ${C - w} ${C - len + w} A ${w} ${w} 0 0 1 ${C + w} ${C - len + w} L ${C + w} ${C + 14} Z" fill="none" stroke-width="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" id="VCM_Variant-B_Neon-Tube" width="${CANVAS}" height="${CANVAS}" viewBox="0 0 ${CANVAS} ${CANVAS}">
<defs>${commonDefs}</defs>
<circle cx="${C}" cy="${C}" r="${R.screen}" fill="${K.midnightDeep}"/>
${tube('Halo_Pink', K.neonPink, `<circle cx="${C}" cy="${C}" r="210" fill="none" stroke-width="2"/>`)}
${tube('Halo_Cyan', K.electricCyan, `<circle cx="${C}" cy="${C}" r="220" fill="none" stroke-width="1.4"/>`)}
<circle cx="${C}" cy="${C}" r="${R.inner}" fill="${K.midnight}"/>
${tube('Indices', K.electricCyan, `<g stroke-width="2.6" stroke-linecap="round">${idx.join('')}</g>`)}
<g font-family="Jost" text-anchor="middle">
  <text x="${C}" y="${C - 70}" font-size="15" font-weight="500" letter-spacing="3" fill="${K.neonPink}">${d.day} ${d.date}</text>
  <text x="${C}" y="${C + 82}" font-size="17" font-weight="400" fill="${K.electricCyan}">${d.steps.toLocaleString('en-US')}</text>
  <text x="${C}" y="${C + 102}" font-size="11" font-weight="500" letter-spacing="1" fill="${K.warmWhite}" opacity="0.6">${d.battery}%</text>
</g>
<g transform="rotate(${f(a.hour)} ${C} ${C})">${tube('Hour', K.neonPink, handPath(108, 6))}</g>
<g transform="rotate(${f(a.minute)} ${C} ${C})">${tube('Minute', K.electricCyan, handPath(168, 4.5))}</g>
<g transform="rotate(${f(a.second)} ${C} ${C})"><rect x="${C - 0.75}" y="${C - 184}" width="1.5" height="214" fill="${K.warmWhite}"/></g>
<circle cx="${C}" cy="${C}" r="5" fill="${K.warmWhite}"/>
</svg>`;
}

// ---------------------------------------------------------------- C: Grid Horizon
export function gridHorizon(d = DEMO) {
  const a = handAngles(d);
  const hy = C + 10; // horizon
  const grid = [];
  for (let i = -8; i <= 8; i++) grid.push(`<line x1="${C + i * 6}" y1="${hy}" x2="${C + i * 48}" y2="${C + 200}"/>`);
  for (let k = 1; k <= 7; k++) { const y = hy + Math.pow(k / 7, 2) * 190; grid.push(`<line x1="${C - 200}" y1="${f(y)}" x2="${C + 200}" y2="${f(y)}"/>`); }
  const bands = [[0, 30], [33, 18], [54, 12], [69, 7]].map(([y, h]) => `<rect x="${C - 70}" y="${hy - 70 + y}" width="140" height="${h}"/>`).join('');
  const num = (t, deg, r = 172) => { const [x, y] = polar(r, deg); return `<text x="${x}" y="${f(y + 9)}" text-anchor="middle">${t}</text>`; };
  const hand = (len, w, color) => `<rect x="${C - w / 2}" y="${C - len}" width="${w}" height="${len + 16}" rx="${w / 2}" fill="${color}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" id="VCM_Variant-C_Grid-Horizon" width="${CANVAS}" height="${CANVAS}" viewBox="0 0 ${CANVAS} ${CANVAS}">
<defs>${commonDefs}
  <clipPath id="clip-dial"><circle cx="${C}" cy="${C}" r="${R.inner}"/></clipPath>
  <clipPath id="clip-sunC"><circle cx="${C}" cy="${hy}" r="70"/></clipPath>
  <linearGradient id="grad-sunC" x1="0" y1="${hy - 70}" x2="0" y2="${hy}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${K.sunsetOrange}"/><stop offset="1" stop-color="${K.neonPink}"/></linearGradient>
  <linearGradient id="grad-sky" x1="0" y1="${C - R.inner}" x2="0" y2="${hy}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${K.midnight}"/><stop offset="1" stop-color="${K.dusk}"/></linearGradient>
</defs>
<circle cx="${C}" cy="${C}" r="${R.screen}" fill="${K.midnightDeep}"/>
<circle cx="${C}" cy="${C}" r="${R.halo}" fill="none" stroke="url(#grad-halo)" stroke-width="1.3"/>
<g clip-path="url(#clip-dial)">
  <rect x="0" y="0" width="${CANVAS}" height="${hy}" fill="url(#grad-sky)"/>
  <rect x="0" y="${hy}" width="${CANVAS}" height="${CANVAS}" fill="${K.midnight}"/>
  <g clip-path="url(#clip-sunC)" fill="url(#grad-sunC)">${bands}</g>
  <g stroke="${K.electricCyan}" stroke-width="0.8" opacity="0.55">${grid.join('')}</g>
</g>
<g font-family="Jost" font-weight="300" font-size="26" fill="${K.warmWhite}">${num('12', 0)}${num('3', 90)}${num('6', 180)}${num('9', 270)}</g>
<g font-family="Jost" text-anchor="middle" fill="${K.warmWhite}">
  <text x="${C}" y="${C - 96}" font-size="12" font-weight="500" letter-spacing="2.4">${d.day} ${d.date}</text>
  <text x="${C - 70}" y="${C + 120}" font-size="13" font-weight="500">${d.steps.toLocaleString('en-US')}</text>
  <text x="${C + 70}" y="${C + 120}" font-size="13" font-weight="500">${d.battery}%</text>
</g>
<g transform="rotate(${f(a.hour)} ${C} ${C})">${hand(104, 8, K.warmWhite)}</g>
<g transform="rotate(${f(a.minute)} ${C} ${C})">${hand(166, 5, K.warmWhite)}</g>
<g transform="rotate(${f(a.second)} ${C} ${C})">${hand(182, 1.5, K.neonPink)}</g>
<circle cx="${C}" cy="${C}" r="5" fill="${K.neonPink}"/>
</svg>`;
}
