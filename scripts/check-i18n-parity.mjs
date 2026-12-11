// Fails the build when a locale is missing content or ships an abridged translation.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const CONTENT = 'src/content';
const LOCALES = ['en', 'es', 'ja', 'ko', 'ru'];
const REQUIRED_FIELDS = ['title', 'description', 'h1', 'directAnswer', 'category'];
// Minimum body length relative to zh (by characters). Latin/Cyrillic text runs longer than CJK.
const MIN_RATIO = { en: 1.3, es: 1.3, ru: 1.3, ja: 0.75, ko: 0.6 };

const errors = [];

function parse(file) {
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = m ? m[1] : '';
  const body = m ? m[2] : raw;
  const fields = new Set([...fm.matchAll(/^(\w+):/gm)].map((x) => x[1]));
  const h2 = (body.match(/^## /gm) || []).length;
  const chars = body.replace(/\s+/g, '').length;
  return { fields, h2, chars };
}

for (const kind of readdirSync(CONTENT)) {
  const dir = join(CONTENT, kind);
  if (!statSync(dir).isDirectory()) continue;
  const zhFiles = readdirSync(dir).filter((f) => f.endsWith('.md'));
  for (const file of zhFiles) {
    const zh = parse(join(dir, file));
    for (const locale of LOCALES) {
      const path = join(dir, locale, file);
      const label = `${kind}/${locale}/${file}`;
      if (!existsSync(path)) {
        errors.push(`${label}: missing`);
        continue;
      }
      const loc = parse(path);
      for (const field of REQUIRED_FIELDS) {
        if (zh.fields.has(field) && !loc.fields.has(field)) errors.push(`${label}: missing frontmatter "${field}"`);
      }
      if (loc.h2 < zh.h2) errors.push(`${label}: ${loc.h2} H2 sections, zh has ${zh.h2}`);
      const ratio = loc.chars / zh.chars;
      if (ratio < MIN_RATIO[locale]) {
        errors.push(`${label}: body is ${ratio.toFixed(2)}x zh length (min ${MIN_RATIO[locale]})`);
      }
    }
  }
}

const faq = readFileSync('src/i18n/faq.ts', 'utf8');
const faqCounts = {};
for (const block of faq.split(/^const (\w+): FaqItem\[\] = \[/m).slice(1).reduce((acc, cur, i, arr) => {
  if (i % 2 === 0) acc.push([cur, arr[i + 1]]);
  return acc;
}, [])) {
  faqCounts[block[0]] = (block[1].match(/question:/g) || []).length;
}
for (const locale of LOCALES) {
  if (faqCounts[locale] !== faqCounts.zh) errors.push(`faq.ts: ${locale} has ${faqCounts[locale]} questions, zh has ${faqCounts.zh}`);
}

if (errors.length) {
  console.error(`i18n parity check failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('i18n parity check passed');
