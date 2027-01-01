/**
 * A barn swallow made of brush strokes. It is a function of time and nothing else, which is why two phones that never talk agree about it.
 * Every clock in the world is inside the same 48 seconds: in one window it arrives, rests and leaves; then the other.
 */
import type { Colour } from '../sky/light.ts';
import type { Opening } from './painter.ts';

export const ROUND = 48, ARRIVES = 4.2, LEAVES = 17, GONE = 21.3, /** Seconds after it begins to arrive when it puts the paper down. */ DROPS = 6.2;
export type Act = 'arriving' | 'resting' | 'leaving' | 'away';
export interface Turn { readonly act: Act; /** 0 to 1 inside the act. */ readonly part: number; /** Seconds since it began to arrive. */ readonly since: number; /** Seconds until the next act of this window. */ readonly left: number }
/** When the paper of a link opened at `opened` touches the sill of this window: in this visit if it is still here, or in the next. */
export function delivery(opened: number, side: 0 | 1): number {
  const { act, since } = turnAt(opened, side);
  return act === 'arriving' || act === 'resting' ? opened + Math.max(0, DROPS - since) : opened + ROUND - since + DROPS;
}
/** What the swallow is doing in one of the two windows (side 0 or 1) at a moment in seconds. */
export function turnAt(seconds: number, side: 0 | 1): Turn {
  const u = (((seconds - side * (ROUND / 2)) % ROUND) + ROUND) % ROUND;
  const act = (name: Act, from: number, to: number): Turn => ({ act: name, part: (u - from) / (to - from), since: u, left: to - u });
  return u < ARRIVES ? act('arriving', 0, ARRIVES) : u < LEAVES ? act('resting', ARRIVES, LEAVES) : u < GONE ? act('leaving', LEAVES, GONE) : act('away', GONE, ROUND);
}

/** x, y, angle, half length, half width, red, green, blue. In heights of the picture, x = 0 in the middle. */
export type Dab = readonly [number, number, number, number, number, number, number, number];
const BLUE: Colour = [0.10, 0.18, 0.40], SHEEN: Colour = [0.22, 0.38, 0.66], INK: Colour = [0.07, 0.08, 0.14], RUST: Colour = [0.72, 0.27, 0.14], CREAM: Colour = [0.97, 0.90, 0.78], DUN: Colour = [0.55, 0.47, 0.44];
const rough = (n: number): number => { const s = Math.sin(n * 91.17) * 43758.5453; return s - Math.floor(s); };
const ease = (t: number): number => t * t * (3 - 2 * t), clamp = (v: number, a = 0, b = 1): number => Math.max(a, Math.min(b, v));
const blend = (a: Colour, b: Colour, t: number): Colour => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

class Brush {
  readonly dabs: Dab[] = [];
  #n = 0;
  readonly x: number; readonly y: number; readonly size: number; readonly lean: number; readonly tick: number; readonly light: Colour;
  constructor(x: number, y: number, size: number, lean: number, tick: number, light: Colour) { this.x = x; this.y = y; this.size = size; this.lean = lean; this.tick = tick; this.light = light; }
  /** One stroke in the bird's own measures, where the bird is about one long. */
  dab(x: number, y: number, angle: number, long: number, wide: number, colour: Colour): void {
    const n = ++this.#n, shake = (rough(n + this.tick * 3.7) - 0.5) * 0.008, mood = 0.90 + 0.2 * rough(n * 1.7);
    const c = Math.cos(this.lean), s = Math.sin(this.lean), px = x + shake, py = y + shake;
    this.dabs.push([this.x + (px * c - py * s) * this.size, this.y + (px * s + py * c) * this.size, angle + this.lean, long * this.size, wide * this.size, colour[0] * this.light[0] * mood, colour[1] * this.light[1] * mood, colour[2] * this.light[2] * mood]);
  }
  line(from: readonly [number, number], to: readonly [number, number], count: number, wide: number, thin: number, colour: Colour, bend = 0): void {
    const dx = to[0] - from[0], dy = to[1] - from[1], angle = Math.atan2(dy, dx), long = Math.hypot(dx, dy);
    for (let i = 0; i < count; i++) { const t = (i + 0.5) / count, arch = Math.sin(t * Math.PI) * bend; this.dab(from[0] + dx * t - (dy / long) * arch, from[1] + dy * t + (dx / long) * arch, angle + Math.cos(t * Math.PI) * bend * 2.4, (long / count) * 0.72, wide + (thin - wide) * t, colour); }
  }
}

/** Sitting, seen from the side. Feet at 0, 0. */
function sitting(b: Brush, look: number, tail: number, breath: number, crouch: number): void {
  const a = 0.60 - crouch * 0.35, e = [Math.cos(a), Math.sin(a)] as const, n = [-e[1], e[0]] as const, cx = -0.02, cy = 0.225 - crouch * 0.05;
  const at = (s: number, j: number): [number, number] => [cx + e[0] * s + n[0] * j, cy + e[1] * s + n[1] * j];
  for (const x of [-0.01, 0.055]) b.line([x, 0.10], [x + 0.012, 0], 2, 0.011, 0.009, INK);
  // The long tail, in two threads.
  for (const k of [-1, 1]) b.line(at(-0.24, 0.02), at(-0.78, 0.045 * k + tail), 5, 0.020, 0.006, blend(INK, BLUE, 0.5), 0.02 * k);
  for (let i = 0; i < 9; i++) {
    const s = -0.27 + i * 0.062, w = (0.135 + breath) * Math.sqrt(Math.max(0.05, 1 - ((s - 0.02) / 0.32) ** 2));
    for (let k = -3; k <= 3; k++) {
      const j = k / 3, colour = j > 0.25 ? blend(BLUE, SHEEN, rough(i * 7 + k) * 0.55) : s > 0.10 && j < 0.4 ? RUST : blend(CREAM, [0.86, 0.62, 0.46], clamp(s * 1.6 + 0.1 * rough(i + k)));
      const [x, y] = at(s, j * w);
      b.dab(x, y, a + (rough(i * 3 + k) - 0.5) * 0.35, 0.056, 0.027, j < -0.7 ? blend(colour, DUN, 0.35) : colour);
    }
  }
  // The folded wing.
  for (let i = 0; i < 7; i++) { const t = i / 6; b.line(at(0.13 - t * 0.10, 0.105 - t * 0.085), at(-0.34 - t * 0.24 + t * t * 0.02, 0.085 - t * 0.055), 4, 0.027, 0.011, i < 2 ? blend(BLUE, SHEEN, 0.75) : blend(INK, BLUE, 1 - t * 0.65), 0.018); }
  // The head turns by itself.
  const [hx, hy] = at(0.285, 0.035), way = look >= 0 ? 1 : -1, turned = Math.abs(look);
  const head = (x: number, y: number, angle: number, l: number, w: number, c: Colour): void => b.dab(hx + x * way, hy + y, way === 1 ? angle : Math.PI - angle, l, w, c);
  for (let i = 0; i < 26; i++) {
    const r = 0.112 * Math.sqrt((i + 0.5) / 26), q = i * 2.4, x = Math.cos(q) * r, y = Math.sin(q) * r;
    head(x, y, 0.4 + q * 0.1, 0.038, 0.024, y > x * 0.35 + 0.004 ? blend(BLUE, SHEEN, rough(i) * 0.7) : RUST);
  }
  head(0.075, 0.045, 0.3, 0.030, 0.016, RUST);
  head(0.128 * (0.65 + 0.35 * turned), 0.005, -0.12, 0.044, 0.013, INK);
  head(0.048, 0.026, 0, 0.020, 0.018, INK); head(0.054, 0.033, 0, 0.0065, 0.006, [1.25, 1.25, 1.2]);
}

/** On the wing. `away` shows its back; otherwise it comes at you. `beat` is the height of the wings, -1 to 1. */
function flying(b: Brush, beat: number, away: boolean): void {
  const under = away ? BLUE : blend(DUN, INK, 0.35), edge = away ? INK : blend(INK, BLUE, 0.3);
  for (const k of [-1, 1]) b.line([0.02 * k, -0.10], [0.15 * k, -0.52 + Math.abs(beat) * 0.04], 5, 0.024, 0.006, edge, -0.03 * k);
  for (const k of [-1, 1]) {
    const elbow = [0.30 * k, 0.13 + beat * 0.16] as const, tip = [(0.80 - Math.abs(beat) * 0.16) * k, -0.10 + beat * 0.52] as const;
    for (let row = 2; row >= 0; row--) {
      const drop = row * 0.058;
      b.line([0.04 * k, 0.05 - drop * 1.3], [elbow[0], elbow[1] - drop * 1.25], 4, 0.046, 0.044, row === 0 ? edge : blend(under, away ? SHEEN : CREAM, row * 0.16));
      b.line([elbow[0] - 0.02 * k, elbow[1] - drop * 1.25], [tip[0] - row * 0.09 * k, tip[1] + (row ? 0.02 : 0)], 5, 0.042, 0.012, row === 0 ? edge : under, 0.05 * k);
    }
  }
  for (let i = 0; i < 24; i++) {
    const r = Math.sqrt((i + 0.5) / 24), q = i * 2.4, x = Math.cos(q) * r * 0.085, y = Math.sin(q) * r * 0.165 - 0.02;
    b.dab(x, y, Math.PI / 2 + x * 2, 0.045, 0.024, away ? blend(BLUE, SHEEN, rough(i) * 0.8) : y > 0.05 ? RUST : CREAM);
  }
  for (let i = 0; i < 10; i++) { const q = i * 2.4, r = 0.05 * Math.sqrt((i + 0.5) / 10); b.dab(Math.cos(q) * r, 0.145 + Math.sin(q) * r, q, 0.032, 0.022, away ? blend(BLUE, SHEEN, 0.4) : i % 3 ? RUST : BLUE); }
  if (!away) b.dab(0, 0.135, Math.PI / 2, 0.018, 0.011, INK);
}

/** A folded paper, held in the beak or left on the sill. */
function paper(b: Brush, x: number, y: number, angle: number, size = 1): void {
  for (let i = -2; i <= 2; i++) b.dab(x - Math.sin(angle) * i * 0.022 * size, y + Math.cos(angle) * i * 0.022 * size, angle, 0.085 * size, 0.016 * size, [1.02, 1, 0.94]);
  b.dab(x, y, angle + 0.5, 0.05 * size, 0.005 * size, [0.74, 0.72, 0.72]); b.dab(x, y, angle - 0.5, 0.05 * size, 0.005 * size, [0.74, 0.72, 0.72]);
}

export interface Visit {
  readonly seconds: number; readonly side: 0 | 1; readonly opening: Opening; readonly aspect: number;
  /** The light that falls on things on the sill, and the colour of the air far away. */
  readonly light: Colour; readonly far: Colour;
  /** The moment when the paper touches this sill, or null without one. */ readonly paper: number | null; /** As in the room: on which side the curtain hangs. */ readonly hand?: 1 | -1;
}
export interface Scene { readonly dabs: readonly Dab[]; readonly turn: Turn; /** Where the bird is, and how big, for the words and the finger. */ readonly at: readonly [x: number, y: number, size: number] }

/** Everything that lives in front of the painting at a moment. */
export function visit({ seconds, side, opening: [half, bottom, top, horizon], light, far, paper: due, hand = 1 }: Visit): Scene {
  const turn = turnAt(seconds, side), round = Math.floor((seconds - side * (ROUND / 2)) / ROUND), luck = (n: number): number => rough(round * 13.1 + side * 5 + n), tick = Math.floor(seconds * 9);
  const size = Math.min(0.245, half * 0.66), home = [(hand === 1 ? -half * (0.10 + 0.16 * luck(1)) : half * (0.16 + 0.16 * luck(1))), bottom - 0.040] as const, gate = [hand * half * (-0.34 + 0.44 * luck(2)), horizon + (top - horizon) * (0.38 + 0.2 * luck(3))] as const;
  const dabs: Dab[] = [], put = (b: Brush): void => { dabs.push(...b.dabs); };
  // In the beak during the visit that brings it, on the sill from then on.
  const held = due !== null && seconds < due && due - seconds <= DROPS;
  if (due !== null && seconds >= due) {
    { const b = new Brush(home[0] + size * 0.62, bottom - 0.050, size, 0, tick, light); paper(b, 0, 0.02, 0.12, 1.25); put(b); }
  }
  if (turn.act === 'away') return { dabs, turn, at: [0, 0, 0] };
  if (turn.act === 'resting') {
    const t = turn.since - ARRIVES, hopAt = 5 + luck(4) * 2, hop = clamp((t - hopAt) / 0.32), up = Math.sin(hop * Math.PI) * 0.16, x = home[0] + ease(hop) * size * 0.30 * (luck(5) > 0.5 ? 1 : -1);
    const beat = Math.floor((t + luck(6)) / 1.15), look = held || rough(beat * 3.3 + round) > 0.36 ? 1 : -0.9, soon = clamp((LEAVES - turn.since) / 0.5), settle = Math.exp(-t * 5) * Math.cos(t * 16);
    const shadow = new Brush(x, home[1] - size * 0.005, size, 0, 0, [1, 1, 1]);
    for (let i = 0; i < 6; i++) shadow.dab(-0.16 + i * 0.065, -0.012 - 0.008 * (i % 2), 0, 0.09, 0.016, blend([light[0] * 0.34, light[1] * 0.34, light[2] * 0.42], far, 0.05));
    put(shadow);
    const b = new Brush(x, home[1] + (up + settle * 0.03) * size, size, settle * 0.08, tick, light);
    sitting(b, look, 0.02 * Math.sin(seconds * 2.1) + (rough(beat) > 0.7 ? 0.05 * Math.sin(t * 22) * Math.exp(-((t * 0.87) % 1) * 4) : 0), 0.006 * Math.sin(seconds * 5.2), 1 - soon);
    if (held) paper(b, 0.43, 0.37, 0.12, 1.25);
    put(b);
    return { dabs, turn, at: [x, home[1] + size * 0.3, size] };
  }
  // Out through the window, or in. The same road, with the far end a little different each time.
  const leaving = turn.act === 'leaving', p = leaving ? turn.part : 1 - turn.part, depth = leaving ? 1 + 26 * p ** 2.1 : 1 + 24 * p ** 1.8;
  const from = [home[0], home[1] + size * 0.24] as const, sway = Math.sin(p * Math.PI * (leaving ? 1.5 : 1.2)) * half * (leaving ? 0.55 : -0.5) * (1 - p * 0.55), rise = Math.sin(Math.min(1, p * 1.7) * Math.PI) * (leaving ? 0.055 : 0.085);
  const x = gate[0] + (from[0] - gate[0]) / depth ** 0.72 + sway, y = gate[1] + (from[1] - gate[1]) / depth ** 0.62 + rise;
  const t = turn.part * (leaving ? GONE - LEAVES : ARRIVES), quick = leaving ? 15 : 13 + 9 * (1 - p), glide = p > 0.30 && p < 0.52 ? 0.25 : 1, beat = Math.sin(t * quick) * glide + (glide < 1 ? 0.3 : 0);
  const scale = (size * 1.02) / depth ** 0.80, bank = Math.cos(p * Math.PI * 1.5) * (leaving ? -0.5 : 0.42) * clamp(p * 5), fade = ease(clamp((p - 0.35) / 0.65)) * 0.62;
  const b = new Brush(x, y, scale, bank, tick, light);
  flying(b, beat, leaving);
  if (held && !leaving) paper(b, 0, -0.25, 0.08, 1.7);
  const gone = clamp((1 - p) * 9);
  dabs.push(...b.dabs.map(([dx, dy, angle, l, w, r, g, bl]): Dab => [dx, dy, angle, l * gone, Math.max(w, 0.0011) * gone, r + (far[0] - r) * fade, g + (far[1] - g) * fade, bl + (far[2] - bl) * fade]));
  return { dabs, turn, at: [x, y, scale] };
}
