import type { Locale } from '../i18n/types';

const BASE = 'https://kakuro.pro';

/** Locale-matched Kakuro Pro homepage (en/es/ko/ru fall back to default). */
export function kakuroProUrl(locale: Locale): string {
  switch (locale) {
    case 'zh':
      return `${BASE}/zh/`;
    case 'ja':
      return `${BASE}/ja/`;
    case 'en':
    case 'es':
    case 'ko':
    case 'ru':
    default:
      return `${BASE}/`;
  }
}
