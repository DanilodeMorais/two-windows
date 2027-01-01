/** One window on the page: the painting, kept up to date, and the swallow in front of it. */
import { type Scene, visit } from '../paint/bird.ts';
import { Painter, type Room } from '../paint/painter.ts';
import type { City } from '../pair/cities.ts';
import { sideOf } from '../pair/link.ts';
import { roomOf } from '../pair/room.ts';
import { type Light, lightAt } from '../sky/light.ts';

/** From the best to the lightest. A device that cannot keep up moves one step down, and never back up in the same visit. */
const LEVELS = [{ ratio: 2, every: 130 }, { ratio: 1.5, every: 220 }, { ratio: 1.25, every: 450 }, { ratio: 1, every: 1500 }] as const;
const OPENING = 2600;
const clamp = (v: number): number => Math.max(0, Math.min(1, v));

export class Pane {
  readonly canvas: HTMLCanvasElement;
  here!: City; there!: City; paper: number | null = null; level = 0; still = false;
  #painter: Painter; #room!: Room; #light!: Light; #lightOf = NaN; #painted = -Infinity; #born = NaN; #width = 0; #height = 0; #showing = false;
  readonly hand: 1 | -1;
  constructor(canvas: HTMLCanvasElement, hand: 1 | -1) {
    this.canvas = canvas; this.hand = hand; this.#painter = new Painter(canvas);
    canvas.addEventListener('webglcontextlost', (event) => event.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => { this.#painter = new Painter(canvas); this.#painted = -Infinity; });
    new ResizeObserver(([entry]) => { this.#width = entry!.contentRect.width; this.#height = entry!.contentRect.height; this.#painted = -Infinity; }).observe(canvas);
  }
  set(here: City, there: City): void {
    if (this.here === here && this.there === there) return;
    this.here = here; this.there = there; this.#room = roomOf(here, there, this.hand); this.#lightOf = NaN; this.#painted = -Infinity;
  }
  /** Paints itself from the bare canvas again. */
  begin(): void { this.#born = NaN; }
  get light(): Light { return this.#light; }
  /** How bright the wall is behind the words, on the left and on the right. The words choose dark or light letters by it. */
  wall: readonly [number, number] = [1, 1];
  /** `seconds` moves the swallow and `time` the sky: they are the same unless somebody is dragging the day. */
  draw(frame: number, seconds: number, time: number): Scene | null {
    if (!this.#width || !this.#height || this.#painter.gl.isContextLost()) return null;
    const minute = Math.floor(time / 20_000), { ratio, every } = LEVELS[this.level]!, scale = Math.min(ratio, devicePixelRatio, 1200 / this.#height);
    const moved = minute !== this.#lightOf;
    if (moved) { this.#light = lightAt(this.here, this.there, time); this.#lightOf = minute; }
    if (Number.isNaN(this.#born)) this.#born = this.still ? -Infinity : frame;
    const reveal = clamp((frame - this.#born) / OPENING), wait = reveal < 1 ? 30 : this.still ? Infinity : every;
    const due = (moved && frame - this.#painted > 50) || frame - this.#painted >= wait;
    if (due) {
      this.#painter.resize(Math.round(this.#width * scale), Math.round(this.#height * scale));
      const clock = this.still ? 10 : seconds % 86_400, local = (((time / 3_600_000 + this.there.lon / 15) % 24) + 24) % 24;
      this.#painter.paint(this.#room, { light: this.#light, clock, reveal, awake: local > 17 ? 0.72 - Math.max(0, local - 21) * 0.17 : local < 5 ? 0.16 - local * 0.012 : 0.42 });
      this.#painted = frame;
      if (moved) this.wall = this.#painter.wall();
    } else if (moved) this.#lightOf = NaN;
    const day = clamp((this.#light.roomAlt + 7) / 16), theirs = clamp((this.#light.sunAlt + 8) / 18), lit = Math.max(day, theirs * 0.9);
    const scene = visit({ seconds, side: sideOf(this.here, this.there), opening: this.#painter.opening, aspect: this.#painter.aspect, light: [0.62 + 0.45 * lit, 0.52 + 0.53 * lit, 0.52 + 0.5 * lit], far: this.#light.sky[2], paper: this.paper, hand: this.hand });
    const dabs = this.still && scene.turn.act !== 'resting' ? [] : reveal < 0.8 ? [] : scene.dabs, busy = dabs.length > 0;
    // Nothing moved in front and the painting is the same: the screen already has it.
    if (due || busy || this.#showing) this.#painter.show(dabs);
    this.#showing = busy;
    return scene;
  }
}
