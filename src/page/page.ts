/** The whole page as HTML. Without JavaScript it is still a page: one picture and how it works. */
import type { Words } from '../words/shape.ts';
import { CODE, PORTFOLIO, SITE } from './links.ts';
export interface Files { /** From this page to the root of the site: `./` or `../`. */ readonly up: string; readonly css: string; readonly cssHash: string; readonly noScriptCss: string; readonly script: string; readonly fonts: readonly string[]; readonly icon: string; readonly share: string; readonly picture: string }
const escape = (text: string): string => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const items = (texts: readonly string[]): string => texts.map((text) => `<li>${escape(text)}</li>`).join('');

export function pageOf(words: Words, files: Files): string {
  const { below, letter, pick } = words, pt = words.lang === 'pt', here = `${SITE}${pt ? 'pt/' : ''}`, there = pt ? '../' : 'pt/';
  const policy = `default-src 'none'; script-src 'self'; style-src 'self' '${files.cssHash}'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'`;
  const pane = (n: number): string => `<figure class="pane" data-pane="${n}"><canvas role="img"></canvas><figcaption><button type="button" class="city"><b></b></button> <time></time> <span class="sky"></span></figcaption></figure>`;
  return `<!doctype html>
<html lang="${words.locale}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escape(words.title)}</title>
<meta name="description" content="${escape(words.description)}">
<meta name="author" content="Danilo de Morais">
<meta name="theme-color" content="#161d36">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="pt-BR" href="${SITE}pt/">
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:url" content="${here}">
<meta property="og:title" content="${escape(words.title)}">
<meta property="og:description" content="${escape(words.description)}">
<meta property="og:locale" content="${words.locale.replace('-', '_')}">
<meta property="og:image" content="${SITE}${files.share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(words.picture)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${files.up}${files.icon}" type="image/svg+xml">
${files.fonts.map((font) => `<link rel="preload" href="${files.up}${font}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<style>${files.css}</style>
<noscript><link rel="stylesheet" href="${files.up}${files.noScriptCss}"></noscript>
<script type="module" src="${files.up}${files.script}"></script>
</head>
<body>
<a class="skip" href="#how">${escape(words.skip)}</a>
<main>
<div id="home">
<header><h1>${escape(words.title)}</h1><p>${escape(words.tagline)}</p><a class="other" href="${there}" hreflang="${words.other.lang}" lang="${words.other.lang}" aria-label="${escape(words.other.full)}">${escape(words.other.label)}</a></header>
<div class="flat" hidden><img src="${files.up}${files.picture}" width="1200" height="630" alt="${escape(words.picture)}"><p class="why">${escape(words.plain)}</p><noscript><p>${escape(words.without)}</p></noscript></div>
<div class="panes">${pane(0)}${pane(1)}<section class="code" hidden><div class="qr" role="img" aria-label="${escape(words.code.picture)}"></div><div><h2>${escape(words.code.title)}</h2><p></p><button type="button" class="plain back">${escape(words.code.back)}</button></div></section></div>
<section class="desk">
<p class="bird"></p>
<div class="acts"><button type="button" class="go read" hidden>${escape(words.paper.read)}</button><button type="button" class="go send">${escape(words.send)}</button><button type="button" class="plain phone">${escape(words.phone)}</button><button type="button" class="plain both" hidden>${escape(words.both)}</button><button type="button" class="plain now" hidden>${escape(words.now)}</button></div>
<div class="day"><div class="names" aria-hidden="true"><span></span><span></span></div><div class="lanes"><i></i><i></i><div class="good" aria-hidden="true"></div><input type="range" min="0" max="1430" step="10" aria-label="${escape(words.day.label)}"><u aria-hidden="true"></u></div></div>
<p class="call"></p>
</section>
</div>
<article id="how">
<section class="lead"><h2 tabindex="-1">${escape(below.how)}</h2><ol>${items(below.steps)}</ol></section>
<section><h2>${escape(below.real)}</h2><ul>${items(below.realList)}</ul></section>
<section><h2>${escape(below.made)}</h2><ul>${items(below.madeList)}</ul></section>
<section><h2>${escape(below.limits)}</h2><ul>${items(below.limitList)}</ul><p class="clock"></p></section>
<footer><p>${escape(below.author)}</p><p><a href="${CODE}">${escape(below.code)}</a> <a href="${pt ? `${PORTFOLIO}pt/` : PORTFOLIO}">${escape(below.portfolio)}</a> <a href="${files.up}LICENSES.txt">${escape(below.licences)}</a> <a href="${there}" hreflang="${words.other.lang}" lang="${words.other.lang}">${escape(words.other.full)}</a></p></footer>
</article>
</main>
<dialog id="pick" aria-labelledby="pick-title"><form method="dialog"><h2 id="pick-title">${escape(pick.room)}</h2><label for="find">${escape(pick.find)}</label><input id="find" type="text" autocomplete="off" spellcheck="false"><ul></ul><p class="none" role="status" hidden>${escape(pick.none)}</p><button type="button" class="plain close">${escape(pick.close)}</button></form></dialog>
<dialog id="letter" aria-labelledby="letter-title"><form method="dialog"><h2 id="letter-title"></h2><label for="note">${escape(letter.note)}</label><textarea id="note" rows="3" aria-describedby="left privacy"></textarea><p id="left"></p><output class="link"></output><div class="acts"><button type="button" class="go share">${escape(letter.share)}</button><button type="button" class="go copy">${escape(letter.copy)}</button><button type="button" class="plain close">${escape(pick.close)}</button></div><p class="done" role="status"></p><p id="privacy">${escape(letter.privacy)}</p></form></dialog>
<dialog id="paper" aria-labelledby="paper-from"><p class="text"></p><p id="paper-from"></p><button type="button" class="plain close">${escape(words.paper.close)}</button></dialog>
</body>
</html>
`;
}
