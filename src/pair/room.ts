/** The room of a city: paint on the wall, wood and flowers. The same city has the same room on every device. */
import type { Room } from '../paint/painter.ts';
import type { Colour } from '../sky/light.ts';
import type { City } from './cities.ts';
const ROOMS: readonly (readonly [wall: Colour, wood: Colour, cloth: Colour])[] = [
  [[0.86, 0.70, 0.52], [0.30, 0.50, 0.62], [0.86, 0.28, 0.42]],
  [[0.55, 0.68, 0.66], [0.93, 0.90, 0.84], [0.95, 0.62, 0.20]],
  [[0.84, 0.55, 0.47], [0.24, 0.42, 0.36], [0.98, 0.84, 0.40]],
  [[0.62, 0.70, 0.82], [0.60, 0.34, 0.22], [0.92, 0.42, 0.30]],
  [[0.88, 0.80, 0.58], [0.58, 0.24, 0.20], [0.52, 0.42, 0.80]],
  [[0.66, 0.72, 0.50], [0.90, 0.86, 0.76], [0.88, 0.34, 0.50]],
];
const numberOf = (id: string): number => [...id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 100_003, 7);
/** When both cities would have the same walls, the second in the alphabet takes the next ones. */
export function roomOf(city: City, other: City, hand: 1 | -1 = 1): Room {
  const mine = numberOf(city.id) % ROOMS.length, same = numberOf(other.id) % ROOMS.length === mine && city.id > other.id;
  const [wall, wood, cloth] = ROOMS[(mine + (same ? 1 : 0)) % ROOMS.length]!;
  // What is seen from here is the land over there.
  return { seed: 1 + (numberOf(other.id) % 97) / 7, water: other.water, hills: other.hills, wall, wood, cloth, hand };
}
