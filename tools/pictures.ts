/** The picture for links and for browsers that cannot paint: both windows at a beautiful hour.  node tools/pictures.ts */
import { writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';
import { openChrome } from '../tests/e2e/lib/chrome.ts';
const ROOT = resolve(import.meta.dirname, '..');
const { outputFiles } = await build({ stdin: { resolveDir: ROOT, contents: `import { Painter } from './src/paint/painter.ts'; import { visit, turnAt } from './src/paint/bird.ts'; import { lightAt } from './src/sky/light.ts'; import { cityOf } from './src/pair/cities.ts'; import { roomOf } from './src/pair/room.ts';
const time = Date.parse('2027-01-19T17:12:00Z'), a = cityOf('belem'), b = cityOf('lisbon');
document.body.style.cssText = 'margin:0;font-size:0';
for (const [here, there, hand, side, seconds] of [[a, b, 1, 0, 30], [b, a, -1, 1, 24 + 8]]) { const canvas = document.createElement('canvas'); canvas.style.cssText = 'width:600px;height:630px'; document.body.append(canvas); const painter = new Painter(canvas), light = lightAt(here, there, time); painter.resize(600, 630); painter.paint(roomOf(here, there, hand), { light, clock: 10, reveal: 1, awake: 0.4 }); painter.show(visit({ seconds, side, opening: painter.opening, aspect: painter.aspect, light: [1.05, 1.03, 1], far: light.sky[2], paper: null, hand }).dabs); painter.gl.finish(); }` }, bundle: true, write: false, format: 'iife' });
const chrome = await openChrome();
try { const tab = await chrome.tab({ width: 1200, height: 630 }); await tab.run(outputFiles[0]!.text + ';1'); await writeFile(join(ROOT, 'src/assets/pictures/windows.jpg'), await tab.picture({ quality: 82 })); if (tab.errors.length) throw new Error(tab.errors.join('\n')); } finally { await chrome.close(); }
