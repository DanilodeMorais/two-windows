/** A small client for the Chrome DevTools Protocol: enough to open pages, press things and look at them. No dependencies. */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env['CHROME'] ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const pause = (ms: number): Promise<void> => new Promise((done) => setTimeout(done, ms));

export interface Screen { readonly width: number; readonly height: number; readonly ratio?: number }
export interface TabOptions extends Partial<Screen> { readonly reducedMotion?: boolean }

export interface Tab {
  /** Uncaught exceptions, console errors and warnings, blocked or failed requests. */
  readonly errors: string[];
  send(method: string, params?: object): Promise<Record<string, unknown>>;
  /** Runs an expression in the page and returns its value. Throws what the page throws. */
  run<T = unknown>(expression: string): Promise<T>;
  resize(screen: Screen): Promise<void>;
  open(url: string): Promise<void>;
  /** Waits until the expression is true, or fails saying what it was waiting for. */
  until(expression: string, what?: string, limit?: number): Promise<void>;
  /** Brings an element to the middle of the screen and presses it with a real mouse event. */
  click(selector: string): Promise<void>;
  clickAt(x: number, y: number): Promise<void>;
  /** A finger that presses, moves through the points and leaves. */
  touch(points: readonly (readonly [number, number])[], pace?: number): Promise<void>;
  /** The same with a mouse. */
  drag(points: readonly (readonly [number, number])[], pace?: number): Promise<void>;
  type(text: string): Promise<void>;
  key(key: string, modifiers?: number): Promise<void>;
  picture(options?: { readonly quality?: number }): Promise<Buffer>;
  close(): Promise<void>;
}

export interface Chrome {
  tab(options?: TabOptions): Promise<Tab>;
  close(): Promise<void>;
}

const KEYS: Readonly<Record<string, readonly [code: string, number: number, text?: string]>> = {
  Tab: ['Tab', 9], Enter: ['Enter', 13, '\r'], ' ': ['Space', 32, ' '], Escape: ['Escape', 27],
  ArrowLeft: ['ArrowLeft', 37], ArrowUp: ['ArrowUp', 38], ArrowRight: ['ArrowRight', 39], ArrowDown: ['ArrowDown', 40], Home: ['Home', 36], End: ['End', 35],
};

/** A browser that stops answering fails the check. It must never hang the whole run. */
const PATIENCE = 30_000;

export async function openChrome(...flags: readonly string[]): Promise<Chrome> {
  const profile = mkdtempSync(join(tmpdir(), 'windows-'));
  const chrome = spawn(CHROME, ['--headless=new', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--use-angle=metal', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', ...flags, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  // Also when a mistake in a check ends this process before anybody closes the browser.
  process.once('exit', () => chrome.kill());
  const endpoint = await new Promise<string>((done, fail) => {
    chrome.stderr.on('data', (data: Buffer) => { const [found] = /ws:\/\/\S+/.exec(data.toString()) ?? []; if (found) done(found); });
    chrome.on('exit', () => fail(new Error('Chrome did not start')));
  });
  const { host } = new URL(endpoint);
  return {
    async tab(options = {}) {
      const id = await openWindow(endpoint);
      return openTab(`ws://${host}/devtools/page/${id}`, options, async () => { await fetch(`http://${host}/json/close/${id}`); });
    },
    async close() {
      if (chrome.exitCode === null && chrome.signalCode === null) {
        const gone = new Promise((done) => chrome.once('exit', done));
        chrome.kill();
        const force = setTimeout(() => chrome.kill('SIGKILL'), 5000);
        await gone;
        clearTimeout(force);
      }
      // A helper that outlives the browser holds the other end, and that alone would keep this process running.
      chrome.stderr.destroy();
      // Its helper processes outlive it for a moment and still write to the profile.
      for (let attempt = 0; attempt < 20; attempt++) {
        try { return rmSync(profile, { recursive: true, force: true }); } catch { await pause(150); }
      }
    },
  };
}

/** A window for each one: only the front tab of a window is visible, and hidden pages neither draw nor keep time. */
async function openWindow(endpoint: string): Promise<string> {
  const socket = new WebSocket(endpoint);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  const reply = new Promise<string>((done) => { socket.onmessage = ({ data }) => done((JSON.parse(String(data)) as { result: { targetId: string } }).result.targetId); });
  socket.send(JSON.stringify({ id: 1, method: 'Target.createTarget', params: { url: 'about:blank', newWindow: true } }));
  const id = await reply;
  socket.close();
  return id;
}

interface Reply { readonly id?: number; readonly method?: string; readonly result?: Record<string, unknown>; readonly error?: { readonly message: string }; readonly params?: Record<string, unknown> }
interface Details { readonly text?: string; readonly exception?: { readonly description?: string } }

async function openTab(address: string, { width = 1440, height = 900, ratio = 1, reducedMotion = false }: TabOptions, closeTarget: () => Promise<void>): Promise<Tab> {
  const socket = new WebSocket(address);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  const waiting = new Map<number, (reply: Reply) => void>();
  const errors: string[] = [];
  let next = 0;

  socket.onmessage = ({ data }) => {
    const reply = JSON.parse(String(data)) as Reply;
    if (reply.id !== undefined) { waiting.get(reply.id)?.(reply); waiting.delete(reply.id); } else if (reply.params) note(reply.method, reply.params);
  };
  function note(method: string | undefined, params: Record<string, unknown>): void {
    if (method === 'Runtime.exceptionThrown') errors.push(explain(params['exceptionDetails'] as Details));
    else if (method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(String(params['type']))) errors.push((params['args'] as { value?: unknown; description?: string }[]).map(({ value, description }) => value ?? description).join(' '));
    else if (method === 'Log.entryAdded') {
      const { level, text, url = '' } = params['entry'] as { level: string; text: string; url?: string };
      if (level === 'error' || level === 'warning') errors.push(`${text} ${url}`);
    }
  }
  const explain = ({ exception, text }: Details): string => exception?.description ?? text ?? 'unknown exception';

  const send = (method: string, params: object = {}): Promise<Record<string, unknown>> => new Promise((done, fail) => {
    const id = ++next;
    const timer = setTimeout(() => fail(new Error(`${method} got no answer in ${PATIENCE / 1000} s`)), PATIENCE);
    waiting.set(id, ({ error, result = {} }) => {
      clearTimeout(timer);
      if (error) fail(new Error(`${method}: ${error.message}`));
      else done(result);
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
  async function run<T>(expression: string): Promise<T> {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (exceptionDetails) throw new Error(`${explain(exceptionDetails as Details)}\n  in the page: ${expression.slice(0, 200)}`);
    return (result as { value: T }).value;
  }
  const resize = async ({ width: w, height: h, ratio: r = 1 }: Screen): Promise<void> => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: r, mobile: w < 700 });
    await send('Emulation.setTouchEmulationEnabled', { enabled: w < 700 });
  };
  async function until(expression: string, what = expression, limit = 8000): Promise<void> {
    const end = Date.now() + limit;
    while (!(await run<boolean>(`Boolean(${expression})`))) {
      if (Date.now() > end) throw new Error(`Waited ${limit / 1000} s for: ${what}`);
      await pause(50);
    }
  }
  async function clickAt(x: number, y: number): Promise<void> {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  }

  for (const domain of ['Page', 'Runtime', 'Log']) await send(`${domain}.enable`);
  await resize({ width, height, ratio });
  if (reducedMotion) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

  return {
    errors, send, run, resize, until, clickAt,
    async open(url) {
      await send('Page.navigate', { url });
      await until(`location.href.startsWith(${JSON.stringify(url.split('#')[0])}) && document.readyState === 'complete'`, `${url} to load`);
    },
    async click(selector) {
      const [x, y, reached] = await run<[number, number, string]>(`(async () => {
        const element = document.querySelector(${JSON.stringify(selector)});
        if (!element) throw new Error('No element matches ' + ${JSON.stringify(selector)});
        element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const box = element.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
        const top = document.elementFromPoint(x, y);
        return [x, y, element.contains(top) || top?.contains(element) ? '' : (top?.outerHTML.slice(0, 120) ?? 'nothing')];
      })()`);
      if (reached) throw new Error(`${selector} is covered by ${reached}`);
      await clickAt(x, y);
    },
    async touch(points, pace = 8) {
      const at = ([x, y]: readonly [number, number]): object => ({ touchPoints: [{ x, y, id: 1 }] });
      await send('Input.dispatchTouchEvent', { type: 'touchStart', ...at(points[0]!) });
      for (const point of points.slice(1)) { await send('Input.dispatchTouchEvent', { type: 'touchMove', ...at(point) }); await pause(pace); }
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    },
    async drag(points, pace = 8) {
      const [x, y] = points[0]!;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
      for (const [px, py] of points.slice(1)) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: px, y: py, button: 'left', buttons: 1 }); await pause(pace); }
      const [lx, ly] = points.at(-1)!;
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: lx, y: ly, button: 'left', clickCount: 1 });
    },
    async type(text) { await send('Input.insertText', { text }); },
    async key(key, modifiers = 0) {
      const [code, number, text] = KEYS[key] ?? [key, 0, key];
      await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key, code, windowsVirtualKeyCode: number, modifiers, ...(text ? { text } : {}) });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: number, modifiers });
    },
    async picture({ quality } = {}) {
      const { data } = await send('Page.captureScreenshot', quality ? { format: 'jpeg', quality } : { format: 'png' });
      return Buffer.from(String(data), 'base64');
    },
    async close() {
      socket.close();
      await closeTarget();
    },
  };
}
