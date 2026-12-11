// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://braintrainlab.com';
const PREFIXED = ['en', 'es', 'ja', 'ko', 'ru'];

/** URL → ISO date from content frontmatter `updated`, for sitemap lastmod. */
function contentLastmod() {
  const map = new Map();
  const root = './src/content';
  for (const kind of readdirSync(root)) {
    const dir = join(root, kind);
    if (!statSync(dir).isDirectory()) continue;
    const walk = (d, locale) => {
      for (const name of readdirSync(d)) {
        const p = join(d, name);
        if (statSync(p).isDirectory()) {
          if (PREFIXED.includes(name)) walk(p, name);
          continue;
        }
        if (!name.endsWith('.md')) continue;
        const m = readFileSync(p, 'utf8').match(/^updated:\s*["']?(\d{4}-\d{2}-\d{2})/m);
        if (!m) continue;
        const prefix = locale ? `/${locale}` : '';
        map.set(`${SITE}${prefix}/${kind}/${name.replace(/\.md$/, '')}/`, m[1]);
      }
    };
    walk(dir, null);
  }
  return map;
}

const LASTMOD = contentLastmod();

/**
 * Map a localized URL to its zh (x-default) counterpart.
 * /en/tools/ → /tools/; /ja/ → /; Chinese URLs stay as-is.
 */
function toZhDefaultUrl(url) {
  const path = url.replace(SITE, '') || '/';
  const stripped = path.replace(/^\/(en|es|ja|ko|ru)(?=\/|$)/, '') || '/';
  return `${SITE}${stripped.endsWith('/') || stripped.includes('.') ? stripped : `${stripped}/`}`;
}

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'zh',
        locales: {
          zh: 'zh-CN',
          en: 'en',
          es: 'es',
          ja: 'ja',
          ko: 'ko',
          ru: 'ru',
        },
      },
      filter: (page) => !page.includes('404'),
      serialize(item) {
        const links = [...(item.links ?? [])];
        const xDefault = toZhDefaultUrl(item.url);
        if (!links.some((l) => l.lang === 'x-default')) {
          links.push({ url: xDefault, lang: 'x-default' });
        }

        let next = { ...item, links };
        const lastmod = LASTMOD.get(item.url);
        if (lastmod) next.lastmod = lastmod;

        if (item.url === `${SITE}/`) {
          next = { ...next, priority: 1.0, changefreq: 'daily' };
        } else if (item.url.includes('/faq/')) {
          next = { ...next, priority: 0.75 };
        } else if (item.url.includes('/tools/')) {
          next = { ...next, priority: 0.9, changefreq: 'weekly' };
        } else if (
          item.url.includes('/principles/') ||
          item.url.includes('/methods/') ||
          item.url.includes('/plans/') ||
          item.url.includes('/guides/') ||
          item.url.includes('/glossary/')
        ) {
          next = { ...next, priority: 0.8 };
        }
        return next;
      },
    }),
  ],
});
