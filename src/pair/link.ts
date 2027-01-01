/** The address of a window: #room/sky/note. What comes after # never leaves the browser, so nobody else gets the note. */
import { type City, cityOf } from './cities.ts';
export const LONGEST = 80;
export interface Pair { readonly here: City; readonly there: City; readonly note: string }
export const tidy = (note: string): string => [...note.replace(/[\s\p{Cc}\p{Cf}]+/gu, (found) => (/^\u200d$/.test(found) ? found : ' ')).trim()].slice(0, LONGEST).join('');
export const addressOf = ({ here, there, note }: Pair): string => `#${here.id}/${there.id}${tidy(note) ? `/${encodeURIComponent(tidy(note))}` : ''}`;
export function pairFrom(hash: string): Pair | null {
  const [first = '', second = '', ...rest] = hash.replace(/^#/, '').split('/'), here = cityOf(first), there = cityOf(second);
  if (!here || !there || here === there) return null;
  let note = '';
  try { note = tidy(decodeURIComponent(rest.join('/'))); } catch { /* A link cut in half still opens, without the note. */ }
  return { here, there, note };
}
/** Both devices must agree on who is who without asking: the alphabet decides. */
export const sideOf = (here: City, there: City): 0 | 1 => (here.id < there.id ? 0 : 1);
