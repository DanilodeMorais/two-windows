import { type Act, DROPS, delivery, turnAt } from '../paint/bird.ts';
import { CITIES, type City, cityOf, find, guess } from '../pair/cities.ts';
import { askTime } from '../pair/clock.ts';
import { STEP, STEPS, dayBetween, dayStart, goodHours, minutesOf } from '../pair/day.ts';
import { LONGEST, addressOf, pairFrom, sideOf, tidy } from '../pair/link.ts';
import { qr } from '../pair/qr.ts';
import { distance, sunFrom } from '../sky/astro.ts';
import { hourOf } from '../sky/light.ts';
import type { Words } from '../words/shape.ts';
import { Pane } from './pane.ts';

const one = <T extends Element = HTMLElement>(selector: string, from: ParentNode = document): T => from.querySelector<T>(selector)!;
const KEPT = 'two-windows';

export function start(words: Words): void {
  const { lang } = words, nameOf = (city: City): string => city[lang], quiet = matchMedia('(prefers-reduced-motion: reduce)');
  let wrong = 0, here: City, there: City, note = '', /** Opened from a link: one window, the one of this person. */ alone = false, coded = false, dragged: number | null = null, /** The note was read and put away. */ taken = false, opened = 0;
  const now = (): number => Date.now() + wrong, shown = (): number => (dragged === null ? now() : dayStart(now(), here) + dragged * 60_000);
  const clocks = new Map<string, Intl.DateTimeFormat>();
  const hour = (time: number, { zone }: City): string => { let format = clocks.get(zone); if (!format) clocks.set(zone, (format = new Intl.DateTimeFormat(words.locale, { hour: 'numeric', minute: '2-digit', timeZone: zone }))); return format.format(time); };

  // Which windows.
  /** For somebody who just arrived: a famous city, far away, where the Sun is low right now. */
  const beautiful = (from: City): City => ['lisbon', 'tokyo', 'paris', 'new-york', 'rio-de-janeiro', 'cape-town', 'sydney', 'istanbul', 'mumbai', 'los-angeles', 'honolulu', 'buenos-aires', 'singapore', 'cairo', 'reykjavik', 'auckland', 'mexico-city', 'santiago', 'dubai', 'belem']
    .map((id) => cityOf(id)!).filter((city) => distance(from, city) > 1500).map((city) => ({ city, off: Math.abs(sunFrom(city, now()).alt - 3) })).sort((a, b) => a.off - b.off)[0]!.city;
  function read(): void {
    const pair = pairFrom(location.hash);
    alone = pair !== null; coded = taken = false; dragged = null; opened = now() / 1000;
    if (pair) return void ({ here, there, note } = pair);
    note = '';
    let kept: readonly string[] = [];
    try { kept = (localStorage.getItem(KEPT) ?? '').split('/'); } catch { /* Private windows may forbid it. */ }
    here = cityOf(kept[0] ?? '') ?? guess(Intl.DateTimeFormat().resolvedOptions().timeZone, now());
    there = cityOf(kept[1] ?? '') ?? beautiful(here);
    if (here === there) there = beautiful(here);
  }
  const keep = (): void => { try { localStorage.setItem(KEPT, `${here.id}/${there.id}`); } catch { /* Not kept, then. */ } };

  // The page.
  const home = one('#home'), figures = [...document.querySelectorAll<HTMLElement>('.pane')], range = one<HTMLInputElement>('.day input'), birdLine = one('.bird'), readButton = one<HTMLButtonElement>('.read');
  let panes: Pane[] = [];
  try { panes = figures.map((figure, i) => new Pane(one<HTMLCanvasElement>('canvas', figure), i === 0 ? 1 : -1)); } catch { home.classList.add('no-paint'); one('.flat').hidden = false; }
  const put = (element: Element, text: string): void => { if (element.textContent !== text) element.textContent = text; };
  const cities = (i: number): readonly [City, City] => (i === 0 ? [here, there] : [there, here]);

  function arrange(): void {
    home.classList.toggle('alone', alone); home.classList.toggle('coded', coded);
    figures[1]!.hidden = alone || coded; one('.code').hidden = !coded; 
    if (panes[0]) panes[0].paper = note && !taken ? delivery(opened, sideOf(here, there)) : null;
    put(one('.phone'), matchMedia('(pointer: coarse)').matches ? words.device : words.phone);
    put(one('.send'), alone ? words.reply : words.send);
    panes.forEach((pane, i) => { const [a, b] = cities(i); pane.set(a, b); pane.still = quiet.matches; });
    document.querySelectorAll('.day .names span').forEach((name, i) => put(name, nameOf(cities(i)[0])));
    if (coded) {
      const code = qr(location.href.split('#')[0] + addressOf({ here: there, there: here, note: '' })), side = code.length + 6;
      one('.qr').innerHTML = `<svg viewBox="-3 -3 ${side} ${side}" shape-rendering="crispEdges"><path d="${code.map((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')}" fill="#161d36"/></svg>`;
      put(one('.code p'), words.code.text(words.of(there)));
    }
    offer(!panes.length && note !== '' && !taken); day(); tell();
  }
  /** One thing to do at a time: read what came, then answer. */
  function offer(reading: boolean): void {
    if (readButton.hidden !== reading && one('.send').hidden === (note !== '' && !taken)) return;
    readButton.hidden = !reading; one('.send').hidden = note !== '' && !taken; home.classList.toggle('has-note', reading);
  }
  /** The band: the colour of each sky through the day of this room. */
  function day(): void {
    const start = dayStart(now(), here);
    document.querySelectorAll<HTMLElement>('.lanes i').forEach((lane, i) => {
      const colours = Array.from({ length: 49 }, (_, k) => hourOf(sunFrom(cities(i)[0], start + k * 1_800_000).alt)[1].map((v) => Math.round(v * 255)).join(' '));
      lane.style.background = `linear-gradient(90deg,${colours.map((colour) => `rgb(${colour})`).join()})`;
    });
    const good = goodHours(now(), here, there), at = (step: number, city: City): string => hour(start + step * STEP * 60_000, city);
    one('.good').replaceChildren(...good.map(([from, to]) => { const bar = document.createElement('b'); bar.style.left = `${(from / STEPS) * 100}%`; bar.style.width = `${((to - from) / STEPS) * 100}%`; return bar; }));
    put(one('.call'), words.day.good(good.map(([from, to]) => `${words.day.range(at(from, here), at(to, here))} ${words.at(here)}`).join(words.day.and)));
  }
  /** Everything that says the time. */
  function tell(): void {
    const time = shown();
    figures.forEach((figure, i) => {
      const [room, sky] = cities(i), apart = i === 0 ? 0 : dayBetween(time, here, there), button = one('.city', figure);
      put(one('b', button), nameOf(room)); button.setAttribute('aria-label', words.change(nameOf(room)));
      put(one('time', figure), hour(time, room) + (apart ? ` ${apart > 0 ? words.tomorrow : words.yesterday}` : ''));
      put(one('.sky', figure), words.sky(words.of(sky)) + (alone || coded ? ` ${hour(time, sky)}` : ''));
      one('canvas', figure).setAttribute('aria-label', words.windowLabel(words.at(room), words.of(sky), hour(time, room), hour(time, sky)));
    });
    const minutes = dragged ?? minutesOf(now(), here);
    range.value = String(minutes); range.setAttribute('aria-valuetext', words.day.value(`${nameOf(here)} ${hour(time, here)}`, `${nameOf(there)} ${hour(time, there)}`));
    one('.lanes u').style.left = `${(minutes / 1440) * 100}%`;
    // It takes the place of the other button, so that the paintings keep their size.
    one('.now').hidden = dragged === null; one('.phone').hidden = alone || coded || dragged !== null; one('.both').hidden = !alone || dragged !== null;
  }
  function sayBird(seconds: number): void {
    const side = sideOf(here, there), mine = turnAt(seconds, side), other = turnAt(seconds, side === 0 ? 1 : 0);
    const about = (act: Act, at: City, next: City): string => (act === 'resting' ? words.bird.resting(words.at(at)) : act === 'leaving' ? words.bird.leaving(words.of(at), words.to(next)) : words.bird.arriving(words.at(at)));
    if (note && !taken) {
      const wait = Math.ceil(delivery(opened, side) - DROPS - seconds);
      return put(birdLine, mine.act === 'resting' || seconds > delivery(opened, side) ? words.bird.note : wait > 0 ? words.bird.awayNote(words.of(there), wait) : about('arriving', here, there));
    }
    if (mine.act !== 'away') put(birdLine, about(mine.act, here, there));
    else if (other.act !== 'away') put(birdLine, about(other.act, there, here));
    else put(birdLine, words.bird.between(words.to(mine.left < other.left ? here : there)));
  }

  // The loop.
  let last = 0, second = 0, slow = 0, frames = 0;
  const inView = new Set<Element>(figures);
  new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => (isIntersecting ? inView.add(target) : inView.delete(target)))).observe(figures[0]!);
  function frame(at: number): void {
    requestAnimationFrame(frame);
    const gap = at - last, seconds = now() / 1000; last = at;
    // Two seconds of slow frames, after the opening, and the painting gets lighter.
    if (gap < 400 && seconds - opened > 4 && inView.size) { frames++; if (gap > 25) slow++; if (frames === 120) { if (slow > 45) for (const pane of panes) pane.level = Math.min(3, pane.level + 1); frames = slow = 0; } }
    panes.forEach((pane, i) => {
      if (figures[i]!.hidden || !inView.has(figures[0]!)) return;
      const scene = pane.draw(at + i * 65, seconds, shown());
      if (!scene) return;
      // Where dark and light letters have the same contrast.
      pane.wall.forEach((bright, k) => { const name = k ? 'dark-right' : 'dark-left', dark = bright < 0.19; if (figures[i]!.classList.contains(name) !== dark) figures[i]!.classList.toggle(name, dark); });
      if (i === 0) offer(pane.paper !== null && seconds >= pane.paper);
    });
    if (Math.floor(seconds) !== second) { second = Math.floor(seconds); sayBird(seconds); if (second % 5 === 0) tell(); if (second % 600 === 0) day(); }
  }

  // What people can do.
  const pick = one<HTMLDialogElement>('#pick'), search = one<HTMLInputElement>('#find'), letter = one<HTMLDialogElement>('#letter'), area = one<HTMLTextAreaElement>('#note'), paper = one<HTMLDialogElement>('#paper');
  let changing = 0;
  const choose = (city: City): void => {
    const [a, b] = [here, there];
    if (changing === 0) { here = city; if (city === b) there = a; } else { there = city; if (city === a) here = b; }
    dragged = null; keep();
    if (alone) history.replaceState(null, '', addressOf({ here, there, note }));
    pick.close(); arrange(); panes.forEach((pane) => pane.begin());
  };
  const list = (): void => {
    const found = search.value.trim() ? find(search.value, lang).slice(0, 8) : [here, there, ...CITIES.filter((city) => city !== here && city !== there)].slice(0, 8);
    one('.none', pick).hidden = found.length > 0;
    one('ul', pick).replaceChildren(...found.map((city) => { const item = document.createElement('li'), button = document.createElement('button'), when = document.createElement('span'); button.type = 'button'; when.textContent = hour(now(), city); button.append(nameOf(city), when); button.addEventListener('click', () => choose(city)); item.append(button); return item; }));
  };
  figures.forEach((figure, i) => one('.city', figure).addEventListener('click', () => { changing = i; search.value = ''; list(); pick.showModal(); search.focus(); }));
  search.addEventListener('input', list);
  search.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); one<HTMLButtonElement>('ul button', pick)?.click(); } });

  const linkNow = (): string => location.href.split('#')[0] + addressOf({ here: there, there: here, note: area.value });
  const written = (): void => { const size = [...area.value].length; if (size > LONGEST) area.value = [...area.value].slice(0, LONGEST).join(''); put(one('#left'), words.letter.left(Math.max(0, LONGEST - size))); put(one('.link', letter), linkNow()); put(one('.done', letter), ''); };
  one('.send').addEventListener('click', () => { put(one('#letter-title'), words.letter.title(words.at(there))); area.value = ''; one('.share', letter).hidden = !('share' in navigator); one('.copy', letter).classList.toggle('plain', 'share' in navigator); written(); letter.showModal(); });
  area.addEventListener('input', written);
  one('.share', letter).addEventListener('click', () => void navigator.share({ title: words.title, text: words.letter.message(words.of(here)), url: linkNow() }).catch(() => {}));
  one('.copy', letter).addEventListener('click', () => void navigator.clipboard.writeText(linkNow()).then(() => put(one('.done', letter), words.letter.copied), () => put(one('.done', letter), words.letter.failed)));
  for (const form of document.querySelectorAll('dialog form')) form.addEventListener('submit', (event) => event.preventDefault());
  for (const dialog of [pick, letter, paper]) { one('.close', dialog).addEventListener('click', () => dialog.close()); dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }); }
  const open = (): void => { put(one('.text', paper), tidy(note)); put(one('#paper-from'), words.paper.from(words.of(there))); taken = true; if (panes[0]) panes[0].paper = null; offer(false); paper.showModal(); };
  readButton.addEventListener('click', open);
  one('canvas', figures[0]).addEventListener('click', () => { if (!readButton.hidden) open(); });
  paper.addEventListener('close', () => one('.send').focus());
  one('.phone').addEventListener('click', () => { coded = true; arrange(); one('.back').focus(); });
  one('.back').addEventListener('click', () => { coded = false; arrange(); panes[1]?.begin(); one('.phone').focus(); });
  one('.both').addEventListener('click', () => { keep(); history.pushState(null, '', location.pathname); alone = false; note = ''; arrange(); panes[1]?.begin(); one('.send').focus(); });
  range.addEventListener('input', () => { dragged = +range.value; tell(); });
  one('.now').addEventListener('click', () => { dragged = null; tell(); range.focus(); });
  addEventListener('hashchange', () => { if (location.hash === '#how') return; read(); arrange(); panes.forEach((pane) => pane.begin()); });
  addEventListener('popstate', () => { if (location.hash !== '#how') { read(); arrange(); } });
  quiet.addEventListener('change', () => arrange());

  read(); arrange(); sayBird(now() / 1000); requestAnimationFrame(frame);
  void askTime(location.pathname).then((found) => {
    wrong = found; opened += found / 1000; if (found) arrange();
    const amount = Math.abs(found) < 90_000 ? `${Math.round(Math.abs(found) / 1000)} s` : `${Math.round(Math.abs(found) / 60_000)} min`;
    put(one('.clock'), found ? words.clock.wrong(amount) : words.clock.right); tell();
  });
}
