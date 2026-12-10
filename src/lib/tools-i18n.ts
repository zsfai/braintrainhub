import type { Locale } from '../i18n/types';
import { localePath } from '../i18n';

export type ToolMeta = {
  slug: string;
  title: string;
  description: string;
  focus: string;
  path: string;
  order: number;
};

const zh: ToolMeta[] = [
  {
    slug: 'schulte',
    title: '舒尔特方格',
    description: '在打乱数字网格中按序查找，训练视觉扫描与注意力广度。',
    focus: '注意力广度',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: '简单反应时',
    description: '信号出现后尽快响应，觉察警觉水平与反应稳定性。',
    focus: '警觉反应',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back 工作记忆',
    description: '判断当前刺激是否与 N 步之前相同，练习工作记忆更新。',
    focus: '工作记忆',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: '同时判断位置与字母是否与 N 步前相同，练习双通道工作记忆更新。',
    focus: '双通道工作记忆',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: '斯特鲁普',
    description: '字义与颜色冲突时做出正确选择，练习抑制控制。',
    focus: '抑制控制',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: '专注会话计时',
    description: '用可调节专注/休息节奏，重建可持续的深度工作时段。',
    focus: '节律重建',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: '数独',
    description: '在线轻量数独：填满行列宫，训练逻辑推理与工作记忆；专业版见 SudokuX。',
    focus: '逻辑推理',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: 'Kakuro',
    description: '在线轻量 Kakuro：按线索和填数，训练加法约束与工作记忆；专业版见 kakuro.pro。',
    focus: '逻辑推理',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle 算式猜谜',
    description: '在线轻量 Nerdle：6 次内猜出 8 字符算式，训练心算与工作记忆；完整版见 nerdle.pro。',
    focus: '数字推理',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const es: ToolMeta[] = [
  {
    slug: 'schulte',
    title: 'Tabla Schulte',
    description: 'Busca números en orden en una cuadrícula—escaneo visual y amplitud atencional.',
    focus: 'Amplitud atencional',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: 'Tiempo de reacción simple',
    description: 'Responde al aparecer la señal—alerta y estabilidad.',
    focus: 'Alerta',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back',
    description: '¿Coincide con N pasos atrás?—actualización de memoria de trabajo.',
    focus: 'Memoria de trabajo',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: 'Track position and letter vs N steps back—dual-stream working memory.',
    focus: 'Dual-stream WM',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: 'Stroop',
    description: 'Elige el color de tinta cuando palabra y color chocan.',
    focus: 'Inhibición',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: 'Temporizador de foco',
    description: 'Ciclos de foco y descanso para ritmo de trabajo profundo.',
    focus: 'Ritmo',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: 'Sudoku',
    description: 'Sudoku ligero: rellena filas, columnas y cajas; versión Pro en SudokuX.',
    focus: 'Lógica',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: 'Kakuro',
    description: 'Kakuro ligero; Pro en kakuro.pro.',
    focus: 'Lógica',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle',
    description: 'Nerdle ligero: adivina la ecuación de 8 caracteres en 6 intentos; completo en nerdle.pro.',
    focus: 'Razonamiento numérico',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const en: ToolMeta[] = [
  {
    slug: 'schulte',
    title: 'Schulte table',
    description: 'Find numbers in order on a shuffled table—visual scan and attention span.',
    focus: 'Attention span',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: 'Simple reaction time',
    description: 'Respond when the signal appears—alertness and stability.',
    focus: 'Alertness',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back',
    description: 'Judge if the current item matches N steps back—working memory updating.',
    focus: 'Working memory',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: 'Posición y letra vs N pasos atrás—memoria de trabajo dual.',
    focus: 'WM dual',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: 'Stroop',
    description: 'Pick ink color when word and color conflict—inhibition practice.',
    focus: 'Inhibition',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: 'Focus session timer',
    description: 'Adjustable focus/break cycles for deep work rhythm.',
    focus: 'Rhythm',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: 'Sudoku',
    description: 'Lite Sudoku for logic and working memory; full coach mode on SudokuX.',
    focus: 'Logic',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: 'Kakuro',
    description: 'Lite Kakuro online: sum runs without repeats; Pro on kakuro.pro.',
    focus: 'Logic',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle',
    description: 'Lite Nerdle online: guess the 8-character equation in 6 tries; full game on nerdle.pro.',
    focus: 'Numeric reasoning',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const ja: ToolMeta[] = [
  {
    slug: 'schulte',
    title: 'シュルテ表',
    description: '数字を順に探す—視覚スキャンと注意広度。',
    focus: '注意広度',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: '単純反応時間',
    description: '信号に素早く反応—覚醒と安定性。',
    focus: '覚醒',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back',
    description: 'N 手前と同じか判断—ワーキングメモリ更新。',
    focus: 'WM',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: '位置と文字を N 手前と比較—二重ワーキングメモリ。',
    focus: '二重 WM',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: 'ストループ',
    description: '字義と色の不一致でインク色を選ぶ—抑制。',
    focus: '抑制',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: '集中タイマー',
    description: '集中/休息サイクルで深い作業リズムを。',
    focus: 'リズム',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: '数独',
    description: '軽量数独で論理とワーキングメモリ。Pro は SudokuX。',
    focus: '論理',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: 'カックロ',
    description: '軽量カックロ。Pro は kakuro.pro。',
    focus: '論理',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle（数式当て）',
    description: '軽量 Nerdle：8 文字の数式を 6 回以内に当てる。完全版は nerdle.pro。',
    focus: '数的推論',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const ko: ToolMeta[] = [
  {
    slug: 'schulte',
    title: '슐테 표',
    description: '숫자를 순서대로 찾기—시각 스캔과 주의 범위.',
    focus: '주의 범위',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: '단순 반응시',
    description: '신호에 빠르게 반응—각성과 안정성.',
    focus: '각성',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back',
    description: 'N단계 전과 같은지 판단—작업기억 갱신.',
    focus: '작업기억',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: '위치와 글자를 N단계 전과 비교—이중 작업기억.',
    focus: '이중 작업기억',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: '스트룹',
    description: '글자와 색 충돌 시 잉크 색 선택—억제.',
    focus: '억제',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: '집중 타이머',
    description: '집중/휴식 주기로 깊은 작업 리듬.',
    focus: '리듬',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: '스도쿠',
    description: '가벼운 스도쿠로 논리·작업기억 연습. Pro는 SudokuX.',
    focus: '논리',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: '카쿠로',
    description: '가벼운 카쿠로. Pro는 kakuro.pro.',
    focus: '논리',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle (수식 맞히기)',
    description: '가벼운 Nerdle: 8글자 수식을 6번 안에 맞히기. 완전판은 nerdle.pro.',
    focus: '수리 추론',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const ru: ToolMeta[] = [
  {
    slug: 'schulte',
    title: 'Таблица Шульте',
    description: 'Искать числа по порядку — зрительное сканирование.',
    focus: 'Внимание',
    path: '/tools/schulte/',
    order: 1,
  },
  {
    slug: 'reaction',
    title: 'Простое время реакции',
    description: 'Реагировать на сигнал — бодрствование и стабильность.',
    focus: 'Бодрствование',
    path: '/tools/reaction/',
    order: 2,
  },
  {
    slug: 'n-back',
    title: 'N-Back',
    description: 'Совпадение с N шагов назад — рабочая память.',
    focus: 'Рабочая память',
    path: '/tools/n-back/',
    order: 3,
  },
  {
    slug: 'dual-nback',
    title: 'Dual N-Back',
    description: 'Позиция и буква vs N шагов назад — двойная рабочая память.',
    focus: 'Двойная WM',
    path: '/tools/dual-nback/',
    order: 4,
  },
  {
    slug: 'stroop',
    title: 'Струп',
    description: 'Цвет чернил при конфликте слова и цвета.',
    focus: 'Торможение',
    path: '/tools/stroop/',
    order: 5,
  },
  {
    slug: 'focus-timer',
    title: 'Таймер фокуса',
    description: 'Циклы работы и пауз для глубокого фокуса.',
    focus: 'Ритм',
    path: '/tools/focus-timer/',
    order: 6,
  },
  {
    slug: 'sudoku',
    title: 'Судоку',
    description: 'Лёгкое судоку для логики и рабочей памяти; Pro — SudokuX.',
    focus: 'Логика',
    path: '/tools/sudoku/',
    order: 7,
  },
  {
    slug: 'kakuro',
    title: 'Kakuro',
    description: 'Лёгкий Kakuro; Pro — kakuro.pro.',
    focus: 'Логика',
    path: '/tools/kakuro/',
    order: 8,
  },
  {
    slug: 'nerdle',
    title: 'Nerdle',
    description: 'Лёгкий Nerdle: угадайте выражение из 8 символов за 6 попыток; полная версия — nerdle.pro.',
    focus: 'Числовое мышление',
    path: '/tools/nerdle/',
    order: 9,
  },
];

const byLocale: Record<Locale, ToolMeta[]> = { zh, en, es, ja, ko, ru };

export function getTools(locale: Locale): ToolMeta[] {
  return byLocale[locale].map((tool) => ({
    ...tool,
    path: localePath(locale, tool.path),
  }));
}

export function getTool(slug: string, locale: Locale): ToolMeta | undefined {
  return getTools(locale).find((t) => t.slug === slug);
}
