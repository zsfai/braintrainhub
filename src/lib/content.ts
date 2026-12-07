import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/types';
import { t } from '../i18n';

export type ContentKind = 'principles' | 'methods' | 'plans' | 'guides' | 'glossary' | 'blog';

const LOCALIZED_PREFIXES = new Set(['en', 'es', 'ja', 'ko', 'ru']);

export function entryLocale(id: string): Locale {
  const [maybe] = id.split('/');
  if (LOCALIZED_PREFIXES.has(maybe)) return maybe as Locale;
  return 'zh';
}

export function entrySlug(id: string): string {
  const parts = id.split('/');
  if (parts.length === 2 && LOCALIZED_PREFIXES.has(parts[0])) return parts[1];
  return id;
}

export function contentEntryId(slug: string, locale: Locale): string {
  return locale === 'zh' ? slug : `${locale}/${slug}`;
}

export async function getSorted(kind: ContentKind, locale: Locale = 'zh') {
  const entries = await getCollection(kind);
  return entries.filter((e) => entryLocale(e.id) === locale).sort((a, b) => a.data.order - b.data.order);
}

export async function getBySlug(kind: ContentKind, slug: string, locale: Locale = 'zh') {
  const id = contentEntryId(slug, locale);
  const entries = await getCollection(kind);
  return entries.find((entry) => entry.id === id);
}

export function levelLabel(level: string, locale: Locale = 'zh') {
  const ui = t(locale);
  if (level === 'beginner') return ui.level.beginner;
  if (level === 'intermediate') return ui.level.intermediate;
  return ui.level.advanced;
}

export function kindLabel(kind: ContentKind, locale: Locale = 'zh') {
  const ui = t(locale);
  if (kind === 'principles') return ui.kindPrinciples;
  if (kind === 'methods') return ui.kindMethods;
  if (kind === 'plans') return ui.kindPlans;
  if (kind === 'guides') return ui.kindGuides;
  if (kind === 'blog') return ui.kindBlog;
  return ui.kindGlossary;
}

export function kindPath(kind: ContentKind, locale: Locale = 'zh') {
  const base = `/${kind}/`;
  if (locale === 'zh') return base;
  return `/${locale}${base}`;
}

export type AnyEntry =
  | CollectionEntry<'principles'>
  | CollectionEntry<'methods'>
  | CollectionEntry<'plans'>
  | CollectionEntry<'guides'>
  | CollectionEntry<'glossary'>
  | CollectionEntry<'blog'>;

export async function resolveRelated(kind: ContentKind, related: string[], locale: Locale = 'zh') {
  if (!related.length) return [] as AnyEntry[];
  const entries = await getCollection(kind);
  return related
    .map((slug) => entries.find((entry) => entry.id === contentEntryId(slug, locale)))
    .filter((entry): entry is AnyEntry => Boolean(entry));
}

/** Cross-collection related: "guides:nback-guide" or plain same-collection slug. */
export async function resolveRelatedRefs(
  kind: ContentKind,
  related: string[],
  locale: Locale = 'zh',
): Promise<{ title: string; href: string }[]> {
  const out: { title: string; href: string }[] = [];
  for (const ref of related) {
    if (ref.includes(':')) {
      const [rawKind, slug] = ref.split(':');
      if (!rawKind || !slug) continue;
      const targetKind = rawKind as ContentKind;
      if (!['principles', 'methods', 'plans', 'guides', 'glossary', 'blog'].includes(targetKind)) continue;
      const entry = await getBySlug(targetKind, slug, locale);
      if (!entry) continue;
      out.push({
        title: entry.data.title,
        href: `${kindPath(targetKind, locale)}${slug}/`,
      });
      continue;
    }
    const entry = await getBySlug(kind, ref, locale);
    if (entry) {
      out.push({
        title: entry.data.title,
        href: `${kindPath(kind, locale)}${ref}/`,
      });
    }
  }
  return out;
}
