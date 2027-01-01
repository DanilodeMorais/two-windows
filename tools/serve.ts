/**
 * Serves docs/ under /two-windows/, as GitHub Pages will:  node tools/serve.ts [--port 4310] [--watch] [--lan]
 * With --lan, phones in the same network can open it too.
 * With --watch it builds again when a source changes. Reload the page to see it.
 */
import { spawn } from 'node:child_process';
import { watch } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(import.meta.dirname, '..');
export const BASE = '/two-windows/';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

export async function serve(port: number, host = '127.0.0.1'): Promise<{ readonly url: string; close(): Promise<void> }> {
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
    if (path === '/' || path === BASE.slice(0, -1)) return void response.writeHead(302, { location: BASE }).end();
    const inside = path.startsWith(BASE) ? normalize(path.slice(BASE.length - 1)) : '/404';
    const file = join(ROOT, 'docs', inside.endsWith('/') ? `${inside}index.html` : inside);
    const body = await readFile(file).catch(() => null);
    if (!body) return void response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
    const type = extname(file), squeeze = !/\.(woff2|jpg)$/.test(file) && request.headers['accept-encoding']?.includes('gzip');
    response.writeHead(200, { 'content-type': TYPES[type] ?? 'application/octet-stream', 'cache-control': 'no-cache', ...(squeeze ? { 'content-encoding': 'gzip' } : {}) }).end(squeeze ? gzipSync(body) : body);
  });
  await new Promise<void>((done) => server.listen(port, host, done));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}${BASE}`,
    close: () => new Promise((done) => { server.closeAllConnections(); server.close(() => done()); }),
  };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { port: { type: 'string', default: '4310' }, watch: { type: 'boolean', default: false }, lan: { type: 'boolean', default: false } } });
  const rebuild = (): Promise<void> => new Promise((done) => spawn(process.execPath, [join(ROOT, 'tools/build.ts')], { stdio: 'inherit' }).on('exit', () => done()));
  if (values.watch) {
    await rebuild();
    let timer: NodeJS.Timeout | undefined;
    for (const folder of ['src', 'tools']) watch(join(ROOT, folder), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(() => void rebuild(), 120); });
  }
  const { url } = await serve(Number(values.port), values.lan ? '0.0.0.0' : undefined);
  console.log(url);
  if (values.lan) for (const each of Object.values(networkInterfaces()).flat()) if (each?.family === 'IPv4' && !each.internal) console.log(url.replace('127.0.0.1', each.address));
}
