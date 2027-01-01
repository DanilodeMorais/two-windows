/**
 * Where the Sun, the Moon and the bright stars are, seen from a place at a moment. Angles in degrees.
 * Short formulas (Meeus, "Astronomical Algorithms", the low-precision ones): about 0.02° for the Sun and 0.3° for the Moon. A painting needs less.
 */
export interface Place { readonly lat: number; readonly lon: number }
/** Altitude above the horizon; azimuth clockwise from north. */
export interface Spot { readonly alt: number; readonly az: number }
interface Equatorial { readonly ra: number; readonly dec: number }

const RAD = Math.PI / 180;
const sin = (deg: number): number => Math.sin(deg * RAD), cos = (deg: number): number => Math.cos(deg * RAD);
const atan2 = (y: number, x: number): number => Math.atan2(y, x) / RAD, asin = (v: number): number => Math.asin(Math.max(-1, Math.min(1, v))) / RAD;
export const turn = (deg: number): number => ((deg % 360) + 360) % 360;
/** The short way from one direction to another, -180 to 180. */
export const between = (from: number, to: number): number => turn(to - from + 180) - 180;

/** Days since noon of 1 January 2000, UTC. */
const days = (time: number): number => time / 86_400_000 - 10_957.5;

const fromEcliptic = (lon: number, lat: number, d: number): Equatorial => {
  const tilt = 23.439 - 0.0000004 * d;
  return { ra: turn(atan2(sin(lon) * cos(tilt) - (sin(lat) / cos(lat)) * sin(tilt), cos(lon))), dec: asin(sin(lat) * cos(tilt) + cos(lat) * sin(tilt) * sin(lon)) };
};

const sunLongitude = (d: number): number => {
  const mean = 280.46 + 0.9856474 * d, anomaly = 357.528 + 0.9856003 * d;
  return turn(mean + 1.915 * sin(anomaly) + 0.02 * sin(2 * anomaly));
};
export const sunAt = (time: number): Equatorial => { const d = days(time); return fromEcliptic(sunLongitude(d), 0, d); };

const moonEcliptic = (d: number): readonly [lon: number, lat: number, parallax: number] => {
  const mean = 218.316 + 13.176396 * d, anomaly = 134.963 + 13.064993 * d, node = 93.272 + 13.22935 * d, sun = 357.528 + 0.9856003 * d, apart = 297.85 + 12.190749 * d;
  const lon = mean + 6.289 * sin(anomaly) + 1.274 * sin(2 * apart - anomaly) + 0.658 * sin(2 * apart) + 0.214 * sin(2 * anomaly) - 0.186 * sin(sun) - 0.114 * sin(2 * node) + 0.059 * sin(2 * apart - 2 * anomaly) + 0.057 * sin(2 * apart - sun - anomaly) + 0.053 * sin(2 * apart + anomaly) + 0.046 * sin(2 * apart - sun) + 0.041 * sin(anomaly - sun);
  const lat = 5.128 * sin(node) + 0.281 * sin(anomaly + node) + 0.278 * sin(anomaly - node) + 0.173 * sin(2 * apart - node) + 0.055 * sin(2 * apart + node - anomaly) + 0.046 * sin(2 * apart - node - anomaly);
  return [turn(lon), lat, 0.9508 + 0.0518 * cos(anomaly)];
};
export const moonAt = (time: number): Equatorial => { const d = days(time), [lon, lat] = moonEcliptic(d); return fromEcliptic(lon, lat, d); };

/** How much of the Moon is lit, 0 to 1, and whether it is growing. */
export function moonPhase(time: number): { readonly lit: number; readonly growing: boolean } {
  const d = days(time), [lon, lat] = moonEcliptic(d), sun = sunLongitude(d);
  return { lit: (1 - cos(lat) * cos(lon - sun)) / 2, growing: between(sun, lon) > 0 };
}

export function seenFrom({ ra, dec }: Equatorial, { lat, lon }: Place, time: number): Spot {
  const hour = 280.46062 + 360.98564737 * days(time) + lon - ra;
  return { alt: asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(hour)), az: turn(atan2(-cos(dec) * sin(hour), sin(dec) * cos(lat) - cos(dec) * sin(lat) * cos(hour))) };
}
export const sunFrom = (place: Place, time: number): Spot => seenFrom(sunAt(time), place, time);
/** The Moon is close enough for the place on the Earth to matter: up to one degree lower. */
export function moonFrom(place: Place, time: number): Spot {
  const { alt, az } = seenFrom(moonAt(time), place, time);
  return { alt: alt - moonEcliptic(days(time))[2] * cos(alt), az };
}

export function bearing(from: Place, to: Place): number {
  const way = to.lon - from.lon;
  return turn(atan2(sin(way) * cos(to.lat), cos(from.lat) * sin(to.lat) - sin(from.lat) * cos(to.lat) * cos(way)));
}
/** Kilometres over a round Earth. */
export const distance = (a: Place, b: Place): number => 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(sin((b.lat - a.lat) / 2) ** 2 + cos(a.lat) * cos(b.lat) * sin((b.lon - a.lon) / 2) ** 2)));
export const apart = (a: Equatorial, b: Equatorial): number => Math.acos(Math.max(-1, Math.min(1, sin(a.dec) * sin(b.dec) + cos(a.dec) * cos(b.dec) * cos(a.ra - b.ra)))) / RAD;
