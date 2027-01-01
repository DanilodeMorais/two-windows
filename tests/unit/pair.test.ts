import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { ARRIVES, DROPS, GONE, LEAVES, ROUND, delivery, turnAt, visit } from '../../src/paint/bird.ts';
import { openingFor } from '../../src/paint/painter.ts';
import { CITIES, cityOf, find, guess } from '../../src/pair/cities.ts';
import { type Answer, correction } from '../../src/pair/clock.ts';
import { LONGEST, addressOf, pairFrom, sideOf } from '../../src/pair/link.ts';
import { qr } from '../../src/pair/qr.ts';
import { distance } from '../../src/sky/astro.ts';

test('every city has its own name and a time zone that fits its longitude', () => {
  assert.equal(new Set(CITIES.map(({ id }) => id)).size, CITIES.length);
  for (const { id, lat, lon, zone, hills, country } of CITIES) {
    assert.match(id, /^[a-z-]+$/); assert.match(country, /^[A-Z]{2}$/); assert.ok(hills >= 0 && hills <= 1, id);
    const winter = Date.UTC(2027, 0, 15, 12), local = new Date(new Date(winter).toLocaleString('sv', { timeZone: zone }).replace(' ', 'T') + 'Z').getTime();
    let off = (local - winter) / 3_600_000 - lon / 15; off = ((off + 36) % 24) - 12;
    assert.ok(Math.abs(off) < 2.7, `${id}: the clock is ${off.toFixed(1)} h away from the Sun`); assert.ok(Math.abs(lat) < 70);
  }
});
test('cities stand where the time zone database puts them', () => {
  const places = new Map(readFileSync('/usr/share/zoneinfo/zone.tab', 'utf8').split('\n').filter((line) => line && !line.startsWith('#')).map((line) => {
    const [country, where, zone] = line.split('\t') as [string, string, string], [, a, b] = /^([+-]\d+)([+-]\d+)$/.exec(where)!;
    const angle = (text: string, whole: number): number => { const digits = text.slice(1), value = +digits.slice(0, whole) + +digits.slice(whole, whole + 2) / 60; return text[0] === '-' ? -value : value; };
    return [zone.split('/').at(-1)!.toLowerCase().replaceAll('_', '-'), { country, lat: angle(a!, 2), lon: angle(b!, 3) }] as const;
  }));
  let seen = 0;
  for (const city of CITIES) { const place = places.get(city.id); if (!place || place.country !== city.country) continue; seen++; assert.ok(distance(city, place) < 45, `${city.id} is ${distance(city, place).toFixed(0)} km away`); }
  assert.ok(seen > 55, `only ${seen} compared`);
});
test('people find their city with or without accents, in both languages', () => {
  assert.equal(find('belem', 'pt')[0]!.pt, 'Belém'); assert.equal(find('toqu', 'pt')[0]!.id, 'tokyo'); assert.equal(find('tokyo', 'pt')[0]!.id, 'tokyo'); assert.equal(find('são p', 'pt')[0]!.id, 'sao-paulo'); assert.equal(find('xyz', 'en').length, 0);
  assert.equal(guess('America/Belem', Date.now()).id, 'belem'); assert.equal(guess('Europe/Andorra', Date.now()).country, 'ES'); assert.ok(guess('Nowhere/None', Date.now()));
});
test('a link opens the same pair and the same note', () => {
  const here = cityOf('belem')!, there = cityOf('lisbon')!;
  for (const note of ['', 'Tô aqui. 100% ♥ / #1?', '👩‍👧 saudade', '日本']) assert.deepEqual(pairFrom(addressOf({ here, there, note })), { here, there, note });
  assert.equal([...pairFrom(addressOf({ here, there, note: 'á'.repeat(300) }))!.note].length, LONGEST);
  assert.equal(pairFrom('#belem/lisbon/%E0%A4%A')!.note, '');
  for (const bad of ['', '#', '#belem', '#belem/belem', '#atlantis/lisbon', '#como-funciona']) assert.equal(pairFrom(bad), null);
});
test('the swallow is never in two windows, and never lost for long', () => {
  let nowhere = 0, longest = 0;
  for (let t = 0; t < ROUND * 2; t += 0.05) { const a = turnAt(t, 0).act !== 'away', b = turnAt(t, 1).act !== 'away'; assert.ok(!(a && b), `two swallows at ${t}`); nowhere = a || b ? 0 : nowhere + 0.05; longest = Math.max(longest, nowhere); }
  assert.ok(Math.abs(longest - (ROUND / 2 - GONE)) < 0.11); assert.ok(longest > 2, 'clocks one second apart still agree');
  assert.equal(turnAt(1_800_000_000 + 7, 0).act, turnAt(1_800_000_000 + 7 + ROUND / 2, 1).act);
  assert.equal(sideOf(cityOf('belem')!, cityOf('lisbon')!) + sideOf(cityOf('lisbon')!, cityOf('belem')!), 1);
});
test('the paper comes with the swallow, never before it', () => {
  for (const side of [0, 1] as const) for (let opened = 0; opened < ROUND; opened += 0.25) {
    const due = delivery(opened, side), { act, since } = turnAt(due + 0.01, side);
    assert.equal(act, 'resting', `opened at ${opened}`); assert.ok(since > DROPS - 0.01 && due >= opened && due < opened + ROUND);
  }
});
test('the swallow moves without jumps and stays inside the window while it is far', () => {
  for (const aspect of [0.46, 0.8, 1.2, 1.7]) for (let round = 0; round < 12; round++) {
    const opening = openingFor(aspect); let before: readonly [number, number, number] | undefined;
    for (let u = 0.02; u < GONE; u += 1 / 60) {
      const { at } = visit({ seconds: round * ROUND + u, side: 0, opening, aspect, light: [1, 1, 1], far: [1, 1, 1], paper: null });
      const [x, y, size] = at;
      if (size < 0.06) assert.ok(Math.abs(x) < opening[0] * 1.02 && y > opening[1] && y < opening[2], `outside at ${u.toFixed(2)}: ${at.join(' ')}`);
      if (before && Math.abs(u - ARRIVES) > 0.03 && Math.abs(u - LEAVES) > 0.03) assert.ok(Math.hypot(x - before[0], y - before[1]) < 0.035, `a jump of ${Math.hypot(x - before[0], y - before[1]).toFixed(3)} at ${u.toFixed(2)}`);
      before = at;
    }
  }
});
test('a wrong clock is noticed and a right one is left alone', () => {
  const answers = (wrong: number): Answer[] => [0, 420, 870].map((wait) => { const real = 1_800_000_000_250 + wait; return { asked: real + wrong, came: real + 80 + wrong, said: Math.floor((real + 40) / 1000) * 1000 }; });
  assert.equal(correction(answers(0)), 0); assert.equal(correction([]), 0);
  for (const wrong of [-90_000, -3000, 4000, 300_000]) assert.ok(Math.abs(correction(answers(wrong)) + wrong) < 600, `${wrong} became ${correction(answers(wrong))}`);
});
test('the code is read by a real reader', { skip: process.platform !== 'darwin' || !existsSync('/opt/homebrew/bin/ffmpeg') }, () => {
  const folder = mkdtempSync(join(tmpdir(), 'qr-')), texts = ['a', 'https://danilodemorais.github.io/two-windows/pt/#lisbon/belem', `https://danilodemorais.github.io/two-windows/#sao-paulo/tokyo/${encodeURIComponent('Bom dia daí, boa noite daqui')}`, 'x'.repeat(106), 'y'.repeat(150), 'z'.repeat(213)];
  const files = texts.map((text, i) => {
    const code = qr(text), scale = 6, side = (code.length + 8) * scale, path = join(folder, `${i}.pgm`);
    writeFileSync(path, Buffer.concat([Buffer.from(`P5 ${side} ${side} 255\n`), Buffer.from(Array.from({ length: side * side }, (_, n) => (code[Math.floor(Math.floor(n / side) / scale) - 4]?.[Math.floor((n % side) / scale) - 4] ? 0 : 255)))]));
    execFileSync('/opt/homebrew/bin/ffmpeg', ['-v', 'error', '-i', path, `${path}.png`]);
    return `${path}.png`;
  });
  writeFileSync(join(folder, 'read.swift'), 'import CoreImage\nimport Foundation\nfor p in CommandLine.arguments.dropFirst(){let d=CIDetector(ofType:CIDetectorTypeQRCode,context:nil,options:nil)!;let f=d.features(in:CIImage(contentsOf:URL(fileURLWithPath:p))!) as! [CIQRCodeFeature];print(f.first?.messageString ?? "nothing")}');
  assert.deepEqual(execFileSync('swift', [join(folder, 'read.swift'), ...files], { encoding: 'utf8' }).trim().split('\n'), texts);
  assert.throws(() => qr('w'.repeat(400)));
});
