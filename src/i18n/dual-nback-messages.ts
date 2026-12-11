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

const es: DualNBackMessages = {
  trials: 'Ensayos',
  progress: 'Progreso',
  score: 'Puntuación',
  positionMatch: 'Coincide la posición (A)',
  letterMatch: 'Coincide la letra (L)',
  bothHint: 'Pulsa ambas si hace falta; no pulses nada si ninguna coincide',
  intro: 'Dual N-Back: compara posición y letra con las de N pasos atrás. La transferencia cercana es clara; la lejana, discutida.',
  warmup: (i, n) => `Calentamiento ${i + 1}/${n} (sin respuesta)`,
  prompt: 'A = coincide la posición, L = coincide la letra; espera si ninguna coincide',
  correct: 'Correcto',
  wrong: 'Incorrecto',
  timeout: 'Sin respuesta (cuenta como «ninguna»)',
  running: 'En curso…',
  again: 'Otra ronda',
  finish: (acc, c, a) => `Precisión ${Math.round(acc)} % (${c}/${a}). Mejorar en la tarea no equivale a subir el CI.`,
  detail: (ph, lh, m, fa) => `Aciertos posición ${ph} · Aciertos letra ${lh} · Omisiones ${m} · Falsas alarmas ${fa}`,
};

const ja: DualNBackMessages = {
  trials: '試行',
  progress: '進捗',
  score: 'スコア',
  positionMatch: '位置が一致 (A)',
  letterMatch: '文字が一致 (L)',
  bothHint: '両方一致なら両方押す。どちらも違えば何も押さない',
  intro: 'Dual N-Back：位置と文字が N 個前と同じかを同時に判断します。近転移は明確、遠転移の証拠は弱めです。',
  warmup: (i, n) => `ウォームアップ ${i + 1}/${n}（回答不要）`,
  prompt: '位置が同じなら A、文字が同じなら L。どちらも違えば次の刺激を待つ',
  correct: '正解',
  wrong: '不正解',
  timeout: '未回答（「どちらも違う」として記録）',
  running: '実行中…',
  again: 'もう一度',
  finish: (acc, c, a) => `今回の正答率 ${Math.round(acc)}%（${c}/${a}）。課題内の上達であり、IQ の向上を意味しません。`,
  detail: (ph, lh, m, fa) => `位置ヒット ${ph} · 文字ヒット ${lh} · 見逃し ${m} · 誤反応 ${fa}`,
};

const ko: DualNBackMessages = {
  trials: '시행',
  progress: '진행',
  score: '점수',
  positionMatch: '위치 일치 (A)',
  letterMatch: '글자 일치 (L)',
  bothHint: '둘 다 같으면 둘 다 누르고, 둘 다 다르면 누르지 마세요',
  intro: 'Dual N-Back: 위치와 글자가 N단계 전과 같은지 동시에 판단합니다. 근전이는 분명하지만 원전이 근거는 약합니다.',
  warmup: (i, n) => `워밍업 ${i + 1}/${n} (응답 불필요)`,
  prompt: '위치가 같으면 A, 글자가 같으면 L; 둘 다 다르면 다음 자극을 기다리세요',
  correct: '정답',
  wrong: '오답',
  timeout: '무응답 ("둘 다 다름"으로 처리)',
  running: '진행 중…',
  again: '다시 하기',
  finish: (acc, c, a) => `이번 정답률 ${Math.round(acc)}% (${c}/${a}). 과제 내 향상이며 IQ 상승을 뜻하지 않습니다.`,
  detail: (ph, lh, m, fa) => `위치 적중 ${ph} · 글자 적중 ${lh} · 누락 ${m} · 오경보 ${fa}`,
};

const ru: DualNBackMessages = {
  trials: 'Попытки',
  progress: 'Прогресс',
  score: 'Счёт',
  positionMatch: 'Совпала позиция (A)',
  letterMatch: 'Совпала буква (L)',
  bothHint: 'Если совпало и то и другое — нажмите обе; если ничего — не нажимайте',
  intro: 'Dual N-Back: сравнивайте позицию и букву с тем, что было N шагов назад. Ближний перенос очевиден, дальний — спорен.',
  warmup: (i, n) => `Разминка ${i + 1}/${n} (отвечать не нужно)`,
  prompt: 'A — совпала позиция, L — совпала буква; если ничего не совпало, ждите',
  correct: 'Верно',
  wrong: 'Ошибка',
  timeout: 'Нет ответа (засчитано как «ничего не совпало»)',
  running: 'Идёт…',
  again: 'Ещё раз',
  finish: (acc, c, a) => `Точность ${Math.round(acc)}% (${c}/${a}). Рост в задаче ≠ рост IQ.`,
  detail: (ph, lh, m, fa) => `Попадания по позиции ${ph} · по букве ${lh} · Пропуски ${m} · Ложные тревоги ${fa}`,
};

const map: Record<Locale, DualNBackMessages> = { zh, en, es, ja, ko, ru };

export function getDualNBackMessages(locale: Locale): DualNBackMessages {
  return map[locale];
}
