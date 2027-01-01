/**
 * Builds the site into docs/, the folder GitHub Pages serves:  node tools/build.ts
 * All files get their content's hash in the name, except the pages, the licences and the picture other sites link to.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import subsetFont from 'subset-font';
import { FAVICON, SITE } from '../src/page/links.ts';
import { type Files, pageOf } from '../src/page/page.ts';
import { words as en } from '../src/words/en.ts';
import { words as pt } from '../src/words/pt.ts';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'docs');
/** First load, compressed as GitHub Pages does. */
const BUDGET = 120_000;

const files = new Map<string, string | Buffer>();
const hash = (content: string | Buffer): string => createHash('sha256').update(content).digest('hex').slice(0, 10);
function add(name: string, content: string | Buffer): string {
  const dot = name.lastIndexOf('.'), path = `assets/${name.slice(0, dot)}-${hash(content)}${name.slice(dot)}`;
  files.set(path, content);
  return path;
}

const FONTS = [
  { file: 'BarlowCondensed-SemiBold', family: 'Barlow Condensed', weight: 600 },
  { file: 'Barlow-Medium', family: 'Barlow', weight: 500 },
] as const;
/** Everything both languages print, and all Latin letters, since people write their own words. */
const LETTERS = Array.from({ length: 0x17f - 0x20 }, (_, i) => String.fromCodePoint(0x20 + i)).filter((letter) => !/[\x7f-\x9f]/.test(letter)).join('') + '–—‘’“”…→';

async function fonts(): Promise<{ css: string; preload: string[] }> {
  const made = await Promise.all(FONTS.map(async ({ file, family, weight }) => {
    const path = add(`${file}.woff2`, await subsetFont(await readFile(join(ROOT, 'src/assets/fonts', `${file}.ttf`)), LETTERS, { targetFormat: 'woff2' }));
    return { path, css: `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(UP${path}) format("woff2")}` };
  }));
  return { css: made.map(({ css }) => css).join(''), preload: made.map(({ path }) => path) };
}

async function scripts(): Promise<{ readonly en: string; readonly pt: string; readonly first: readonly string[]; readonly later: readonly string[] }> {
  const { outputFiles, metafile } = await build({
    entryPoints: { en: join(ROOT, 'src/app/en.ts'), pt: join(ROOT, 'src/app/pt.ts') },
    bundle: true, splitting: true, format: 'esm', minify: true, write: false, metafile: true, target: ['es2022', 'safari16.4'],
    outdir: join(ROOT, 'docs/assets'), entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', legalComments: 'eof', absWorkingDir: ROOT,
  });
  for (const { path, contents } of outputFiles) files.set(relative(OUT, path), Buffer.from(contents));
  const names = Object.keys(metafile.outputs).filter((name) => name.endsWith('.js'));
  const entry = (lang: string): string => names.find((name) => metafile.outputs[name]?.entryPoint === `src/app/${lang}.ts`)!;
  const first = new Set<string>();
  const follow = (name: string): void => { if (first.has(name)) return; first.add(name); for (const { path, kind } of metafile.outputs[name]?.imports ?? []) if (kind === 'import-statement') follow(path); };
  follow(entry('en'));
  const clean = (name: string): string => name.replace(/^docs\//, '');
  return { en: clean(entry('en')), pt: clean(entry('pt')), first: [...first].map(clean), later: names.filter((name) => !first.has(name) && name !== entry('pt')).map(clean) };
}

/** What this site gives to others is partly the work of others. Their terms go with it. */
async function licences(): Promise<string> {
  const read = (path: string): Promise<string> => readFile(join(ROOT, path), 'utf8');
  const parts: readonly (readonly [string, string])[] = [
    ['This site', 'LICENSE'],
    ['Barlow and Barlow Condensed, the typefaces (cut to the letters used here)', 'src/assets/fonts/OFL.txt'],
  ];
  return (await Promise.all(parts.map(async ([title, path]) => `${title}\n${'='.repeat(78)}\n\n${(await read(path)).trim()}\n`))).join('\n\n');
}

const [font, script, sheet] = await Promise.all([
  fonts(), scripts(),
  build({ entryPoints: [join(ROOT, 'src/style.css')], minify: true, write: false, bundle: true, external: ['data:*'], target: ['es2022', 'safari16.4'] }).then(({ outputFiles }) => outputFiles[0]!.text.trim()),
]);
const picture = async (name: string): Promise<Buffer> => readFile(join(ROOT, 'src/assets/pictures', name)).catch(() => { console.warn(`${name} is missing: run npm run pictures`); return Buffer.alloc(0); });

const icon = add('icon.svg', FAVICON);
const noScriptCss = add('no-script.css', '.flat[hidden]{display:block!important}.why,.panes,.desk{display:none!important}#home{min-height:0!important}');
for (const words of [en, pt]) {
  const up = words.lang === 'pt' ? '../' : './';
  const css = font.css.replaceAll('UP', up) + sheet;
  // The picture for links keeps its name: other sites remember it.
  const share = `${words.lang === 'pt' ? 'duas-janelas' : 'two-windows'}.jpg`;
  files.set(share, await picture('windows.jpg'));
  const page: Files = {
    up, css, cssHash: `sha256-${createHash('sha256').update(css).digest('base64')}`, script: script[words.lang], fonts: font.preload, icon, noScriptCss, share,
    picture: share,
  };
  files.set(words.lang === 'pt' ? 'pt/index.html' : 'index.html', pageOf(words, page));
}
files.set('LICENSES.txt', await licences());
files.set('.nojekyll', '');
files.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url><url><loc>${SITE}pt/</loc></url></urlset>\n`);

for (const name of await readdir(OUT).catch(() => [])) await rm(join(OUT, name), { recursive: true });
for (const [path, content] of files) { const to = join(OUT, path); await mkdir(dirname(to), { recursive: true }); await writeFile(to, content); }

const packed = (path: string): number => { const content = files.get(path)!; return /\.(woff2|jpg)$/.test(path) ? content.length : gzipSync(content).length; };
const sum = (paths: readonly string[]): number => paths.reduce((total, path) => total + packed(path), 0);
const first = sum(['index.html', ...script.first, ...font.preload, icon]);
console.log(`docs/: ${files.size} files. First load ${(first / 1000).toFixed(1)} kB of ${BUDGET / 1000} (page ${(packed('index.html') / 1000).toFixed(1)}, code ${(sum(script.first) / 1000).toFixed(1)}, fonts ${(sum(font.preload) / 1000).toFixed(1)})`);
if (first > BUDGET) { console.error('First load is over the budget'); process.exitCode = 1; }
