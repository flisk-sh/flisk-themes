#!/usr/bin/env node
// Builds the design system as one static page, from README.md, tokens.json, components/ and icons/ beside this file.
//   node docs/design/build.mjs <folder>
// The page is published at pages.flisk.si/@flisk-sh/design/ on every merge (docs/adr/0004). No dependencies.
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const read = (f) => readFileSync(join(here, f), 'utf8');
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const REPO = 'https://github.com/flisk-sh/flisk-themes/blob/main/docs/design/';

/** tokens.json as CSS. A colour written as "{ink}" is another token. */
export function tokensCss(t) {
  const [first, ...rest] = t.color.themes.map((x) => x.id);
  const perTheme = [...t.color.tokens, ...t.shadow.tokens];
  const value = (v) => v.replace(/^\{(.+)\}$/, 'var(--$1)');
  const block = (theme) => perTheme.map((x) => [x.name, typeof x.value === 'string' ? (theme === first ? x.value : null) : x.value[theme]])
    .filter(([, v]) => v).map(([n, v]) => `--${n}:${value(v)}`).join(';');
  const plain = [...t.spacing.tokens, ...t.radius.tokens].map((x) => `--${x.name}:${x.value}`).concat(Object.entries(t.type.families).map(([k, v]) => `--font-${k}:${v}`));
  return [`:root,[data-theme="${first}"]{${block(first)}}`, ...rest.map((id) => `[data-theme="${id}"]{${block(id)}}`), `:root{${plain.join(';')}}`].join('\n');
}

const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, to) => `<a href="${/^https?:/.test(to) ? to : new URL(to, REPO)}">${text}</a>`)
  .replace(/(^|[\s>])(https:\/\/[^\s<]+[^\s<.,)])/g, '$1<a href="$2">$2</a>');
/** The part of Markdown that README.md uses: headings, paragraphs, lists and tables. */
export function markdown(text) {
  return text.trim().split(/\n{2,}/).map((part) => {
    const lines = part.split('\n');
    const heading = /^(#{1,3}) (.*)$/.exec(lines[0]);
    if (heading) return `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>${lines.length > 1 ? markdown(lines.slice(1).join('\n')) : ''}`;
    if (lines[0].startsWith('- ')) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^- /, ''))}</li>`).join('')}</ul>`;
    if (lines[0].startsWith('|')) {
      const [head, , ...rows] = lines.map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim())));
      return `<div class="scroll"><table><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
    }
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('\n');
}

export function page() {
  const t = JSON.parse(read('tokens.json'));
  const themes = t.color.themes;
  const [title, ...body] = read('README.md').split(/\n(?=## )/);
  const parts = readdirSync(join(here, 'components'), { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'Cover').map((d) => d.name);
  const preview = (name) => /<body>([\s\S]*)<\/body>/.exec(read(`components/${name}/preview.html`))[1].replaceAll('../../icons/', 'icons/').replaceAll('href="#"', 'href="#components"');
  const icons = readdirSync(join(here, 'icons')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
  const portals = readdirSync(join(here, 'portals')).filter((f) => f.endsWith('.jpg')).sort((a, b) => (String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0));
  const swatch = (x) => `<li><span class="sw" style="background:var(--${x.name})"></span><b>${x.name}</b>${themes.map(({ id }) => `<code>${esc(x.value[id] ?? '')}</code>`).join('')}<small>${esc(x.usage)}</small></li>`;
  const css = `${tokensCss(t)}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body.ds{padding:0}
.ds>header,.ds>main>section,.ds>footer{padding:2.5rem max(1.25rem,calc(50% - 37.5rem))}
.ds>header{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1.25rem;padding-block:1rem;font-size:.9375rem;position:sticky;top:0;z-index:2;background:var(--page);border-bottom:1px solid var(--line)}
.ds>header button{margin-left:auto;min-height:2.75rem;padding:0 1rem;border:0;border-radius:var(--radius-pill);background:var(--tint);color:var(--ink);font:560 .875rem var(--font-sans);cursor:pointer}
.ds h1{font-size:clamp(2.6rem,6.4vw,5.5rem);line-height:1}.ds>main>section>h2{font-size:clamp(1.75rem,3vw,2.5rem);line-height:1.1;margin-bottom:1.25rem}
.intro h1{margin-bottom:1rem}.intro p,.book p{max-width:44rem;margin:.75rem 0}.book h2{font-size:1.5rem;margin:2rem 0 .5rem}.book li{margin:.35rem 0;max-width:46rem}
.scroll{overflow-x:auto}table{border-collapse:collapse;font-size:.9375rem;margin:1rem 0}th,td{text-align:left;vertical-align:top;padding:.5rem 1rem .5rem 0;border-bottom:1px solid var(--line)}
code{font:400 .875em var(--font-mono);overflow-wrap:anywhere}.ds a:not([class]){color:var(--accent)}
.grid{display:grid;gap:1rem;padding:0;margin:0;list-style:none;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))}
.grid small{display:block;color:var(--soft);font-size:.875rem;line-height:1.35}.grid code{display:block;color:var(--soft)}.grid b{font-weight:600}
.sw{display:block;height:4rem;margin-bottom:.5rem;border-radius:var(--radius-md);box-shadow:inset 0 0 0 1px var(--line)}
.type p{margin:0 0 1.5rem;overflow-wrap:anywhere}.type small{display:block;color:var(--soft);font:400 .8125rem/1.5 var(--font-mono);letter-spacing:0}
.part{margin:0 0 2.5rem}.part h3{font-size:1.25rem}.part>p{max-width:44rem;margin:.5rem 0 1rem;color:var(--soft)}
.icons{grid-template-columns:repeat(auto-fill,minmax(6.5rem,1fr));text-align:center;font-size:.8125rem}.icons img{display:block;margin:0 auto .4rem}
.shots{grid-template-columns:repeat(auto-fill,minmax(min(30rem,100%),1fr))}.shots img{display:block;width:100%;height:auto;margin-bottom:.4rem;border-radius:var(--radius-md);box-shadow:0 0 0 1px var(--line)}
.box{background:var(--accent);height:1rem;max-width:100%}.corner{height:4rem;background:var(--tint);box-shadow:inset 0 0 0 1px var(--line);margin-bottom:.5rem}`;
  return { icons, css, html: `<!doctype html>
<html lang="en" data-theme="${themes[0].id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flisk design system</title>
<meta name="description" content="Colours, type, spacing, components and icons of every Flisk site.">
<link rel="icon" href="icons/flisk-cli.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=2">
<link rel="stylesheet" href="bundle.css">
<link rel="stylesheet" href="page.css">
</head>
<body class="ds">
<header><b>Flisk design</b><a href="#colours">Colours</a><a href="#type">Type</a><a href="#shape">Shape</a><a href="#components">Components</a><a href="#portals">Portals</a><a href="#icons">Icons</a><a href="${REPO}README.md">Source</a><button type="button" id="theme">Dark</button></header>
<main>
<section class="intro">${markdown(title)}</section>
<section id="colours"><h2>Colours</h2><ul class="grid">${t.color.tokens.map(swatch).join('')}</ul></section>
<section id="type" class="type"><h2>Type</h2>${t.type.groups.flatMap((g) => g.styles.map((s) => `<p style="font-family:var(--font-${g.family});font-size:min(${s.fontSize},14vw);line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${s.letterSpacing ?? 'normal'}">${esc(s.sample ?? s.usage)}<small>${s.name} · ${s.fontSize} / ${s.lineHeight} · ${s.fontWeight}</small></p>`)).join('')}</section>
<section id="shape"><h2>Shape</h2><ul class="grid">${t.radius.tokens.map((x) => `<li><span class="corner" style="display:block;border-radius:var(--${x.name})"></span><b>${x.name}</b><code>${x.value}</code><small>${esc(x.usage)}</small></li>`).join('')}</ul>
<ul class="grid" style="margin-top:2rem">${t.spacing.tokens.filter((x) => x.name !== 'content-max').map((x) => `<li><span class="box" style="display:block;width:${x.value}"></span><b>${x.name}</b><code>${x.value}</code><small>${esc(x.usage)}</small></li>`).join('')}</ul></section>
<section id="components"><h2>Components</h2>${parts.map((name) => `<div class="part"><h3>${name}</h3>${markdown(read(`components/${name}/README.md`))}<div class="show">${preview(name)}</div></div>`).join('')}</section>
<section id="portals"><h2>Portals</h2><div class="book">${markdown(read('portals/README.md'))}</div><ul class="grid shots">${portals.map((f) => `<li><a href="portals/${f}"><img src="portals/${f}" width="1280" height="800" alt="${f.slice(0, -4).replace('-', ', ')}" loading="lazy"></a>${f.slice(0, -4).replace('-', ', ')}</li>`).join('')}</ul></section>
<section id="icons"><h2>Icons</h2><p>Delivered by <a href="https://github.com/flisk-sh/flisk-emoji">flisk-emoji</a>, the only source of product icons.</p><ul class="grid icons">${icons.map((n) => `<li><img src="icons/${n}.svg" width="56" height="56" alt="" loading="lazy">${n}</li>`).join('')}</ul></section>
<section class="book">${markdown(body.join('\n'))}</section>
</main>
<script>
const root=document.documentElement,button=document.getElementById('theme'),themes=${JSON.stringify(themes.map((x) => x.id))};
const show=(dark)=>{root.dataset.theme=themes[dark?1:0];button.textContent=dark?'Light':'Dark';};
show(matchMedia('(prefers-color-scheme: dark)').matches);
button.onclick=()=>show(root.dataset.theme===themes[0]);
</script>
</body>
</html>
` };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2];
  if (!out) { console.error('usage: node docs/design/build.mjs <folder>'); process.exit(1); }
  const { html, css } = page();
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'index.html'), html);
  writeFileSync(join(out, 'page.css'), css);
  cpSync(join(here, 'components/bundle.css'), join(out, 'bundle.css'));
  cpSync(join(here, 'tokens.json'), join(out, 'tokens.json'));
  cpSync(join(here, 'icons'), join(out, 'icons'), { recursive: true });
  cpSync(join(here, 'portals'), join(out, 'portals'), { recursive: true, filter: (f) => !f.endsWith('.md') });
  console.log(`built in ${out}`);
}
