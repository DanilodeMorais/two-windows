/** Hours of two cities side by side. */
import type { City } from './cities.ts';
const made = new Map<string, Intl.DateTimeFormat>();
function parts(time: number, zone: string): readonly [day: number, minutes: number] {
  let format = made.get(zone);
  if (!format) made.set(zone, (format = new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })));
  const at = Object.fromEntries(format.formatToParts(time).map(({ type, value }) => [type, +value])) as Record<string, number>;
  return [Date.UTC(at['year']!, at['month']! - 1, at['day']!) / 86_400_000, at['hour']! * 60 + at['minute']!];
}
export const minutesOf = (time: number, { zone }: City): number => parts(time, zone)[1];
/** 1 when it is already tomorrow over there, -1 when it is still yesterday. */
export const dayBetween = (time: number, here: City, there: City): number => parts(time, there.zone)[0] - parts(time, here.zone)[0];
export const STEP = 10, STEPS = 1440 / STEP;
/** The moment when the day began in a city. */
export const dayStart = (time: number, city: City): number => Math.floor(time / 60_000) * 60_000 - minutesOf(time, city) * 60_000;
export const AWAKE = [8 * 60, 22 * 60] as const;
const up = (minutes: number): boolean => minutes >= AWAKE[0] && minutes < AWAKE[1];
/** Stretches of the day of `here`, in steps, when it is between 8 and 22 in both places. */
export function goodHours(time: number, here: City, there: City): readonly (readonly [from: number, to: number])[] {
  const start = dayStart(time, here), found: [number, number][] = [];
  for (let i = 0; i < STEPS; i++) {
    const at = start + i * STEP * 60_000;
    if (!up(minutesOf(at, here)) || !up(minutesOf(at, there))) continue;
    const last = found.at(-1);
    if (last && last[1] === i) last[1] = i + 1; else found.push([i, i + 1]);
  }
  return found;
}
