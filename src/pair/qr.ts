/** QR codes: bytes, error correction M (about 15% of the code can be dirty), versions 1 to 10. ISO/IEC 18004, written for this page. */
/** For each version: bytes of correction in each block, then blocks and data bytes of the two groups. */
const BLOCKS: readonly (readonly [number, number, number, number, number])[] = [[10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0], [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44]];
const ALIGN: readonly (readonly number[])[] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = EXP[i + 255] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
const times = (a: number, b: number): number => (a && b ? EXP[LOG[a]! + LOG[b]!]! : 0);

function correct(data: readonly number[], count: number): number[] {
  let maker = [1];
  for (let i = 0; i < count; i++) maker = [...maker, 0].map((v, k) => v ^ times(maker[k - 1] ?? 0, EXP[i]!));
  const rest = [...data, ...new Array<number>(count).fill(0)];
  for (let i = 0; i < data.length; i++) { const lead = rest[i]!; if (lead) maker.forEach((v, k) => { rest[i + k] = rest[i + k]! ^ times(v, lead); }); }
  return rest.slice(data.length);
}
const remainder = (value: number, maker: number, bits: number): number => { let rest = value << bits; for (let i = 31; i >= bits; i--) if ((rest >>> i) & 1) rest ^= maker << (i - bits); return (value << bits) | rest; };

/** Rows of true (dark) and false. */
export function qr(text: string): readonly (readonly boolean[])[] {
  const bytes = [...new TextEncoder().encode(text)];
  const version = 1 + BLOCKS.findIndex(([, a, b, c, d], i) => bytes.length + (i < 9 ? 2 : 3) <= a * b + c * d);
  if (version === 0) throw new Error('Too long for a QR code');
  const [fix, n1, d1, n2, d2] = BLOCKS[version - 1]!, room = n1 * d1 + n2 * d2, bits: number[] = [];
  const push = (value: number, count: number): void => { for (let i = count - 1; i >= 0; i--) bits.push((value >> i) & 1); };
  push(4, 4); push(bytes.length, version < 10 ? 8 : 16); bytes.forEach((byte) => push(byte, 8)); push(0, Math.min(4, room * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const words = Array.from({ length: bits.length / 8 }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((sum, bit) => sum * 2 + bit, 0));
  for (let i = 0; words.length < room; i++) words.push(i % 2 ? 17 : 236);
  const blocks: number[][] = [];
  for (let i = 0, at = 0; i < n1 + n2; i++) { const size = i < n1 ? d1 : d2; blocks.push(words.slice(at, at + size)); at += size; }
  const fixes = blocks.map((block) => correct(block, fix)), stream: number[] = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const block of blocks) if (i < block.length) stream.push(block[i]!);
  for (let i = 0; i < fix; i++) for (const block of fixes) stream.push(block[i]!);

  const side = 17 + version * 4, dark = Array.from({ length: side }, () => new Array<boolean>(side).fill(false)), fixed = Array.from({ length: side }, () => new Array<boolean>(side).fill(false));
  const set = (x: number, y: number, on: boolean): void => { if (x < 0 || y < 0 || x >= side || y >= side) return; dark[y]![x] = on; fixed[y]![x] = true; };
  for (const [cx, cy] of [[3, 3], [side - 4, 3], [3, side - 4]] as const) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const ring = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, ring !== 2 && ring !== 4); }
  for (let i = 8; i < side - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
  const marks = ALIGN[version - 1]!, last = marks.at(-1);
  for (const cy of marks) for (const cx of marks) if (!((cx === 6 && cy === 6) || (cx === 6 && cy === last) || (cx === last && cy === 6))) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  const format = (mask: number): void => {
    const code = remainder(mask, 0x537, 10) ^ 0x5412, bit = (i: number): boolean => ((code >> i) & 1) === 1;
    for (let i = 0; i < 6; i++) { set(8, i, bit(i)); set(i === 0 ? 0 : i, 8, bit(14 - i)); }
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 0; i < 8; i++) set(side - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, side - 15 + i, bit(i));
    set(8, side - 8, true);
  };
  format(0);
  if (version >= 7) { const code = remainder(version, 0x1f25, 12); for (let i = 0; i < 18; i++) { const on = ((code >> i) & 1) === 1, a = side - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, on); set(b, a, on); } }
  let at = 0;
  for (let right = side - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < side; step++) for (const x of [right, right - 1]) { const y = ((right + 1) & 2) === 0 ? side - 1 - step : step; if (!fixed[y]![x]) { dark[y]![x] = ((stream[at >> 3] ?? 0) >> (7 - (at & 7)) & 1) === 1; at++; } }
  }
  const MASKS: readonly ((x: number, y: number) => boolean)[] = [(x, y) => (x + y) % 2 === 0, (_, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0, (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0];
  const flip = (mask: number): void => { for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) if (!fixed[y]![x] && MASKS[mask]!(x, y)) dark[y]![x] = !dark[y]![x]; };
  const ugly = (): number => {
    let sum = 0, total = 0;
    for (const at_ of [(a: number, b: number): boolean => dark[a]![b]!, (a: number, b: number): boolean => dark[b]![a]!]) for (let a = 0; a < side; a++) {
      let run = 0, line = '';
      for (let b = 0; b < side; b++) { const on = at_(a, b); line += on ? 1 : 0; run = b && on === at_(a, b - 1) ? run + 1 : 1; if (run === 5) sum += 3; else if (run > 5) sum++; }
      for (const shape of ['10111010000', '00001011101']) for (let i = line.indexOf(shape); i >= 0; i = line.indexOf(shape, i + 1)) sum += 40;
    }
    for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) { if (dark[y]![x]) total++; if (x && y && dark[y]![x] === dark[y]![x - 1] && dark[y]![x] === dark[y - 1]![x] && dark[y]![x] === dark[y - 1]![x - 1]) sum += 3; }
    return sum + Math.floor(Math.abs((total / (side * side)) * 20 - 10)) * 10;
  };
  let best = 0, least = Infinity;
  for (let mask = 0; mask < 8; mask++) { flip(mask); format(mask); const sum = ugly(); if (sum < least) { least = sum; best = mask; } flip(mask); }
  flip(best); format(best);
  return dark;
}
