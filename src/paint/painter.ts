import type { Light } from '../sky/light.ts';
import type { Colour } from '../sky/light.ts';
import { type GL, type Program, type Target, program, target } from './gl.ts';
import type { Dab } from './bird.ts';
import { BRISTLES, COVER, DAB, FINISH, SCENE, STROKE, WET } from './shaders.ts';

/** The opening in the wall, in heights of the picture: half its width, its bottom, its top and the horizon. x = 0 is the middle. */
export type Opening = readonly [half: number, bottom: number, top: number, horizon: number];
export function openingFor(aspect: number): Opening {
  const half = Math.min(aspect / 2 - Math.max(0.055, aspect * 0.09), 0.46 + Math.max(0, aspect - 1.1) * 0.3), bottom = 0.235 + 0.065 * Math.max(0, Math.min(1, (aspect - 0.95) / 0.25)), top = 0.915;
  return [half, bottom, top, bottom + (top - bottom) * 0.27];
}
export interface Room { readonly seed: number; readonly water: boolean; readonly hills: number; readonly wall: Colour; readonly wood: Colour; readonly cloth: Colour; /** -1 puts the curtain on the right and the flowers on the left. */ readonly hand: 1 | -1 }
export interface Moment { readonly light: Light; /** Seconds, for the clouds and the curtain. */ readonly clock: number; /** 0 is a bare canvas, 1 the finished picture. */ readonly reveal: number; /** How many lit windows, 0 to 1. */ readonly awake: number }

/** Length and width of the half stroke in heights of the picture, strokes for a square picture, the detail a place must ask for, and when it enters. */
const LAYERS = [
  { size: [0.060, 0.0200], count: 1700, least: -2, from: 0, to: 0.36 },
  { size: [0.033, 0.0100], count: 4200, least: -1, from: 0.24, to: 0.62 },
  { size: [0.0165, 0.0046], count: 13000, least: 0.27, from: 0.5, to: 0.86 },
  { size: [0.0075, 0.0022], count: 42000, least: 0.6, from: 0.74, to: 1 },
] as const;

export class Painter {
  readonly gl: GL; readonly canvas: HTMLCanvasElement;
  opening: Opening = [0, 0, 0, 0];
  aspect = 1;
  #scene: Program; #stroke: Program; #finish: Program; #wet: Program;
  #cover: WebGLVertexArrayObject; #moving: WebGLVertexArrayObject; #dabs: WebGLBuffer;
  #model: Target | undefined; #picture: Target | undefined; #bristle: WebGLTexture;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'default' });
    if (!gl) throw new Error('no WebGL 2');
    this.gl = gl;
    this.#scene = program(gl, COVER, SCENE); this.#stroke = program(gl, STROKE, BRISTLES); this.#finish = program(gl, COVER, FINISH);
    this.#wet = program(gl, DAB, WET);
    this.#cover = gl.createVertexArray(); this.#moving = gl.createVertexArray(); this.#dabs = gl.createBuffer();
    gl.bindVertexArray(this.#moving); gl.bindBuffer(gl.ARRAY_BUFFER, this.#dabs);
    for (const place of [0, 1]) { gl.enableVertexAttribArray(place); gl.vertexAttribPointer(place, 4, gl.FLOAT, false, 32, place * 16); gl.vertexAttribDivisor(place, 1); }
    gl.bindVertexArray(this.#cover);
    this.#bristle = bristles(gl);
  }
  resize(width: number, height: number): void {
    const { gl, canvas } = this;
    if (canvas.width === width && canvas.height === height && this.#picture) return;
    canvas.width = width; canvas.height = height;
    this.aspect = width / height; this.opening = openingFor(this.aspect);
    this.#model?.free(); this.#picture?.free();
    const tall = Math.min(640, height);
    this.#model = target(gl, Math.round(tall * this.aspect), tall, 2); this.#picture = target(gl, width, height, 2);
  }
  /** Looks at the model and paints it again, stroke by stroke. */
  paint(room: Room, { light, clock, reveal, awake }: Moment): void {
    const { gl } = this, model = this.#model!, picture = this.#picture!, scene = this.#scene, stroke = this.#stroke;
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, model.buffer); gl.viewport(0, 0, model.width, model.height);
    scene.use();
    const one = (name: string, value: number): void => gl.uniform1f(scene.at(name), value);
    one('aspect', this.aspect); one('clock', clock); one('seed', room.seed); one('sunAlt', light.sunAlt); one('roomAlt', light.roomAlt); one('water', room.water ? 1 : 0); one('hills', room.hills); one('awake', awake); one('hand', room.hand);
    gl.uniform4f(scene.at('opening'), ...this.opening); gl.uniform3fv(scene.at('sky'), light.sky.flat()); gl.uniform2f(scene.at('sun'), ...light.sun); gl.uniform4f(scene.at('moon'), ...light.moon);
    gl.uniform3f(scene.at('wall'), ...room.wall); gl.uniform3f(scene.at('wood'), ...room.wood); gl.uniform3f(scene.at('cloth'), ...room.cloth);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, picture.buffer); gl.viewport(0, 0, picture.width, picture.height);
    gl.clearBufferfv(gl.COLOR, 0, [0.90, 0.88, 0.84, 1]); gl.clearBufferfv(gl.COLOR, 1, [0.3, 0.3, 0.3, 1]);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    stroke.use();
    [model.textures[0]!, model.textures[1]!, this.#bristle].forEach((texture, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture); });
    gl.uniform1i(stroke.at('paint'), 0); gl.uniform1i(stroke.at('guide'), 1); gl.uniform1i(stroke.at('bristle'), 2);
    gl.uniform1f(stroke.at('aspect'), this.aspect); gl.uniform4f(stroke.at('opening'), ...this.opening); gl.uniform1i(stroke.at('dabCount'), 0);
    LAYERS.forEach(({ size, count, least, from, to }, n) => {
      const part = Math.max(0, Math.min(1, (reveal - from) / (to - from)));
      if (part === 0) return;
      const wanted = count * this.aspect, across = Math.max(2, Math.round(Math.sqrt((wanted * this.aspect * size[1]) / size[0] * 1.6))), up = Math.max(2, Math.round(wanted / across));
      gl.uniform1f(stroke.at('layerSeed'), n + 1); gl.uniform1f(stroke.at('least'), least); gl.uniform1f(stroke.at('reveal'), part); gl.uniform2i(stroke.at('grid'), across, up); gl.uniform2f(stroke.at('size'), size[0], size[1]);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, across * up);
    });
    if (light.stars.length && reveal === 1) {
      const stars = light.stars.slice(0, 48), flat = new Float32Array(144);
      stars.forEach((star, i) => flat.set(star, i * 3));
      gl.uniform1i(stroke.at('dabCount'), stars.length); gl.uniform3fv(stroke.at('dabs'), flat); gl.uniform2i(stroke.at('grid'), 8, 8);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, stars.length);
    }
    gl.disable(gl.BLEND);
  }
  /** Brightness (0 to 1) of the wall in the lower left and the lower right corner, read from the model of the last painting. */
  wall(): readonly [number, number] {
    const { gl } = this, model = this.#model!, wide = Math.max(1, Math.round(model.width * 0.3)), tall = Math.max(1, Math.round(model.height * 0.07)), data = new Uint8Array(wide * tall * 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, model.buffer); gl.readBuffer(gl.COLOR_ATTACHMENT0);
    const read = (x: number): number => {
      gl.readPixels(x, 2, wide, tall, gl.RGBA, gl.UNSIGNED_BYTE, data);
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) sum += 0.2126 * (data[i]! / 255) ** 2.2 + 0.7152 * (data[i + 1]! / 255) ** 2.2 + 0.0722 * (data[i + 2]! / 255) ** 2.2;
      return sum / (wide * tall);
    };
    return [read(Math.round(model.width * 0.03)), read(Math.round(model.width * 0.67))];
  }
  /** Puts the finished picture on the screen, under the light of a room. */
  show(dabs: readonly Dab[] = []): void {
    const { gl } = this, picture = this.#picture!, finish = this.#finish;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, picture.width, picture.height);
    finish.use();
    picture.textures.forEach((texture, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture); });
    gl.uniform1i(finish.at('paint'), 0); gl.uniform1i(finish.at('relief'), 1);
    gl.uniform2f(finish.at('step_'), 1 / picture.width, 1 / picture.height); gl.uniform1f(finish.at('gloss'), 0.85);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!dabs.length) return;
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.#wet.use(); gl.uniform1f(this.#wet.at('aspect'), this.aspect); gl.uniform1i(this.#wet.at('bristle'), 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.#bristle);
    gl.bindVertexArray(this.#moving); gl.bindBuffer(gl.ARRAY_BUFFER, this.#dabs); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dabs.flat()), gl.DYNAMIC_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, dabs.length);
    gl.bindVertexArray(this.#cover); gl.disable(gl.BLEND);
  }
}

/** Long streaks, as the hairs of a brush leave them. */
function bristles(gl: GL): WebGLTexture {
  const side = 256, data = new Uint8Array(side * side);
  let state = 7;
  const random = (): number => { state = (state * 1_103_515_245 + 12_345) % 2_147_483_648; return state / 2_147_483_648; };
  for (let y = 0; y < side; y++) {
    const base = random(), knots = Array.from({ length: 17 }, () => random());
    knots[16] = knots[0]!;
    for (let x = 0; x < side; x++) { const at = x / 16, i = Math.floor(at), t = at - i, s = t * t * (3 - 2 * t); data[y * side + x] = 255 * (base * 0.6 + (knots[i]! + (knots[i + 1]! - knots[i]!) * s) * 0.4); }
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, side, side, 0, gl.RED, gl.UNSIGNED_BYTE, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return texture;
}
