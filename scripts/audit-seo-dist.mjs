// Audits the built site in dist/ for title/description limits, H1s, canonicals, broken internal links and duplicate titles.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const SITE = 'https://braintrainlab.com';
const TITLE_MAX = 60;
const DESC_MIN = 40;
const DESC_MAX = 160;

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) files.push(p);
  }
})(DIST);

const toUrl = (file) => `/${relative(DIST, file).split(sep).join('/')}`.replace(/index\.html$/, '');
const urls = new Set(files.map(toUrl));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const errors = [];
const titles = new Map();

for (const file of files) {
  const url = toUrl(file);
  const html = readFileSync(file, 'utf8');
  const noindex = /name="robots" content="noindex/.test(html);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) errors.push(`${url}: missing <title>`);
  else if (title.length > TITLE_MAX) errors.push(`${url}: title ${title.length} chars > ${TITLE_MAX} — ${title}`);
  if (!desc) errors.push(`${url}: missing meta description`);
  else {
    const len = decode(desc).length;
    if (len > DESC_MAX) errors.push(`${url}: description ${len} chars > ${DESC_MAX}`);
    if (len < DESC_MIN && !noindex) errors.push(`${url}: description ${len} chars < ${DESC_MIN}`);
  }
  if (h1 !== 1) errors.push(`${url}: ${h1} <h1> elements`);
  if (!canonical?.startsWith(SITE)) errors.push(`${url}: missing or non-absolute canonical`);
  if (noindex && /<link rel="alternate" hreflang=/.test(html)) errors.push(`${url}: noindex page has hreflang alternates`);

  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  for (const [, href] of main.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (/\.(png|svg|txt|xml|css|js|webmanifest)$/.test(href)) continue;
    if (!urls.has(href) && !urls.has(`${href}/`)) errors.push(`${url}: broken internal link ${href}`);
  }

  if (!noindex && title) titles.set(title, [...(titles.get(title) ?? []), url]);
}

for (const [title, pages] of titles) {
  if (pages.length > 1) errors.push(`duplicate title "${title}": ${pages.join(', ')}`);
}

if (errors.length) {
  console.error(`SEO audit failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`SEO audit passed (${files.length} pages)`);
