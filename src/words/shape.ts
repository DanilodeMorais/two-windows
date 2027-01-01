import type { City } from '../pair/cities.ts';
export interface Words {
  readonly lang: 'pt' | 'en'; readonly locale: string; readonly title: string; readonly tagline: string; readonly description: string; readonly by: string; readonly skip: string;
  readonly other: { readonly lang: string; readonly label: string; readonly full: string };
  /** Said of a city, with the small words the language asks for. */
  readonly at: (city: City) => string; readonly of: (city: City) => string; readonly to: (city: City) => string;
  readonly sky: (of: string) => string; readonly tomorrow: string; readonly yesterday: string;
  readonly change: (name: string) => string; readonly windowLabel: (room: string, sky: string, roomTime: string, skyTime: string) => string;
  readonly bird: { readonly resting: (at: string) => string; readonly leaving: (of: string, to: string) => string; readonly between: (to: string) => string; readonly arriving: (at: string) => string; readonly awayNote: (of: string, seconds: number) => string; readonly note: string };
  readonly send: string; readonly reply: string; readonly phone: string; /** The same, for somebody already on a phone. */ readonly device: string; readonly both: string; readonly now: string;
  readonly day: { readonly label: string; readonly now: string; readonly value: (a: string, b: string) => string; readonly good: (ranges: string) => string; readonly range: (from: string, to: string) => string; readonly and: string };
  readonly pick: { readonly room: string; readonly find: string; readonly none: string; readonly close: string };
  readonly letter: { readonly title: (at: string) => string; readonly note: string; readonly left: (count: number) => string; readonly privacy: string; readonly share: string; readonly copy: string; readonly copied: string; readonly failed: string; readonly message: (of: string) => string };
  readonly code: { readonly title: string; readonly text: (of: string) => string; readonly back: string; readonly picture: string };
  readonly paper: { readonly read: string; readonly from: (of: string) => string; readonly close: string };
  readonly plain: string; readonly without: string; readonly picture: string;
  readonly clock: { readonly right: string; readonly wrong: (minutes: string) => string };
  readonly below: { readonly how: string; readonly steps: readonly string[]; readonly real: string; readonly realList: readonly string[]; readonly made: string; readonly madeList: readonly string[]; readonly limits: string; readonly limitList: readonly string[]; readonly author: string; readonly code: string; readonly portfolio: string; readonly licences: string };
}
