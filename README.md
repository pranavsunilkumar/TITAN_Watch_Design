# VICE CITY MINIMAL / Afterglow

Analog smartwatch face for the Titan Watch Face Design Challenge 2026.

![Active](exports/png/final/VCM_Afterglow_Active@4x.png)

## Submission copy

| Field | Text |
|---|---|
| Design title | Vice City Minimal: Afterglow |
| Theme / category | Open Innovation / Retro-futuristic minimal analog |
| Concept (96 words, for the 50–100 word field) | Theme: Retro-futuristic neon, inspired by the sunsets and nightlife of a coastal Vice City. A midnight analog dial warms into a magenta dusk towards six o'clock. The striped retro sun on the horizon doubles as the battery gauge: each band is 20% of charge, so a full battery is a full sun and a low battery is a sunset. Warm-white hands and batons keep the time readable at a glance, while neon pink, cyan and orange stay as thin accents. Day, date and steps sit inside the inner circle, and the outer ring is purely decorative. |

**Submitting through Adobe Creative Cloud:** follow [`adobe/ADOBE_SUBMISSION_GUIDE.md`](adobe/ADOBE_SUBMISSION_GUIDE.md) and start from [`adobe/VCM_Afterglow_Adobe-Starter.zip`](adobe/VCM_Afterglow_Adobe-Starter.zip).

## Files

| Path | What it is |
|---|---|
| `exports/png/final/VCM_Afterglow_Active@4x.png` | Main high-res preview, 1864 × 1864 |
| `exports/png/final/VCM_Afterglow_AOD@4x.png` | Always-on state, 1864 × 1864 |
| `exports/png/final/VCM_Afterglow_Presentation@2x.png` | Board: both states and the palette |
| `exports/svg/final/*.svg` | Editable vector artwork, one file per state |
| `figma/VCM_Afterglow_Figma-Board.svg` | Both state frames and palette in one file, for Figma import |
| `exports/svg/exploration/`, `exports/png/exploration/` | Variants B and C and the comparison sheet |
| `figma/insights/Slide_01…06_*.svg` | Six 1920 × 1080 explainer slides for Figma: hero, sun battery, two states, anatomy, colour and type, quality checks. Original Vice City-style sunset background, no GTA artwork |
| `exports/png/insights/*.png` | The same slides as PNG |
| `prototype/index.html` | Live clock: real time, day/date, smooth sweep, AOD toggle, battery slider (or the device battery where the browser exposes it) |
| `exports/qc-report.json` | Automated compliance measurements |
| `src/tokens.mjs` | Every colour, radius and type size |
| `src/afterglow.mjs` | Final design, one function per layer group |
| `fonts/` | Jost (SIL OFL 1.1) and its licence |

Rebuild everything with `npm install && npm run build`.

## Phase 1: Research and positioning

- **What judges will see a lot of.** Most neon or synthwave faces use a perspective grid, palm silhouettes and a big gradient sun, or glowing outline "tube" hands. These read as game UI or poster art, which the brief rules out, and they are crowded, which hurts the usability score.
- **What premium analog faces share.** Restrained dials, solid applied batons, sword or baton hands with clear length difference, at most one accent colour, and complications set at 3, 6 and 9 o'clock so the hands rarely cover them all at once.
- **The opening.** Take the Vice City mood from colour temperature and light, not from icons. Keep one retro motif, the striped sun, and give it a job. A decorative element that is also a gauge is uncommon on analog faces and directly serves the originality and usability criteria.

## Phase 2: Three variations

![Comparison](exports/png/exploration/VCM_Exploration_Compare@2x.png)

**A. Afterglow.** Midnight dial with a dusk gradient towards 6. Warm-white batons and hands. The striped sun on a cyan horizon line is the battery gauge. A pink-to-cyan-to-orange halo sits in the outer ring.

**B. Neon Tube.** Pure black dial with glowing outline hands and indices and a double pink/cyan halo.

**C. Grid Horizon.** Synthwave perspective grid and a large sun behind the hands, with Arabic 12/3/6/9.

Scores are my assessment, 1–5:

| | A Afterglow | B Neon Tube | C Grid Horizon |
|---|---|---|---|
| Originality | **5**: sun-as-battery is a new idea | 3: common neon-sign look | 2: standard synthwave poster |
| Readability | **5**: solid white hands, 17:1 contrast | 3: outline hands thin out at a glance; pink hour on black is weaker | 2: grid lines cut through the hands and the steps and battery values |
| Aesthetic quality | **5**: calm, warm, one motif | 4: striking but loud | 3: busy lower half |
| Usability | **5**: 3/6/9 complications, sun readable without the number | 3: complications stacked on the 12–6 axis, often covered by hands | 2: values sit on top of the grid |
| Compliance | **5** | 5 | 4: grid density makes the 60-30-10 balance hard to hold |
| **Total** | **25** | 18 | 13 |

**Recommendation: A, Afterglow.** It is the only variant where the Vice City reference does practical work (the battery gauge) while the dial stays readable.

## Phase 3: Design specification

Canvas is 466 × 466 px, the common 1.43" round AMOLED resolution. All values below are in canvas px. Centre is (233, 233).

### Zones

| Zone | Radius | Contents |
|---|---|---|
| Outer ring, decorative only | 200–233 | Edge hairline (r 230), 180-line knurl (r 212–224, cool-to-warm gradient), neon halo (r 206, cyan top, pink sides, orange bottom) with a soft glow copy |
| Inner circle, functional | 0–200 | Everything else |

### Inner dial

- Surface: vertical gradient. Midnight `#07070E` down to 46%, then `#180A22` at 74% and Dusk `#2A0F33` at the bottom edge.
- Sunset glow: radial pink, 22% to 0% opacity, r 120, centred on the horizon.
- Detail ring: r 152, 0.6 px warm white at 9%.
- Minute track: 48 ticks, r 190–196, 1 px warm white at 30%.
- Hour batons: r 160–186. 4.6 px wide, 6 px at 3/6/9, a double baton at 12. Warm white, 1.2 px corner radius.

### Hands

| Hand | Length / tail | Width (base → tip) | Finish |
|---|---|---|---|
| Hour | 110 / 18 | 12 → 9 | Warm white, midnight slot 3 px, drop shadow |
| Minute | 174 / 22 | 7 → 4.6 | Warm white, midnight slot 1.6 px, drop shadow |
| Second | 186 / 40 | 1.6 | Neon pink with soft glow. The counterweight is a 12 px striped mini-sun (orange to pink) that echoes the battery gauge |
| Hub | r 7.5 white, r 4.2 pink, r 1.6 pin | | |

The hour hand is 63% of the minute hand's length and nearly twice its width, so the two can't be confused at a glance.

### Complications (all inside r 200)

| Position | Content | Style |
|---|---|---|
| 9 o'clock | Day `SUN` over date `06` | Day Jost Medium 21, tracking 2, cyan. Date Jost Regular 32, warm white |
| 3 o'clock | Footprint icon (27 × 26.5 px), steps `6,248`, 5-segment goal bar (20% of goal per segment) | Icon and lit segments cyan. Value Jost Regular 22, warm white |
| 6 o'clock | Sun battery gauge plus `72%` | 5 bands light from the horizon up, 20% each. Lit bands use an orange-to-pink gradient, unlit `#3A1F3E`. Value Jost Medium 21 at 72% opacity |

The 5-step segmenting repeats across the sun, the steps bar and the counterweight. It is the face's one visual rhythm.

### Colour

| Role | Colour | Hex | Use |
|---|---|---|---|
| 60: dominant | Midnight | `#07070E` / `#030306` | Upper dial, bezel |
| 30: secondary | Dusk | `#2A0F33` / `#180A22` | Lower dial gradient, warm knurl |
| 10: accent | Warm White | `#F3EDE4` | Hands, batons, values |
| 10: accent | Neon Pink (main) | `#FF2E88` | Second hand, halo, sun |
| 10: accent | Electric Cyan (secondary) | `#2EE6FF` | Day, steps, horizon, halo top |
| 10: accent | Sunset Orange (limited) | `#FF8A3D` | Top of the sun, counterweight, bottom of the halo |

### Typography

**Jost** (Indestructible Type), weights 400 and 500, licensed under the SIL Open Font License 1.1, which allows commercial use ([Google Fonts](https://fonts.google.com/specimen/Jost)). Its geometric, Futura-like forms match the retro-futurist mood without looking like a game font. Jost is built into Figma, so text imports as live, editable text.

### States

1. **Active.** Full colour with a live sweep second hand.
2. **Always-on.** Black dial, outlined hands and batons, no second hand or glows, dimmed complications. Only lit sun bands show, in pink at 45% opacity. 2.1% of pixels are lit.

## Phase 4: Quality checks

These come from `exports/qc-report.json`, measured on the rendered artwork.

| Check | Result |
|---|---|
| Time readability | Hands and batons in warm white at 16.9–17.3:1 contrast. The hour/minute hands differ in length and width |
| Inner-circle rule | Functional layers rendered alone at 8 hand positions: furthest painted pixel at r 196.2, **0 pixels beyond r 200**. Pass |
| Outer ring decorative only | No text and no data in group `01_Outer-Ring_Decorative`. Its content starts at r 200.7. Pass |
| 60-30-10 | Pixel share: **Midnight 59.7%, Dusk 35.1%, accents 5.2%**. The accent group is under 10% by area on purpose; on a dark AMOLED dial, bright neon carries more visual weight than its area |
| Official kit minimums | Smallest text 21 px (rule: at least 21 px). Steps icon 27 × 26.5 px (rule: at least 25 px). The sun gauge is 68 px wide. Pass |
| Text contrast (WCAG AA ≥ 4.5) | Day 13.3, date 16.9, steps 17.2, battery 7.7. Pass |
| Text on face | Only `SUN`, `06`, `6,248`, `72%`. No labels, slogans or words |
| Logos or third-party assets | None. No embedded images. All shapes are original vectors and nothing is taken from GTA artwork |
| Font licence | Jost, SIL OFL 1.1 (commercial use allowed). Licence included in `fonts/OFL.txt` |

## Phase 5: Importing to Figma

No Figma file exists yet; one must be created from these assets.

1. In Figma, create a design file named `Vice City Minimal – Afterglow`.
2. Drag `exports/svg/final/VCM_Afterglow_Active.svg` and `VCM_Afterglow_AOD.svg` onto the canvas. Each one imports as a 466 × 466 frame. Rename the frames `01 Active` and `02 Always-On`. Alternatively, import `figma/VCM_Afterglow_Figma-Board.svg` for both frames and the palette at once.
3. The layers import already named:
   ```
   01_Outer-Ring_Decorative   Bezel_Base, Bezel_Edge-Line, Bezel_Knurl-180, Halo_Glow, Halo_Line
   02_Inner-Dial              Dial_Surface, Dial_Sunset-Glow, Dial_Detail-Ring, Horizon_Line, Horizon_Reflection
   03_Indices                 Minute-Track_48, Hour-Indices_12 (Index_12_L/R, Index_01 … Index_11)
   04_Complications           Comp_Day-Date (Day, Date), Comp_Steps (Steps_Icon, Steps_Value, Steps_Goal-Bar),
                              Comp_Battery-Sun (Sun_Gauge > Sun-Band_1…5, Battery_Value)
   05_Hands                   Hand_Hour, Hand_Minute, Hand_Second (Second_Glow, Second_Needle, Second_Counterweight-Sun), Hub
   ```
4. Check the glows. If `Halo_Glow` or `Second_Glow` comes in without blur, add a Layer blur of 4 to it. If the hand shadows are missing, add a drop shadow (Y 2, blur 5, black at 70%) to `Hand_Hour` and `Hand_Minute`.
5. Create colour styles from the palette table and text styles (Jost 21/500, 22/400, 32/400). Then export the frames as PNG at 4×.
6. Share the file with "Anyone with the link can view" or "can edit" as the rules require, and submit that link.

## Assumptions to confirm

- **Canvas and inner-circle size.** The official Titan/Fastrack design kit lists 466 × 466 as an accepted round resolution. Its zone diagram (time and data in zone A, decorations only in ring B) gives no exact radius, so the inner circle is set at 200 px of the 233 px screen radius. To change it, edit `CANVAS` and `R` in `src/tokens.mjs` and run `npm run build`.
- **Demo values.** The static previews show 10:08:36, Sunday 06, 6,248 steps and 72% battery. The 72% shows four lit bands, which demonstrates how the gauge works.
