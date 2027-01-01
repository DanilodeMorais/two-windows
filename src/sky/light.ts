/** The colours of the hour. Painters' colours, chosen by hand for each height of the Sun and mixed in OKLab so that no step of the way turns grey. */
import { type Place, between, bearing, moonFrom, moonPhase, seenFrom, sunFrom } from './astro.ts';
import { STARS } from './stars.ts';

export type Colour = readonly [number, number, number];
const hex = (text: string): Colour => [1, 3, 5].map((i) => parseInt(text.slice(i, i + 2), 16) / 255) as unknown as Colour;
const linear = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), gamma = (v: number): number => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const lab = (colour: Colour): Colour => {
  const [r, g, b] = colour.map(linear) as unknown as Colour;
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0514 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
};
const rgb = ([L, a, b]: Colour): Colour => {
  const l = (L + 0.3963 * a + 0.2158 * b) ** 3, m = (L - 0.1056 * a - 0.0639 * b) ** 3, s = (L - 0.0895 * a - 1.2915 * b) ** 3;
  return [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2685 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s].map((v) => gamma(Math.max(0, Math.min(1, v)))) as unknown as Colour;
};
export const mix = (a: Colour, b: Colour, t: number): Colour => { const p = lab(a), q = lab(b); return rgb([0, 1, 2].map((i) => p[i]! + (q[i]! - p[i]!) * t) as unknown as Colour); };

/** Height of the Sun, then: top of the sky, middle, horizon, horizon under the Sun, lit cloud, shaded cloud, light on the land, shade on the land. */
const HOURS: readonly (readonly [number, ...string[]])[] = [
  [-18, '#0c1840', '#15306a', '#2b5a86', '#2d5c88', '#3a5a8e', '#1b3468', '#31487a', '#111f42'],
  [-12, '#122152', '#22448a', '#4470a0', '#6f6f9e', '#45598c', '#22366a', '#31436c', '#131f40'],
  [-6, '#22387a', '#4a68a8', '#a98bb0', '#ee9a72', '#c98ba6', '#4f5f98', '#5d6391', '#27325e'],
  [-2, '#35569c', '#8a93c4', '#f2ab93', '#ff8c4a', '#ff9f83', '#7a74a8', '#9a7f92', '#3c4272'],
  [1, '#4a78b6', '#a9b2cf', '#fbc890', '#ffad3f', '#ffbd85', '#9a89ac', '#dba06f', '#57537c'],
  [7, '#4b8ccb', '#93c0dd', '#f6e0b4', '#ffdc85', '#fff0d2', '#adb0c6', '#eecb8c', '#626a86'],
  [20, '#3b86cf', '#79b8e2', '#cfe6ea', '#f3eed4', '#ffffff', '#b5c6db', '#f2dfae', '#5f7787'],
  [55, '#2b78c8', '#62abe0', '#bcdfee', '#d8ecef', '#ffffff', '#b9cde2', '#f7edc8', '#5d7d88'],
];
const TABLE = HOURS.map(([height, ...colours]) => ({ height, colours: colours.map((colour) => lab(hex(colour))) }));
export type Hour = readonly [top: Colour, middle: Colour, low: Colour, glow: Colour, cloud: Colour, under: Colour, light: Colour, shade: Colour];
export function hourOf(alt: number): Hour {
  let i = TABLE.findIndex(({ height }) => height >= alt);
  if (i === -1) i = TABLE.length - 1;
  const b = TABLE[i]!, a = TABLE[Math.max(0, i - 1)]!, raw = b === a ? 0 : Math.max(0, Math.min(1, (alt - a.height) / (b.height - a.height))), t = raw * raw * (3 - 2 * raw);
  return a.colours.map((from, n) => rgb([0, 1, 2].map((k) => from[k]! + (b.colours[n]![k]! - from[k]!) * t) as unknown as Colour)) as unknown as Hour;
}

/** Degrees of sky the window shows, across and up. */
export const SPAN = { across: 74, up: 58 } as const;

export interface Light {
  /** The sky of the other city. Places are parts of the opening: x from -0.5 to 0.5, y from the horizon (0) to the top (1). */
  readonly sky: Hour; readonly sunAlt: number; readonly sun: readonly [number, number]; readonly moon: readonly [x: number, y: number, lit: number, side: number];
  readonly stars: readonly (readonly [x: number, y: number, size: number])[];
  /** Height of the Sun over the room. */
  readonly roomAlt: number;
}
/** What is outside (the sky of `there`, looking towards `here`) and the hour inside (the one of `here`). */
export function lightAt(here: Place, there: Place, time: number): Light {
  const facing = bearing(there, here), place = (spot: { alt: number; az: number }): [number, number] => [between(facing, spot.az) / SPAN.across, spot.alt / SPAN.up];
  const sun = sunFrom(there, time), moon = moonFrom(there, time), { lit, growing } = moonPhase(time), dark = Math.max(0, Math.min(1, (-4 - sun.alt) / 8));
  const stars: (readonly [number, number, number])[] = [];
  if (dark > 0) for (const star of STARS) {
    const [x, y] = place(seenFrom(star, there, time));
    if (Math.abs(x) < 0.55 && y > 0.02 && y < 1.05) stars.push([x, y, dark * (1.25 - star.mag * 0.24)]);
  }
  // The lit side faces the Sun. Near enough: growing moons are lit on the right in the north and on the left in the south.
  return { sky: hourOf(sun.alt), sunAlt: sun.alt, sun: place(sun), moon: [...place(moon), lit, (growing ? 1 : -1) * (there.lat >= 0 ? 1 : -1)], stars, roomAlt: sunFrom(here, time).alt };
}
