// Writes a static copy of the privacy policy into the build output.
//
// GitHub Pages has no server side routing. Without this, /privacy is only
// reachable through dist/404.html (the SPA fallback), which answers with HTTP 404.
// Google's OAuth brand check needs a privacy policy URL that returns 200 with
// the policy text in the HTML, so we write:
//   dist/privacy/index.html  (served at /privacy/ ; /privacy redirects there)
//   dist/privacy.html        (GitHub Pages serves this at /privacy with 200)
// Both are the normal app shell with the policy already inside #root, so the
// text is readable without JavaScript and React takes over once it loads.
//
// Run after `vite build`. Markup mirrors src/pages/Privacy.tsx.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PRIVACY_DESCRIPTION,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
  splitLinks,
} from '../src/content/privacyPolicy.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const URL_PATH = 'https://driverwatch.tech/privacy';
const PAGE_TITLE = `${PRIVACY_TITLE} | DriverWatch`;

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const rich = (text) =>
  splitLinks(text)
    .map((seg) => {
      if (!seg.href) return esc(seg.text);
      const ext = seg.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${esc(seg.href)}"${ext}>${esc(seg.text)}</a>`;
    })
    .join('');

const block = (b) => {
  if (b.type === 'h3') return `<h3>${rich(b.text)}</h3>`;
  if (b.type === 'list') return `<ul>${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`;
  return `<p>${rich(b.text)}</p>`;
};

const body = `<div class="page"><main class="legal">
<header class="legal__head"><div class="container">
<h1 class="legal__title">${esc(PRIVACY_TITLE)}</h1>
<p class="legal__updated">Last updated ${esc(PRIVACY_UPDATED)}</p>
</div></header>
<div class="container legal__layout">
<nav class="legal__toc" aria-label="On this page"><p class="legal__toc-head">On this page</p><ul>
${PRIVACY_SECTIONS.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join('\n')}
</ul></nav>
<article class="legal__body">
${PRIVACY_INTRO.map((t) => `<p class="legal__intro">${rich(t)}</p>`).join('\n')}
${PRIVACY_SECTIONS.map(
  (s) => `<section id="${esc(s.id)}" class="legal__section"><h2>${esc(s.title)}</h2>${s.blocks.map(block).join('')}</section>`,
).join('\n')}
</article>
</div>
</main></div>`;

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-privacy: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
}

let html = readFileSync(join(dist, 'index.html'), 'utf8');
const t = esc(PAGE_TITLE);
const d = esc(PRIVACY_DESCRIPTION);
html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, '<title>');
html = replaceOnce(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${d}" />`, 'meta description');
html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${URL_PATH}" />`, 'canonical link');
html = html
  .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${t}" />`)
  .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${d}" />`)
  .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${URL_PATH}" />`)
  .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${t}" />`)
  .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${d}" />`);
html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, '<div id="root"></div>');

mkdirSync(join(dist, 'privacy'), { recursive: true });
writeFileSync(join(dist, 'privacy', 'index.html'), html);
writeFileSync(join(dist, 'privacy.html'), html);
console.log('prerender-privacy: wrote dist/privacy/index.html and dist/privacy.html');
