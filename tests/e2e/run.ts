/** Opens the built site in a real browser and uses it:  node tests/e2e/run.ts [part of a name] */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { serve } from '../../tools/serve.ts';
import { type Chrome, type Tab, openChrome, pause } from './lib/chrome.ts';

const { url, close } = await serve(0), chrome: Chrome = await openChrome();
const text = (tab: Tab, selector: string): Promise<string> => tab.run(`document.querySelector(${JSON.stringify(selector)}).textContent`);
const seen = (tab: Tab, selector: string): Promise<boolean> => tab.run(`document.querySelector(${JSON.stringify(selector)}).checkVisibility()`);
const before = (tab: Tab, source: string): Promise<unknown> => tab.send('Page.addScriptToEvaluateOnNewDocument', { source });
const clean = (tab: Tab): void => assert.deepEqual(tab.errors, []);

const CHECKS: Record<string, () => Promise<void>> = {
  async 'two screens show one swallow, and one of them has a wrong clock'() {
    const a = await chrome.tab({ width: 500, height: 800 }), b = await chrome.tab({ width: 500, height: 800 });
    await before(b, 'const real = Date.now.bind(Date); Date.now = () => real() + 437000;');
    await Promise.all([a.open(`${url}#belem/lisbon`), b.open(`${url}#lisbon/belem`)]);
    await b.until(`document.querySelector('.clock').textContent.includes('7 min')`, 'the wrong clock to be noticed');
    assert.match(await text(a, '.clock'), /is right/);
    let same = 0, total = 0; const told = new Set<string>();
    for (let i = 0; i < 125; i++) { const [x, y] = await Promise.all([text(a, '.bird'), text(b, '.bird')]); told.add(x); total++; if (x === y) same++; await pause(400); }
    // They may say it up to a second apart, and there are seven changes in a round.
    assert.ok(same / total > 0.8, `only ${same} of ${total} agree`); assert.ok(told.size >= 7, [...told].join(' | '));
    clean(a); clean(b);
  },
  async 'a note arrives with the swallow and is only text'() {
    const tab = await chrome.tab({ width: 375, height: 812, ratio: 2 }), note = '<img src=x onerror=alert(1)> ♥';
    await tab.open(`${url}pt/#lisbon/belem/${encodeURIComponent(note)}`);
    assert.equal(await tab.run(`document.querySelectorAll('.pane')[1].hidden`), true);
    assert.equal(await text(tab, '.send'), 'Responder');
    await tab.until(`document.querySelector('.read').checkVisibility()`, 'the paper on the sill', 52_000);
    await tab.click('.read'); assert.equal(await text(tab, '#paper .text'), note); assert.equal(await text(tab, '#paper-from'), 'Chegou de Belém');
    await tab.click('#paper .close'); await pause(200); assert.deepEqual([await seen(tab, '.read'), await seen(tab, '.send')], [false, true]); clean(tab);
  },
  async 'works without network after it opens, and asks nobody else'() {
    const tab = await chrome.tab({ width: 800, height: 700 });
    await tab.open(url); await pause(2500);
    const hosts = await tab.run<string[]>(`[...new Set(performance.getEntriesByType('resource').map(({name}) => new URL(name).host))]`); assert.deepEqual(hosts, [new URL(url).host]);
    await tab.send('Network.enable'); await tab.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    const line = await text(tab, '.bird'); await tab.until(`document.querySelector('.bird').textContent !== ${JSON.stringify(line)}`, 'the swallow to go on', 16_000);
    await tab.click('.city'); await tab.type('toky'); await tab.key('Enter'); await pause(300); assert.equal(await text(tab, '.city b'), 'Tokyo'); clean(tab);
  },
  async 'people choose cities, send a link and come back'() {
    const tab = await chrome.tab({ width: 1280, height: 800 });
    await tab.open(`${url}pt/`); await pause(600);
    await tab.click('.city'); await tab.type('canaa'); await tab.key('Enter'); await pause(200);
    await tab.click('[data-pane="1"] .city'); await tab.type('xyzxyz'); assert.equal(await seen(tab, '#pick .none'), true);
    await tab.run(`document.querySelector('#find').value='';1`); await tab.type('porto'); await tab.key('Enter'); await pause(200);
    assert.deepEqual([await text(tab, '.city b'), await text(tab, '[data-pane="1"] .city b')], ['Canaã dos Carajás', 'Porto']);
    await tab.click('.send'); assert.equal(await text(tab, '#letter-title'), 'Para quem está no Porto');
    await tab.type('Oi, mãe! '.repeat(12)); const link = await text(tab, '.link');
    assert.ok(link.startsWith(`${url}pt/#porto/canaa-dos-carajas/Oi%2C%20m%C3%A3e!`), link); assert.equal(await tab.run(`[...document.querySelector('#note').value].length`), 80);
    await tab.key('Escape'); await tab.open('about:blank'); await tab.open(`${url}pt/`); await pause(300); assert.equal(await text(tab, '[data-pane="1"] .city b'), 'Porto');
    await tab.open(link); await pause(400); assert.equal(await text(tab, '.city b'), 'Porto'); assert.equal(await text(tab, '.send'), 'Responder');
    await tab.click('.both'); await pause(200); assert.equal(await tab.run(`location.hash`), ''); assert.equal(await seen(tab, '[data-pane="1"]'), true); clean(tab);
  },
  async 'the day is dragged with the keyboard and comes back'() {
    const tab = await chrome.tab({ width: 375, height: 812 });
    await tab.open(`${url}#belem/tokyo`); await pause(500); const size = `document.querySelector('canvas').clientHeight`, tall = await tab.run(size);
    await tab.run(`document.querySelector('.day input').focus();1`); await tab.key('Home'); await pause(150);
    assert.equal(await text(tab, '.pane time'), '12:00 AM'); assert.match(await text(tab, '.sky'), /sky over Tokyo 12:00/); assert.match(await tab.run<string>(`document.querySelector('.day input').ariaValueText ?? document.querySelector('.day input').getAttribute('aria-valuetext')`), /Belém 12:00 AM, Tokyo 12:00 PM/);
    assert.equal(await tab.run(size), tall, 'the painting changed its size'); await tab.click('.now'); await pause(150); assert.equal(await seen(tab, '.now'), false); clean(tab);
  },
  async 'the code on the screen opens the other window'() {
    const tab = await chrome.tab({ width: 1280, height: 800 });
    await tab.open(`${url}pt/`); await pause(300); await tab.run(`localStorage.setItem('two-windows','belem/lisbon');location.reload();1`); await pause(900);
    await tab.click('.phone'); await pause(300);
    const folder = mkdtempSync(join(tmpdir(), 'code-')), path = join(folder, 'page.png'), { data } = await tab.send('Page.captureScreenshot', { format: 'png' }) as { data: string };
    writeFileSync(path, Buffer.from(data, 'base64'));
    writeFileSync(join(folder, 'read.swift'), 'import CoreImage\nimport Foundation\nlet d=CIDetector(ofType:CIDetectorTypeQRCode,context:nil,options:nil)!;let f=d.features(in:CIImage(contentsOf:URL(fileURLWithPath:CommandLine.arguments[1]))!) as! [CIQRCodeFeature];print(f.first?.messageString ?? "nothing")');
    if (process.platform === 'darwin') assert.equal(execFileSync('swift', [join(folder, 'read.swift'), path], { encoding: 'utf8' }).trim(), `${url}pt/#lisbon/belem`);
    await tab.click('.back'); await pause(200); assert.equal(await seen(tab, '[data-pane="1"] canvas'), true); clean(tab);
  },
  async 'still useful without WebGL, without JavaScript and without motion'() {
    const flat = await chrome.tab({ width: 375, height: 812 });
    await before(flat, `HTMLCanvasElement.prototype.getContext = () => null;`); await flat.open(`${url}pt/#lisbon/belem/Oi`); await pause(500);
    assert.equal(await seen(flat, '.flat img'), true); assert.match(await text(flat, '.pane time'), /^\d+:\d\d/); await flat.click('.read'); assert.equal(await text(flat, '#paper .text'), 'Oi'); clean(flat);
    const bare = await chrome.tab({ width: 375, height: 812 });
    await bare.send('Emulation.setScriptExecutionDisabled', { value: true }); await bare.open(url); await pause(500); assert.ok((await bare.picture({ quality: 80 })).length > 40_000, 'an empty page without JavaScript');
    const calm = await chrome.tab({ width: 375, height: 812, reducedMotion: true });
    await calm.open(`${url}#belem/lisbon`); await pause(900);
    await calm.until(`/way|arriving|going|Lisbon/.test(document.querySelector('.bird').textContent)`, 'the swallow to be away', 26_000); await pause(300);
    const one = await calm.picture({ quality: 90 }); await pause(700); const two = await calm.picture({ quality: 90 }); assert.ok(Math.abs(one.length - two.length) < 400, 'something moved'); clean(calm);
  },
  async 'fits every screen, in both languages'() {
    const tab = await chrome.tab({ width: 320, height: 568 });
    for (const [width, height] of [[320, 568], [375, 667], [430, 932], [667, 375], [768, 1024], [820, 1180], [1024, 768], [1440, 900], [2200, 1100]] as const) for (const path of ['', 'pt/', 'pt/#canaa-dos-carajas/rio-de-janeiro']) {
      await tab.resize({ width, height }); await tab.open('about:blank'); await tab.open(url + path); await pause(180);
      const wide = await tab.run<number>('document.documentElement.scrollWidth'); assert.ok(wide <= width, `${path} at ${width}: ${wide}`);
      const cut = await tab.run<string[]>(`[...document.querySelectorAll('button,.city b,.pane time,.bird,h1')].filter((e) => e.checkVisibility() && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.className + ' ' + e.textContent)`); assert.deepEqual(cut, [], `${path} at ${width}`);
      const small = await tab.run<string[]>(`[...document.querySelectorAll('#home button, #home a')].filter((e) => e.checkVisibility()).filter((e) => { const r = e.getBoundingClientRect(); return r.height < 32 || r.width < 32; }).map((e) => e.textContent)`); assert.deepEqual(small, [], `too small at ${width}`);
    }
    clean(tab);
  },
  async 'a slow phone keeps its pace'() {
    const tab = await chrome.tab({ width: 390, height: 844, ratio: 3 });
    await tab.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await tab.open(url); await pause(3500);
    const gaps = await tab.run<number[]>(`new Promise((done) => { const gaps = []; let last = performance.now(); const step = (at) => { gaps.push(at - last); last = at; gaps.length < 300 ? requestAnimationFrame(step) : done(gaps.slice(5)); }; requestAnimationFrame(step); })`);
    gaps.sort((a, b) => a - b); const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    console.log(`   ${(1000 / mean).toFixed(0)} frames per second, 95% of them under ${gaps[Math.floor(gaps.length * 0.95)]!.toFixed(0)} ms (processor made 4 times slower)`); assert.ok(1000 / mean > 30); clean(tab);
  },
};
const wanted = Object.entries(CHECKS).filter(([name]) => name.includes(process.argv[2] ?? '')), speed = 'a slow phone keeps its pace';
let failed = 0;
const go = async ([name, check]: [string, () => Promise<void>]): Promise<void> => { try { await check(); console.log(`ok ${name}`); } catch (error) { failed++; console.log(`NOT OK ${name}\n   ${String((error as Error).stack).slice(0, 900)}`); } };
await Promise.all(wanted.filter(([name]) => name !== speed).map(go));
// The measure of speed runs alone, or it would measure the others.
await Promise.all(wanted.filter(([name]) => name === speed).map(go));
await chrome.close(); await close();
console.log(`${wanted.length - failed} of ${wanted.length}`); process.exit(failed ? 1 : 0);
