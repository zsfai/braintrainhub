import type { Locale } from '../i18n/types';

const BASE = 'https://nerdle.pro';

/** Nerdle Pro homepage (no locale-prefixed paths yet). */
export function nerdleProUrl(_locale: Locale): string {
  return `${BASE}/`;
}
