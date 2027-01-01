import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apart, bearing, between, distance, moonAt, moonFrom, moonPhase, sunAt, sunFrom } from '../../src/sky/astro.ts';
import { STARS } from '../../src/sky/stars.ts';

const near = (got: number, want: number, room: number, what = ''): void => assert.ok(Math.abs(got - want) <= room, `${what} ${got} is not within ${room} of ${want}`);
const at = (text: string): number => Date.parse(text);
const BELEM = { lat: -1.455, lon: -48.504 }, LISBON = { lat: 38.717, lon: -9.139 }, LUXOR = { lat: 25.69, lon: 32.64 };

test('the Sun turns back at the solstices and crosses the equator at the equinoxes', () => {
  near(sunAt(at('2026-06-21T08:24Z')).dec, 23.44, 0.02); near(sunAt(at('2026-12-21T20:50Z')).dec, -23.44, 0.02); near(sunAt(at('2026-03-20T14:46Z')).dec, 0, 0.03);
});
test('noon and midnight are where the longitude says', () => {
  const noon = at('2026-06-21T15:16Z'); // 12:02 by the Sun in Belém
  near(sunFrom(BELEM, noon).alt, 90 - 23.44 - 1.455, 0.3); near(between(0, sunFrom(BELEM, noon).az), 0, 3);
  assert.ok(sunFrom(BELEM, noon + 12 * 3_600_000).alt < -60);
});
test('the Sun sets in Lisbon on the first day of 2027 at about 17:25', () => { near(sunFrom(LISBON, at('2027-01-01T17:25Z')).alt, -0.8, 0.5); near(sunFrom(LISBON, at('2027-01-01T17:25Z')).az, 241, 2); });
test('the eclipse of 2 August 2027 covers the Sun over Luxor', () => {
  const time = at('2027-08-02T10:05Z'), sun = sunFrom(LUXOR, time), moon = moonFrom(LUXOR, time);
  near(sun.alt, moon.alt, 0.5); near(sun.az * Math.cos(sun.alt * Math.PI / 180), moon.az * Math.cos(sun.alt * Math.PI / 180), 0.6);
  assert.ok(moonPhase(time).lit < 0.001); assert.ok(apart(sunAt(time), moonAt(time)) < 0.7);
});
test('the Moon is new, growing, full and shrinking in turn', () => {
  // Two new moons known from their eclipses, and a month between them.
  const dark = at('2026-08-12T17:46Z'), month = 29.53 * 86_400_000;
  assert.ok(moonPhase(dark).lit < 0.001);
  assert.ok(moonPhase(dark + month / 4).growing && !moonPhase(dark + (month * 3) / 4).growing);
  assert.ok(moonPhase(dark + month / 2).lit > 0.98); near(moonPhase(dark + month / 4).lit, 0.5, 0.12);
});
test('the way and the distance between two places', () => { near(distance(BELEM, LISBON), 5990, 60); near(bearing(BELEM, LISBON), 38, 3); near(bearing(LISBON, BELEM), 231, 4); });
test('the stars keep the shapes people know', () => {
  const star = (mag: number, ra: number): { ra: number; dec: number } => STARS.reduce((best, each) => (Math.abs(each.mag - mag) + Math.abs(each.ra / 15 - ra) < Math.abs(best.mag - mag) + Math.abs(best.ra / 15 - ra) ? each : best));
  assert.equal(new Set(STARS.map(({ ra, dec }) => `${ra} ${dec}`)).size, STARS.length);
  near(apart(star(-0.27, 14.66), star(0.61, 14.06)), 4.4, 0.1, 'the pointers of the Cross');
  near(apart(star(0.76, 12.44), star(1.64, 12.52)), 6, 0.1, 'the long arm of the Cross');
  near(apart(star(1.77, 5.68), star(2.23, 5.53)), 2.7, 0.1, 'the belt of Orion');
  near(apart(star(1.79, 11.06), star(2.37, 11.03)), 5.4, 0.1, 'the pointers of the Plough');
  near(apart(star(0.13, 5.24), star(0.5, 5.92)), 18.6, 0.2, 'Rigel and Betelgeuse');
  for (const { ra, dec, mag } of STARS) assert.ok(ra >= 0 && ra < 360 && Math.abs(dec) < 90 && mag < 3.4);
});
