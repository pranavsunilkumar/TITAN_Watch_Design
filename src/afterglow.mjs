// VICE CITY MINIMAL / Afterglow (selected design)
// Each exported function returns one named SVG layer group. Group ids become
// layer names when the SVG is imported into Figma.

import { CANVAS, C, R, COLOR as K, FONT, DEMO } from './tokens.mjs';

const f = (n) => +n.toFixed(2);
// 0 deg = 12 o'clock, clockwise
export const polar = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [f(C + r * Math.sin(a)), f(C - r * Math.cos(a))];
};
const radial = (rIn, rOut, deg, attrs) => {
  const [x1, y1] = polar(rIn, deg);
  const [x2, y2] = polar(rOut, deg);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
};

// ---------------------------------------------------------------- defs
export function defs(state) {
  const aod = state === 'aod';
  return `<defs>
  <linearGradient id="grad-halo" x1="0" y1="${C - R.halo}" x2="0" y2="${C + R.halo}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.electricCyan}"/>
    <stop offset="0.5" stop-color="${K.neonPink}"/>
    <stop offset="0.86" stop-color="${K.neonPink}"/>
    <stop offset="1" stop-color="${K.sunsetOrange}"/>
  </linearGradient>
  <linearGradient id="grad-knurl" x1="0" y1="${C - R.knurlOut}" x2="0" y2="${C + R.knurlOut}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.knurlCool}"/>
    <stop offset="0.55" stop-color="${K.knurlCool}"/>
    <stop offset="1" stop-color="${K.knurlWarm}"/>
  </linearGradient>
  <linearGradient id="grad-dial" x1="0" y1="${C - R.inner}" x2="0" y2="${C + R.inner}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${aod ? '#000000' : K.midnight}"/>
    <stop offset="0.46" stop-color="${aod ? '#000000' : K.midnight}"/>
    <stop offset="0.74" stop-color="${aod ? '#000000' : K.duskMid}"/>
    <stop offset="1" stop-color="${aod ? '#000000' : K.dusk}"/>
  </linearGradient>
  <radialGradient id="grad-sunglow" cx="${C}" cy="${C + 70}" r="120" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.neonPink}" stop-opacity="0.22"/>
    <stop offset="0.5" stop-color="${K.neonPink}" stop-opacity="0.06"/>
    <stop offset="1" stop-color="${K.neonPink}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="grad-sun" x1="0" y1="${C + 36}" x2="0" y2="${C + 70}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.sunsetOrange}"/>
    <stop offset="0.55" stop-color="${K.neonPink}"/>
    <stop offset="1" stop-color="${K.neonPink}"/>
  </linearGradient>
  <linearGradient id="grad-horizon" x1="${C - 80}" y1="0" x2="${C + 80}" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.electricCyan}" stop-opacity="0"/>
    <stop offset="0.5" stop-color="${K.electricCyan}" stop-opacity="0.9"/>
    <stop offset="1" stop-color="${K.electricCyan}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="grad-counterweight" x1="0" y1="-6" x2="0" y2="6" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${K.sunsetOrange}"/>
    <stop offset="1" stop-color="${K.neonPink}"/>
  </linearGradient>
  <clipPath id="clip-sun"><circle cx="${C}" cy="${C + 70}" r="34"/></clipPath>
  <clipPath id="clip-counterweight"><circle cx="0" cy="0" r="6"/></clipPath>
  <filter id="fx-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="fx-glow-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>
  <filter id="fx-hand-shadow" x="-50%" y="-20%" width="200%" height="140%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
    <feOffset in="blur" dx="0" dy="2" result="offset"/>
    <feFlood flood-color="#000000" flood-opacity="0.7"/>
    <feComposite in2="offset" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>`;
}

// ---------------------------------------------------------------- 01 outer ring (decorative only)
export function outerRing(state) {
  const aod = state === 'aod';
  const knurl = [];
  for (let i = 0; i < 180; i++) knurl.push(radial(R.knurlIn, R.knurlOut, i * 2, ''));
  return `<g id="01_Outer-Ring_Decorative">
  <circle id="Bezel_Base" cx="${C}" cy="${C}" r="${R.screen}" fill="${aod ? '#000000' : K.midnightDeep}"/>
  <circle id="Bezel_Edge-Line" cx="${C}" cy="${C}" r="${R.bezelEdge}" fill="none" stroke="${K.knurlCool}" stroke-width="1" opacity="${aod ? 0.5 : 1}"/>
  <g id="Bezel_Knurl-180" stroke="url(#grad-knurl)" stroke-width="0.9" stroke-linecap="round" opacity="${aod ? 0.35 : 1}">
    ${knurl.join('\n    ')}
  </g>
  ${aod ? '' : `<circle id="Halo_Glow" cx="${C}" cy="${C}" r="${R.halo}" fill="none" stroke="url(#grad-halo)" stroke-width="3" opacity="0.55" filter="url(#fx-glow)"/>`}
  <circle id="Halo_Line" cx="${C}" cy="${C}" r="${R.halo}" fill="none" stroke="url(#grad-halo)" stroke-width="${aod ? 0.8 : 1.3}" opacity="${aod ? 0.45 : 1}"/>
</g>`;
}

// ---------------------------------------------------------------- 02 inner dial surface
export function innerDial(state) {
  const aod = state === 'aod';
  return `<g id="02_Inner-Dial">
  <circle id="Dial_Surface" cx="${C}" cy="${C}" r="${R.inner}" fill="url(#grad-dial)"/>
  ${aod ? '' : `<circle id="Dial_Sunset-Glow" cx="${C}" cy="${C + 70}" r="120" fill="url(#grad-sunglow)"/>`}
  <circle id="Dial_Detail-Ring" cx="${C}" cy="${C}" r="${R.detailRing}" fill="none" stroke="${K.warmWhite}" stroke-width="0.6" opacity="${aod ? 0.06 : 0.09}"/>
  <line id="Horizon_Line" x1="${C - 80}" y1="${C + 70}" x2="${C + 80}" y2="${C + 70}" stroke="url(#grad-horizon)" stroke-width="1" opacity="${aod ? 0.4 : 1}"/>
  ${aod ? '' : `<g id="Horizon_Reflection" fill="${K.neonPink}">
    <rect x="${C - 20}" y="${C + 75}" width="40" height="1.6" rx="0.8" opacity="0.55"/>
    <rect x="${C - 11}" y="${C + 80}" width="22" height="1.4" rx="0.7" opacity="0.32"/>
  </g>`}
</g>`;
}

// ---------------------------------------------------------------- 03 indices
export function indices(state) {
  const aod = state === 'aod';
  const ticks = [];
  for (let m = 0; m < 60; m++) {
    if (m % 5 === 0) continue;
    ticks.push(radial(R.minuteIn, R.minuteOut, m * 6, ''));
  }
  const batons = [];
  for (let h = 0; h < 12; h++) {
    const deg = h * 30;
    const len = R.indexOut - R.indexIn;
    const shape = (dx, w, id) =>
      `<rect id="${id}" x="${f(C + dx - w / 2)}" y="${C - R.indexOut}" width="${w}" height="${len}" rx="1.2" transform="rotate(${deg} ${C} ${C})"/>`;
    if (h === 0) {
      batons.push(`<g id="Index_12">${shape(-4.2, 4.6, 'Index_12_L')}${shape(4.2, 4.6, 'Index_12_R')}</g>`);
    } else {
      batons.push(shape(0, h % 3 === 0 ? 6 : 4.6, `Index_${String(h).padStart(2, '0')}`));
    }
  }
  const fill = aod
    ? `fill="none" stroke="${K.warmWhite}" stroke-width="1" opacity="0.55"`
    : `fill="${K.warmWhite}"`;
  return `<g id="03_Indices">
  <g id="Minute-Track_48" stroke="${K.warmWhite}" stroke-width="1" opacity="${aod ? 0.15 : 0.3}">
    ${ticks.join('\n    ')}
  </g>
  <g id="Hour-Indices_12" ${fill}>
    ${batons.join('\n    ')}
  </g>
</g>`;
}

// ---------------------------------------------------------------- 04 complications
// Battery: the retro sun is the gauge. Five bands light from the horizon up,
// 20% per band, so a full battery is a full sun and a low battery is a sunset.
export const SUN_BANDS = [ // [top offset from sun top, height]; gaps widen towards the horizon
  [0, 9], [10.5, 6.5], [18.5, 5.5], [25.5, 4], [31.5, 2.5],
];
export function batteryLitBands(pct) {
  return Math.max(1, Math.min(5, Math.ceil(pct / 20)));
}

export function complications(state, data = DEMO) {
  const aod = state === 'aod';
  const lit = batteryLitBands(data.battery);
  const sunTop = C + 36;
  const bands = SUN_BANDS.map(([y, h], i) => {
    const fromBottom = SUN_BANDS.length - i;      // 5 = top band, 1 = band on the horizon
    const on = fromBottom <= lit;
    const id = `Sun-Band_${fromBottom}${on ? '_On' : '_Off'}`;
    if (aod) {
      return `<rect id="${id}" x="${C - 34}" y="${f(sunTop + y)}" width="68" height="${h}" fill="${on ? K.neonPink : 'none'}" opacity="${on ? 0.45 : 0}"/>`;
    }
    return `<rect id="${id}" x="${C - 34}" y="${f(sunTop + y)}" width="68" height="${h}" fill="${on ? 'url(#grad-sun)' : K.segmentOff}"/>`;
  });

  const stepsPct = Math.min(1, data.steps / data.stepGoal);
  const segLit = Math.floor(stepsPct * 5);
  const sx = C + 95, segW = 9, segGap = 2.5, barW = 5 * segW + 4 * segGap;
  const segs = Array.from({ length: 5 }, (_, i) =>
    `<rect id="Steps-Segment_${i + 1}${i < segLit ? '_On' : '_Off'}" x="${f(sx - barW / 2 + i * (segW + segGap))}" y="${C + 18}" width="${segW}" height="2.6" rx="1.2" fill="${i < segLit ? K.electricCyan : K.segmentOffCool}"${aod && i < segLit ? ' opacity="0.5"' : ''}/>`
  ).join('\n      ');

  const dimText = aod ? ' opacity="0.6"' : '';
  const stepsStr = data.steps.toLocaleString('en-US');
  const dx = C - 95;

  return `<g id="04_Complications" font-family="${FONT.family}">
  <g id="Comp_Day-Date"${dimText}>
    <text id="Day" x="${dx}" y="${C - 14}" text-anchor="middle" font-size="${FONT.dayDate.day}" font-weight="${FONT.dayDate.dayWeight}" letter-spacing="${FONT.dayDate.dayTracking}" fill="${K.electricCyan}">${data.day}</text>
    <text id="Date" x="${dx}" y="${C + 22}" text-anchor="middle" font-size="${FONT.dayDate.date}" font-weight="${FONT.dayDate.dateWeight}" fill="${K.warmWhite}">${data.date}</text>
  </g>
  <g id="Comp_Steps"${dimText}>
    <g id="Steps_Icon" fill="${K.electricCyan}">
      <g id="Footprint_L" transform="translate(${sx - 8.5} ${C - 29}) rotate(-10)">
        <ellipse cx="0" cy="-4" rx="4" ry="6.2"/><circle cx="0" cy="6.2" r="2.7"/>
      </g>
      <g id="Footprint_R" transform="translate(${sx + 8.5} ${C - 36}) rotate(10)">
        <ellipse cx="0" cy="-4" rx="4" ry="6.2"/><circle cx="0" cy="6.2" r="2.7"/>
      </g>
    </g>
    <text id="Steps_Value" x="${sx}" y="${C + 9}" text-anchor="middle" font-size="${FONT.steps.size}" font-weight="${FONT.steps.weight}" fill="${K.warmWhite}">${stepsStr}</text>
    <g id="Steps_Goal-Bar">
      ${segs}
    </g>
  </g>
  <g id="Comp_Battery-Sun">
    <g id="Sun_Gauge" clip-path="url(#clip-sun)">
      ${bands.join('\n      ')}
    </g>
    <text id="Battery_Value" x="${C}" y="${C + 114}" text-anchor="middle" font-size="${FONT.battery.size}" font-weight="${FONT.battery.weight}" letter-spacing="${FONT.battery.tracking}" fill="${K.warmWhite}" opacity="${aod ? 0.45 : 0.72}">${data.battery}%</text>
  </g>
</g>`;
}

// ---------------------------------------------------------------- 05 hands
// Hands are drawn pointing at 12 around the pivot (C,C), then rotated.
function taperedHand(len, tail, wBase, wTip) {
  const hb = wBase / 2, ht = wTip / 2;
  return `M ${f(C - hb)} ${C + tail} L ${f(C - ht)} ${f(C - len + ht)} A ${ht} ${ht} 0 0 1 ${f(C + ht)} ${f(C - len + ht)} L ${f(C + hb)} ${C + tail} A ${hb} ${hb} 0 0 1 ${f(C - hb)} ${C + tail} Z`;
}
export function handAngles({ hours, minutes, seconds }) {
  return {
    hour: ((hours % 12) + minutes / 60 + seconds / 3600) * 30,
    minute: (minutes + seconds / 60) * 6,
    second: seconds * 6,
  };
}

export function hands(state, data = DEMO) {
  const aod = state === 'aod';
  const a = handAngles(data);
  const solid = aod
    ? `fill="#000000" stroke="${K.warmWhite}" stroke-width="1.4"`
    : `fill="${K.warmWhite}"`;
  const slot = (y1, y2, w) =>
    `<rect x="${f(C - w / 2)}" y="${C - y2}" width="${w}" height="${y2 - y1}" rx="${w / 2}" fill="${aod ? K.neonPink : K.midnight}" opacity="${aod ? 0.7 : 0.9}"/>`;

  const second = aod ? '' : `
  <g id="Hand_Second" transform="rotate(${f(a.second)} ${C} ${C})">
    <g id="Second_Glow" opacity="0.6" filter="url(#fx-glow-soft)">
      <rect x="${C - 1.5}" y="${C - 186}" width="3" height="186" fill="${K.neonPink}"/>
    </g>
    <rect id="Second_Needle" x="${C - 0.8}" y="${C - 186}" width="1.6" height="222" rx="0.8" fill="${K.neonPink}"/>
    <g id="Second_Counterweight-Sun" transform="translate(${C} ${C + 40})">
      <g clip-path="url(#clip-counterweight)" fill="url(#grad-counterweight)">
        <rect x="-6" y="-6" width="12" height="5.2"/>
        <rect x="-6" y="0.2" width="12" height="2.6"/>
        <rect x="-6" y="4" width="12" height="2"/>
      </g>
    </g>
  </g>`;

  return `<g id="05_Hands">
  <g id="Hand_Hour" transform="rotate(${f(a.hour)} ${C} ${C})" filter="url(#fx-hand-shadow)">
    <path id="Hour_Body" d="${taperedHand(110, 18, 12, 9)}" ${solid}/>
    ${aod ? '' : `<g id="Hour_Slot">${slot(32, 99, 3)}</g>`}
  </g>
  <g id="Hand_Minute" transform="rotate(${f(a.minute)} ${C} ${C})" filter="url(#fx-hand-shadow)">
    <path id="Minute_Body" d="${taperedHand(174, 22, 7, 4.6)}" ${solid}/>
    ${aod ? '' : `<g id="Minute_Slot">${slot(40, 164, 1.6)}</g>`}
  </g>${second}
  <g id="Hub">
    <circle id="Hub_Outer" cx="${C}" cy="${C}" r="7.5" fill="${aod ? '#000000' : K.warmWhite}" ${aod ? `stroke="${K.warmWhite}" stroke-width="1.4"` : ''}/>
    ${aod ? '' : `<circle id="Hub_Second" cx="${C}" cy="${C}" r="4.2" fill="${K.neonPink}"/>`}
    <circle id="Hub_Pin" cx="${C}" cy="${C}" r="1.6" fill="${K.midnight}"/>
  </g>
</g>`;
}

// ---------------------------------------------------------------- assembly
export function afterglow(state = 'active', data = DEMO, layers = null) {
  const parts = {
    outer: outerRing(state),
    dial: innerDial(state),
    indices: indices(state),
    comps: complications(state, data),
    hands: hands(state, data),
  };
  const use = layers ?? Object.keys(parts);
  const title = state === 'aod' ? 'VCM_Afterglow_AOD' : 'VCM_Afterglow_Active';
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${title}" width="${CANVAS}" height="${CANVAS}" viewBox="0 0 ${CANVAS} ${CANVAS}">
<title>${title}</title>
${defs(state)}
${use.map((k) => parts[k]).join('\n')}
</svg>`;
}
