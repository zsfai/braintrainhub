import type { Locale } from '../i18n/types';
import { localeHreflang } from '../i18n';

export type FaqItem = { question: string; answer: string };

export function schemaInLanguage(locale: Locale): string {
  return localeHreflang(locale);
}

export function faqPageSchema(url: string, items: FaqItem[], locale: Locale) {
  const inLanguage = schemaInLanguage(locale);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    inLanguage,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

const GLOSSARY_SAME_AS: Record<string, string> = {
  'attention-systems': 'https://en.wikipedia.org/wiki/Attention',
  'cognitive-load': 'https://en.wikipedia.org/wiki/Cognitive_load',
  'dual-n-back': 'https://en.wikipedia.org/wiki/N-back',
  'inhibitory-control': 'https://en.wikipedia.org/wiki/Inhibitory_control',
  neuroplasticity: 'https://en.wikipedia.org/wiki/Neuroplasticity',
  sudoku: 'https://en.wikipedia.org/wiki/Sudoku',
  'working-memory': 'https://en.wikipedia.org/wiki/Working_memory',
};

export function definedTermSchema(opts: {
  slug: string;
  name: string;
  description: string;
  url: string;
  termSetUrl: string;
  termSetName: string;
  locale: Locale;
}) {
  const sameAs = GLOSSARY_SAME_AS[opts.slug];
  return {
    '@type': 'DefinedTerm',
    '@id': `${opts.url}#term`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    termCode: opts.slug,
    inLanguage: schemaInLanguage(opts.locale),
    ...(sameAs ? { sameAs } : {}),
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      '@id': `${opts.termSetUrl}#termset`,
      name: opts.termSetName,
      url: opts.termSetUrl,
    },
  };
}

export function definedTermSetSchema(opts: {
  url: string;
  name: string;
  description: string;
  terms: { name: string; url: string }[];
  locale: Locale;
}) {
  return {
    '@type': 'DefinedTermSet',
    '@id': `${opts.url}#termset`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    inLanguage: schemaInLanguage(opts.locale),
    hasDefinedTerm: opts.terms.map((term) => ({
      '@type': 'DefinedTerm',
      '@id': `${term.url}#term`,
      name: term.name,
      url: term.url,
    })),
  };
}

export function collectionPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  items: { name: string; url: string }[];
  locale: Locale;
}) {
  const inLanguage = schemaInLanguage(opts.locale);
  return {
    '@type': 'CollectionPage',
    '@id': `${opts.url}#collection`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    inLanguage,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}

export function howToSchema(opts: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  locale: Locale;
  url?: string;
}) {
  const inLanguage = schemaInLanguage(opts.locale);
  return {
    '@type': 'HowTo',
    '@id': opts.url ? `${opts.url}#howto` : undefined,
    name: opts.name,
    description: opts.description,
    inLanguage,
    step: opts.steps.map((step) => ({
      '@type': 'HowToStep',
      name: step.name,
      text: step.text,
    })),
  };
}
