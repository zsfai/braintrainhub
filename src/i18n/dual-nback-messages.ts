import type { Locale } from './types';

export type DualNBackMessages = {
  trials: string;
  progress: string;
  score: string;
  positionMatch: string;
  letterMatch: string;
  bothHint: string;
  intro: string;
  warmup: (i: number, n: number) => string;
  prompt: string;
  correct: string;
  wrong: string;
  timeout: string;
  running: string;
  again: string;
  finish: (acc: number, correct: number, answered: number) => string;
  detail: (posHits: number, letHits: number, misses: number, fa: number) => string;
};

const zh: DualNBackMessages = {
  trials: '试次',
  progress: '进度',
  score: '得分',
  positionMatch: '位置相同 (A)',
  letterMatch: '字母相同 (L)',
  bothHint: '可同时按下；都不同则都不按',
  intro: 'Dual N-Back：同时判断位置与字母是否与 N 步前相同。近迁移明确，远迁移证据弱。',
  warmup: (i, n) => `热身 ${i + 1}/${n}（无需作答）`,
  prompt: '位置相同按 A，字母相同按 L；都不同则等待下一刺激',
  correct: '正确',
  wrong: '有误',
  timeout: '未作答（已按「都不同」计）',
  running: '进行中…',
  again: '再来一轮',
  finish: (acc, c, a) => `本轮正确率 ${Math.round(acc)}%（${c}/${a}）。这是任务内进步，不代表智商提升。`,
  detail: (ph, lh, m, fa) => `位置命中 ${ph} · 字母命中 ${lh} · 漏报 ${m} · 虚报 ${fa}`,
};

const en: DualNBackMessages = {
  trials: 'Trials',
  progress: 'Progress',
  score: 'Score',
  positionMatch: 'Position match (A)',
  letterMatch: 'Letter match (L)',
  bothHint: 'Press both if needed; press nothing if neither matches',
  intro: 'Dual N-Back: track position and letter vs N steps back. Near transfer is clear; far transfer is debated.',
  warmup: (i, n) => `Warm-up ${i + 1}/${n} (no answer)`,
  prompt: 'A = position match, L = letter match; wait if neither',
  correct: 'Correct',
  wrong: 'Incorrect',
  timeout: 'No response (counted as neither)',
  running: 'Running…',
  again: 'Again',
  finish: (acc, c, a) => `Accuracy ${Math.round(acc)}% (${c}/${a}). Task improvement ≠ IQ gains.`,
  detail: (ph, lh, m, fa) => `Pos hits ${ph} · Letter hits ${lh} · Misses ${m} · False alarms ${fa}`,
};

const map: Partial<Record<Locale, DualNBackMessages>> = { zh, en };

export function getDualNBackMessages(locale: Locale): DualNBackMessages {
  return map[locale] ?? en;
}
