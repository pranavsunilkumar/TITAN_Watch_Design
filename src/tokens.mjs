// VICE CITY MINIMAL: design tokens
// Every colour, size and radius the watchface uses is defined here, so the
// whole design can be retuned from one file.

export const CANVAS = 466;           // 1.43" round AMOLED, 466 x 466 px
export const C = CANVAS / 2;         // centre point

// Zones. Functional content must stay inside R.inner; R.inner..R.screen is decorative only.
export const R = {
  screen: 233,      // display edge
  bezelEdge: 230,   // outer hairline ring
  knurlOut: 224,    // decorative knurl track (outer)
  knurlIn: 212,     // decorative knurl track (inner)
  halo: 206,        // neon halo line
  inner: 200,       // inner-circle boundary (compliance limit)
  minuteOut: 196,   // minute track
  minuteIn: 190,
  indexOut: 186,    // hour indices
  indexIn: 160,
  detailRing: 152,  // concentric hairline
};

export const COLOR = {
  // 60: dominant
  midnight: '#07070E',
  midnightDeep: '#030306',
  // 30: secondary (dusk dial surface)
  dusk: '#2A0F33',
  duskMid: '#180A22',
  // 10: accents and readable ink
  warmWhite: '#F3EDE4',
  neonPink: '#FF2E88',
  electricCyan: '#2EE6FF',
  sunsetOrange: '#FF8A3D',
  // utility tones (derived, low-visibility)
  knurlCool: '#20223A',
  knurlWarm: '#3A1E33',
  trackDim: '#2A2A3E',
  segmentOff: '#3A1F3E',
  segmentOffCool: '#14232E',
};

export const FONT = {
  family: 'Jost',            // SIL Open Font License 1.1, free for commercial use
  // Official kit: text no smaller than 21 px, icons no smaller than 25 px.
  minTextPx: 21,
  minIconPx: 25,
  dayDate: { day: 21, date: 32, dayWeight: 500, dateWeight: 400, dayTracking: 2 },
  steps: { size: 22, weight: 400 },
  battery: { size: 21, weight: 500, tracking: 0.5 },
};

// Demo data used for static previews. The prototype swaps in live values.
export const DEMO = {
  hours: 10, minutes: 8, seconds: 36,
  day: 'SUN', date: '06',
  steps: 6248, stepGoal: 10000,
  battery: 72,
};
