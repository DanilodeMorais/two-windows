/** Looks at the paintings without the page:  node tools/study.ts out.jpg '[{"w":520,"h":700,"here":[lat,lon],"there":[lat,lon],"time":"..."}]' */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { openChrome } from '../tests/e2e/lib/chrome.ts';
const ROOT = resolve(import.meta.dirname, '..'), [out = 'study.jpg', list = '[]'] = process.argv.slice(2);
const { outputFiles } = await build({ stdin: { contents: `import{Painter}from'./src/paint/painter.ts';import{lightAt}from'./src/sky/light.ts';import{visit}from'./src/paint/bird.ts';globalThis.study=(list)=>{for(const s of list){const c=document.createElement('canvas');c.style.cssText='display:inline-block;margin:0 6px 6px 0;width:'+s.w+'px';document.body.append(c);const p=new Painter(c);const k=s.ratio??1;p.resize(s.w*k,s.h*k);const light=lightAt({lat:s.here[0],lon:s.here[1]},{lat:s.there[0],lon:s.there[1]},Date.parse(s.time));const t=performance.now();p.paint({seed:s.seed??3,water:s.water??true,hills:s.hills??.6,wall:s.wall??[.86,.70,.52],wood:s.wood??[.30,.50,.62],cloth:s.cloth??[.86,.28,.42],hand:1},{light,clock:s.clock??10,reveal:s.reveal??1,awake:s.awake??.5});const wait=()=>p.gl.readPixels(0,0,1,1,p.gl.RGBA,p.gl.UNSIGNED_BYTE,new Uint8Array(4));wait();const room={seed:3,water:true,hills:.6,wall:[.86,.70,.52],wood:[.30,.50,.62],cloth:[.86,.28,.42],hand:1};const t1=performance.now();for(let i=0;i<10;i++){p.paint(room,{light,clock:i,reveal:1,awake:.5});p.show();wait()}globalThis.gpu=(performance.now()-t1)/10;const day=Math.max(0,Math.min(1,(light.roomAlt+7)/16)),th=Math.max(0,Math.min(1,(light.sunAlt+8)/18)),L=Math.max(day,th);p.show(s.bird===undefined?[]:visit({seconds:s.bird,side:0,opening:p.opening,aspect:p.aspect,light:[.62+.45*L,.52+.53*L,.52+.5*L],far:light.sky[2],paper:s.note?6.2:null}).dabs);console.log(JSON.stringify({time:s.time,sunAlt:+light.sunAlt.toFixed(1),room:+light.roomAlt.toFixed(1),sun:light.sun.map(v=>+v.toFixed(2)),moon:light.moon.map(v=>+v.toFixed(2)),stars:light.stars.length,paintMs:+gpu.toFixed(1)}))}}`, resolveDir: ROOT }, bundle: true, write: false, format: 'iife' });
const chrome = await openChrome(), all = JSON.parse(list) as { w: number; h: number }[];
const wide = Math.min(1600, all.reduce((sum, { w }) => sum + w + 10, 20));
const tab = await chrome.tab({ width: wide, height: Number(process.env['HEIGHT'] ?? 720), ratio: 1 });
try {
  await tab.run(`document.body.style.cssText='margin:6px;background:#222;font-size:0';globalThis.logs=[];console.log=(t)=>logs.push(t);1`);
  await tab.run(outputFiles[0]!.text + ';1');
  await tab.run(`study(${list});1`);
  console.log((await tab.run<string[]>('logs')).join('\n'));
  await writeFile(out, await tab.picture({ quality: 88 }));
} finally { if (tab.errors.length) console.log(tab.errors.join('\n').slice(0, 3000)); await chrome.close(); }
