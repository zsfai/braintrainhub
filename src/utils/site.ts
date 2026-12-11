export const SITE_URL = 'https://braintrainlab.com';
export const SITE_NAME = 'BrainTrainLab';
export const SITE_TAGLINE = '认知训练与专注力重建';
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const SITE_FAVICON = '/think.png';
export const SITE_FAVICON_SVG = '/favicon.svg';
export const THEME_COLOR = '#0F766E';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
/** Add real profile URLs when available; empty omits misleading links in JSON-LD. */
export const SAME_AS = [] as const;

/** Optional verification / analytics from env (PUBLIC_* available at build). */
export const GSC_VERIFICATION = import.meta.env.PUBLIC_GSC_VERIFICATION as string | undefined;
export const BING_VERIFICATION = import.meta.env.PUBLIC_BING_VERIFICATION as string | undefined;
export const BAIDU_VERIFICATION = import.meta.env.PUBLIC_BAIDU_VERIFICATION as string | undefined;
export const YANDEX_VERIFICATION = import.meta.env.PUBLIC_YANDEX_VERIFICATION as string | undefined;
export const NAVER_VERIFICATION = import.meta.env.PUBLIC_NAVER_VERIFICATION as string | undefined;
export const GA_MEASUREMENT_ID = import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined;
export const PLAUSIBLE_DOMAIN = import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN as string | undefined;

export type BreadcrumbItem = {
  name: string;
  path: string;
};

const KNOWS_ABOUT = [
  'Cognitive training',
  'Attention',
  'Working memory',
  'Executive function',
  'Focus and productivity',
  'Digital wellness',
] as const;

export function toIsoDate(date?: string): string | undefined {
  if (!date) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return `${date}T00:00:00.000Z`;
  return date;
}

export function organizationSchema(description: string, inLanguage: string) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description,
    inLanguage,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${SITE_FAVICON}`,
    },
    sameAs: [...SAME_AS],
    knowsAbout: [...KNOWS_ABOUT],
  };
}

export function aboutPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  inLanguage: string;
}) {
  return {
    '@type': 'AboutPage',
    '@id': `${opts.url}#about`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.inLanguage,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    mainEntity: { '@id': ORG_ID },
  };
}

export function websiteSchema(inLanguage: string, description: string) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage,
    description,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  inLanguage?: string;
  headline?: string;
  sources?: string[];
  reviewedBy?: string;
}) {
  const lang = opts.inLanguage ?? 'zh-CN';
  const published = toIsoDate(opts.datePublished);
  const modified = toIsoDate(opts.dateModified ?? opts.datePublished);
  return {
    '@type': 'Article',
    '@id': `${opts.url}#article`,
    headline: opts.headline ?? opts.title,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': opts.url },
    image: [
      {
        '@type': 'ImageObject',
        url: OG_IMAGE,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
      },
    ],
    inLanguage: lang,
    isAccessibleForFree: true,
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${SITE_FAVICON}`,
      },
    },
    ...(opts.reviewedBy
      ? {
          reviewedBy: {
            '@type': 'Organization',
            name: opts.reviewedBy,
          },
        }
      : {}),
    ...(opts.sources?.length
      ? {
          citation: opts.sources.map((s) => {
            const url = s.match(/https?:\/\/\S+/)?.[0];
            return { '@type': 'CreativeWork', name: s, ...(url ? { url } : {}) };
          }),
        }
      : {}),
    datePublished: published,
    dateModified: modified,
  };
}

export function speakableWebPage(opts: {
  url: string;
  name: string;
  description: string;
  cssSelector: string[];
  inLanguage: string;
}) {
  return {
    '@type': 'WebPage',
    '@id': opts.url,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.inLanguage,
    isPartOf: { '@id': WEBSITE_ID },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: opts.cssSelector,
    },
  };
}

export function webApplicationSchema(opts: {
  name: string;
  url: string;
  description: string;
  locale?: string;
}) {
  const lang = opts.locale ?? 'zh';
  const inLanguage = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en' : lang;
  const currency = lang === 'zh' ? 'CNY' : 'USD';
  return {
    '@type': 'WebApplication',
    '@id': `${opts.url}#app`,
    name: opts.name,
    url: opts.url,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    browserRequirements: 'Requires JavaScript',
    inLanguage,
    offers: { '@type': 'Offer', price: '0', priceCurrency: currency },
    description: opts.description,
    provider: { '@id': ORG_ID },
  };
}

export const DISCLAIMER_PARTS = {
  label: '科普声明',
  scope: '本站内容仅供认知训练与行为科普参考，不构成医疗、心理咨询或诊断建议。',
  help: '若你正经历持续困扰，请寻求合格专业人士的帮助。',
} as const;

/** 纯文本（供极少数需要整段字符串的场景） */
export const DISCLAIMER = `${DISCLAIMER_PARTS.scope}${DISCLAIMER_PARTS.help}`;
