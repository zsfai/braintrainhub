import type { Locale } from '../i18n/types';
import { localePath } from '../i18n';

export type ToolPageConfig = {
  slug: string;
  title: string;
  description: string;
  focus: string;
  summary: string;
  tips: string[];
  toolAppName: string;
  principleHref: string;
  principleLabel: string;
  methodHref?: string;
  methodLabel?: string;
  planHref?: string;
  planLabel?: string;
  evidenceHref?: string;
  evidenceLabel?: string;
};

export type ToolSlug =
  | 'schulte'
  | 'reaction'
  | 'n-back'
  | 'stroop'
  | 'focus-timer'
  | 'dual-nback'
  | 'sudoku'
  | 'kakuro'
  | 'nerdle';

const configs: Record<ToolSlug, Record<Locale, Omit<ToolPageConfig, 'slug'>>> = {
  schulte: {
    zh: {
      title: '舒尔特方格',
      description:
        '在线舒尔特方格训练：按序点击打乱数字，练习视觉搜索与注意力广度。含本地成绩与进步曲线；完整毫秒计时见 schultetable.pro。',
      focus: '注意力广度',
      summary:
        '舒尔特方格练的是「看得多快、多宽」：视觉搜索、周边注意与任务内持续注意。近迁移（方格成绩变快）通常明确；不要期待它单独提高智商或治愈注意力问题。建议每天 1–3 局，先准后快，练完立刻回到正事。',
      tips: [
        '开局 3 秒倒计时后计时；Space 可快速开新一轮',
        '注视中心、余光扫格；先少错，再提速',
        '适合作为深度工作或阅读前的 3–5 分钟热身',
        '完整毫秒计时与多模式见舒尔特专业站（schultetable.pro）',
        '证据与合理预期见「舒尔特指南」',
      ],
      toolAppName: '舒尔特方格训练',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意力系统',
      methodHref: '/methods/offline-drills/',
      methodLabel: '离线纸笔练习',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
      evidenceHref: '/guides/schulte-guide/',
      evidenceLabel: '舒尔特方格指南',
    },
    en: {
      title: 'Schulte table',
      description:
        'Online Schulte table: tap numbers in order to train visual search and attention span. Local scores and progress sparkline; pro timing on schultetable.pro.',
      focus: 'Attention span',
      summary:
        'Schulte trains how fast and wide you can search: visual scan, peripheral attention, and on-task focus. Near transfer to grid speed is clear; do not expect IQ gains or clinical fixes. Do 1–3 rounds daily, accuracy before speed, then return to real work.',
      tips: [
        '3s countdown then timing; Space starts a new round',
        'Fixate center, scan peripherally; accuracy before speed',
        'Use as a 3–5 minute warm-up before deep work or reading',
        'Millisecond timing and modes on Schulte Table Pro',
        'See the Schulte guide for evidence and expectations',
      ],
      toolAppName: 'Schulte table training',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Attention systems',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Offline drills',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
      evidenceHref: '/guides/schulte-guide/',
      evidenceLabel: 'Schulte guide',
    },
    es: {
      title: 'Tabla de Schulte',
      description:
        'Tabla de Schulte en línea: toca los números en orden para entrenar búsqueda visual y amplitud atencional. Récords locales; versión pro en schultetable.pro.',
      focus: 'Amplitud atencional',
      summary:
        'La tabla de Schulte entrena lo rápido y lo amplio que puedes buscar: barrido visual, atención periférica y atención sostenida en la tarea. La transferencia cercana (cuadrículas más rápidas) suele ser clara; no esperes que por sí sola suba el CI ni resuelva problemas de atención. Haz 1–3 rondas al día, primero precisión y luego velocidad, y vuelve enseguida al trabajo real.',
      tips: [
        'Cuenta atrás de 3 s antes de cronometrar; Espacio inicia una ronda nueva al instante',
        'Fija la mirada en el centro y barre con la visión periférica; primero menos errores, luego más velocidad',
        'Úsala como calentamiento de 3–5 minutos antes del trabajo profundo o la lectura',
        'Cronometraje al milisegundo y varios modos en el sitio profesional Schulte Table Pro (schultetable.pro)',
        'Consulta la guía de la tabla de Schulte para la evidencia y las expectativas razonables',
      ],
      toolAppName: 'Entrenamiento con tabla de Schulte',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Sistemas de atención',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Ejercicios sin pantalla',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
    },
    ja: {
      title: 'シュルテ表',
      description:
        'オンラインのシュルテ表トレーニング。シャッフルされた数字を順番にタップし、視覚探索と注意の幅を練習します。ローカルの成績と進歩グラフ付きで、ミリ秒単位の本格的な計測は schultetable.pro で利用できます。',
      focus: '注意の幅',
      summary:
        'シュルテ表で鍛えるのは「どれだけ速く、どれだけ広く見られるか」、つまり視覚探索、周辺への注意、課題中の持続的な注意です。表の成績が速くなるという近転移はたいてい明確ですが、これだけで知能が上がったり、注意の問題が治ったりすることは期待しないでください。毎日 1〜3 ゲームを目安に、まず正確に、それから速く。終わったらすぐ本来の作業に戻りましょう。',
      tips: [
        '3 秒のカウントダウンのあとに計測開始。Space キーですぐに新しいラウンドを始められます',
        '中心を注視し、周辺視野でマスを走査します。まずミスを減らし、それからスピードを上げましょう',
        '深い作業や読書の前の 3〜5 分のウォームアップに向いています',
        'ミリ秒単位の計測や複数のモードは、シュルテ表の専門サイト（schultetable.pro）で利用できます',
        '証拠と現実的な期待については「シュルテ表ガイド」を参照してください',
      ],
      toolAppName: 'シュルテ表トレーニング',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意システム',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'オフライン練習',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
    },
    ko: {
      title: '슐테 표',
      description:
        '온라인 슐테 표 훈련: 뒤섞인 숫자를 순서대로 눌러 시각 탐색과 주의 범위를 연습합니다. 로컬 기록과 진행 곡선을 제공하며, 밀리초 측정은 schultetable.pro에서.',
      focus: '주의 범위',
      summary:
        '슐테 표가 훈련하는 것은 ‘얼마나 빠르고 넓게 보는가’, 즉 시각 탐색, 주변 주의, 과제 중 지속적 주의입니다. 근접 전이(표 기록이 빨라지는 것)는 대체로 분명하지만, 이것만으로 IQ가 오르거나 주의력 문제가 낫기를 기대하지는 마세요. 하루 1–3판, 정확도를 먼저 잡고 속도는 나중에, 연습 후에는 곧바로 하던 일로 돌아가기를 권합니다.',
      tips: [
        '3초 카운트다운 후 측정이 시작되며, Space로 새 라운드를 바로 시작할 수 있습니다',
        '중앙을 응시하고 주변 시야로 칸을 훑으세요. 먼저 실수를 줄이고 그다음 속도를 올리세요',
        '딥워크나 독서 전 3–5분 워밍업으로 알맞습니다',
        '밀리초 단위 측정과 다양한 모드는 슐테 표 전문 사이트(schultetable.pro)에서 이용하세요',
        '근거와 합리적인 기대는 「슐테 표 가이드」를 참고하세요',
      ],
      toolAppName: '슐테 훈련',
      principleHref: '/principles/attention-systems/',
      principleLabel: '주의 시스템',
      methodHref: '/methods/offline-drills/',
      methodLabel: '오프라인 연습',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일 리셋',
    },
    ru: {
      title: 'Таблица Шульте',
      description:
        'Онлайн-таблица Шульте: нажимайте числа по порядку и тренируйте зрительный поиск и объём внимания. Локальные рекорды; точный таймер — на schultetable.pro.',
      focus: 'Объём внимания',
      summary:
        'Таблица Шульте тренирует то, «насколько быстро и широко вы видите»: зрительный поиск, периферическое внимание и устойчивое внимание в задаче. Ближний перенос (таблица проходится быстрее) обычно очевиден; не ждите, что она сама по себе повысит IQ или решит проблемы с вниманием. Рекомендуется 1–3 раунда в день: сначала точность, потом скорость, а после — сразу к основной работе.',
      tips: [
        'Отсчёт начинается после 3-секундного обратного отсчёта; клавиша Space сразу запускает новый раунд',
        'Смотрите в центр и охватывайте клетки периферическим зрением; сначала меньше ошибок, потом выше скорость',
        'Подходит как разминка на 3–5 минут перед глубокой работой или чтением',
        'Хронометраж с точностью до миллисекунд и несколько режимов — на профильном сайте Schulte Table Pro (schultetable.pro)',
        'Доказательства и реалистичные ожидания — в «Руководстве по таблице Шульте»',
      ],
      toolAppName: 'Тренировка с таблицей Шульте',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Системы внимания',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Офлайн-упражнения',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
      evidenceHref: '/guides/schulte-guide/',
      evidenceLabel: 'Руководство по таблице Шульте',
    },
  },
  reaction: {
    zh: {
      title: '简单反应时',
      description: '免费在线简单反应时测试：信号变绿后尽快点击，记录毫秒级反应时间，观察警觉水平与反应稳定性，无需注册。',
      focus: '警觉反应',
      summary: '每组 6 次有效试次，统计中位/均值/标准差。太早点击不计入。',
      tips: ['变绿后尽快点击；Space 等同点击', '看中位反应时是否稳定，而非单次侥幸', '成绩保存在本机浏览器'],
      toolAppName: '简单反应时训练',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意力系统',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: '日程节奏',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
    },
    en: {
      title: 'Simple reaction time',
      description: 'Tap when the panel turns green—alertness and steady reaction time.',
      focus: 'Alertness',
      summary: 'Six valid trials per block; median, mean, and SD. Early taps are fouls.',
      tips: ['Tap when green; Space works', 'Watch median stability, not one lucky hit', 'Scores stay in your browser'],
      toolAppName: 'Reaction time training',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Attention systems',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: 'Daily rhythm',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
    },
    es: {
      title: 'Tiempo de reacción simple',
      description:
        'Test de tiempo de reacción simple en línea: toca en cuanto el panel se ponga verde para observar tu alerta y la estabilidad de tus reacciones.',
      focus: 'Alerta',
      summary:
        'Cada serie tiene 6 ensayos válidos y calcula la mediana, la media y la desviación estándar. Los toques anticipados se cuentan como falta y no entran en el resultado.',
      tips: [
        'Toca lo antes posible cuando se ponga verde; la tecla Espacio equivale a tocar',
        'Fíjate en si tu mediana es estable, no en un acierto afortunado aislado',
        'Las puntuaciones se guardan en el navegador de este dispositivo',
      ],
      toolAppName: 'Entrenamiento de reacción',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Sistemas de atención',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: 'Ritmo diario',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
    },
    ja: {
      title: '単純反応時間',
      description:
        'オンラインの単純反応時間テストです。合図が緑に変わったらできるだけ速くクリックし、覚醒の度合いと反応の安定性を観察します。',
      focus: '覚醒と反応',
      summary:
        '1 セットにつき有効な試行が 6 回あり、中央値・平均値・標準偏差を集計します。早すぎるクリックは記録に含まれません。',
      tips: [
        '緑に変わったらできるだけ速くクリックします。Space キーもクリックと同じ働きをします',
        '一回だけのまぐれではなく、反応時間の中央値が安定しているかを見ましょう',
        '成績はこの端末のブラウザに保存されます',
      ],
      toolAppName: '単純反応時間トレーニング',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意システム',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: '一日のリズム',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
    },
    ko: {
      title: '단순 반응 시간',
      description: '온라인 단순 반응 시간 테스트: 신호가 초록색으로 바뀌면 최대한 빨리 클릭해 각성 수준과 반응의 안정성을 관찰합니다.',
      focus: '각성 반응',
      summary: '세트마다 유효 시행 6회를 진행하고 중앙값, 평균, 표준편차를 집계합니다. 너무 일찍 누른 클릭은 기록에 포함되지 않습니다.',
      tips: [
        '초록색으로 바뀌면 최대한 빨리 클릭하세요. Space 키도 클릭과 같습니다',
        '한 번의 운 좋은 기록보다 중앙값 반응 시간이 안정적인지를 보세요',
        '기록은 이 기기의 브라우저에 저장됩니다',
      ],
      toolAppName: '단순 반응 시간 훈련',
      principleHref: '/principles/attention-systems/',
      principleLabel: '주의 시스템',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: '일과',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일',
    },
    ru: {
      title: 'Простое время реакции',
      description:
        'Онлайн-тест простого времени реакции: нажмите как можно быстрее, когда сигнал станет зелёным, и следите за бодрствованием и стабильностью реакции.',
      focus: 'Бодрствование и реакция',
      summary:
        'В каждом подходе 6 засчитанных попыток; подсчитываются медиана, среднее и стандартное отклонение. Слишком ранние нажатия не засчитываются.',
      tips: [
        'Нажимайте как можно быстрее, когда сигнал станет зелёным; клавиша Space работает так же, как нажатие',
        'Смотрите, стабильна ли медиана времени реакции, а не на одну случайную удачу',
        'Результаты хранятся в браузере на этом устройстве',
      ],
      toolAppName: 'Тренировка простого времени реакции',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Системы внимания',
      methodHref: '/methods/daily-rhythm/',
      methodLabel: 'Дневной ритм',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
    },
  },
  'n-back': {
    zh: {
      title: 'N-Back 工作记忆',
      description: '在线 N-Back 训练：判断当前字母是否与 N 步之前相同，练习工作记忆更新。',
      focus: '工作记忆',
      summary: '标准节奏呈现字母，判断是否与 N 步前相同。F=相同，J=不同。',
      tips: [
        '试次序列约 30% 为「相同」，更接近常见范式',
        '超时未答会记为错误',
        '看命中/漏答/虚警拆分，理解自己的工作记忆策略',
      ],
      toolAppName: 'N-Back 工作记忆训练',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '工作记忆基础',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意力锚点',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 日专注重建',
    },
    en: {
      title: 'N-Back',
      description: 'Decide if the letter matches N steps back—working memory updating.',
      focus: 'Working memory',
      summary: 'Letters at a steady pace. F = match, J = non-match.',
      tips: ['~30% matches, typical paradigm', 'Timeout counts as miss', 'Study hits, misses, false alarms'],
      toolAppName: 'N-Back training',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Working memory basics',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Attention anchors',
      planHref: '/plans/21-day-focus/',
      planLabel: '21-day focus',
    },
    es: {
      title: 'N-Back',
      description:
        'Entrenamiento N-Back en línea: decide si la letra actual coincide con la de hace N pasos y practica la actualización de la memoria de trabajo.',
      focus: 'Memoria de trabajo',
      summary:
        'Las letras aparecen a un ritmo estándar y debes decidir si coinciden con la de hace N pasos. F = coincide, J = no coincide.',
      tips: [
        'Alrededor del 30 % de los ensayos son coincidencias, como en los paradigmas habituales',
        'Si se agota el tiempo sin responder, cuenta como error',
        'Analiza por separado aciertos, omisiones y falsas alarmas para entender tu estrategia de memoria de trabajo',
      ],
      toolAppName: 'Entrenamiento N-Back',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Memoria de trabajo',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Anclas de atención',
      planHref: '/plans/21-day-focus/',
      planLabel: 'Foco en 21 días',
    },
    ja: {
      title: 'N-Back',
      description:
        'オンラインの N-Back トレーニングです。いま表示されている文字が N 個前の文字と同じかどうかを判断し、作業記憶の更新を練習します。',
      focus: '作業記憶',
      summary:
        '一定のリズムで文字が表示され、N 個前の文字と同じかどうかを判断します。F キー＝同じ、J キー＝違う。',
      tips: [
        '試行の約 30% が「同じ」になっており、一般的な実験パラダイムに近い設定です',
        '時間内に答えなかった場合はミスとして記録されます',
        'ヒット・見逃し・誤警報の内訳を見て、自分の作業記憶の戦略を理解しましょう',
      ],
      toolAppName: 'N-Back 作業記憶トレーニング',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '作業記憶の基礎',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意のアンカー',
      planHref: '/plans/21-day-focus/',
      planLabel: '21日集中再構築',
    },
    ko: {
      title: 'N-Back 작업기억',
      description: '온라인 N-Back 훈련: 지금 나온 글자가 N단계 전의 글자와 같은지 판단하며 작업기억의 갱신 능력을 연습합니다.',
      focus: '작업기억',
      summary: '표준 리듬으로 글자가 제시되며, N단계 전과 같은지 판단합니다. F=같음, J=다름.',
      tips: [
        '시행 순서의 약 30%가 ‘같음’으로, 흔히 쓰이는 실험 패러다임에 가깝습니다',
        '시간 안에 답하지 않으면 오답으로 기록됩니다',
        '적중/누락/오경보를 나누어 보며 자신의 작업기억 전략을 이해하세요',
      ],
      toolAppName: 'N-Back 작업기억 훈련',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '작업기억 기초',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '주의 닻',
      planHref: '/plans/21-day-focus/',
      planLabel: '21일 집중 재구축',
    },
    ru: {
      title: 'N-Back',
      description:
        'Онлайн-тренировка N-Back: определяйте, совпадает ли текущая буква с буквой N шагов назад, и тренируйте обновление рабочей памяти.',
      focus: 'Рабочая память',
      summary:
        'Буквы появляются в стандартном темпе, и нужно определить, совпадает ли текущая буква с той, что была N шагов назад. F — совпадает, J — не совпадает.',
      tips: [
        'Около 30% попыток — «совпадения», что близко к распространённым экспериментальным парадигмам',
        'Если не ответить вовремя, попытка засчитывается как ошибка',
        'Разбирайте попадания, пропуски и ложные тревоги по отдельности, чтобы понять свою стратегию работы с рабочей памятью',
      ],
      toolAppName: 'Тренировка рабочей памяти N-Back',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Основы рабочей памяти',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Якоря внимания',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 день восстановления фокуса',
    },
  },
  stroop: {
    zh: {
      title: '斯特鲁普',
      description: '免费在线斯特鲁普（Stroop）练习：字义与颜色冲突时选择墨水颜色，训练抑制控制与选择性注意，记录正确率与反应时。',
      focus: '抑制控制',
      summary: '选择墨水颜色，忽略字义；结束后可看冲突效应（科普向）。',
      tips: ['数字键 1–4 对应四色', '含一致/冲突/中性试次混合', '冲突效应 = 不一致 RT − 一致 RT，仅供参考'],
      toolAppName: '斯特鲁普训练',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意力系统',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意力锚点',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 日专注重建',
    },
    en: {
      title: 'Stroop',
      description: 'Pick ink color when word and color conflict—inhibition drill.',
      focus: 'Inhibition',
      summary: 'Name the ink, ignore the word; optional conflict effect for learning.',
      tips: ['Keys 1–4 for four colors', 'Congruent/incongruent mix', 'Conflict effect = incongruent RT − congruent RT'],
      toolAppName: 'Stroop training',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Attention systems',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Attention anchors',
      planHref: '/plans/21-day-focus/',
      planLabel: '21-day focus',
    },
    es: {
      title: 'Stroop',
      description:
        'Práctica de Stroop en línea: elige el color de la tinta cuando la palabra y el color entran en conflicto, y entrena tu control inhibitorio.',
      focus: 'Inhibición',
      summary:
        'Elige el color de la tinta e ignora el significado de la palabra; al terminar puedes ver tu efecto de conflicto (dato orientativo con fines divulgativos).',
      tips: [
        'Las teclas numéricas 1–4 corresponden a los cuatro colores',
        'Se mezclan ensayos congruentes, incongruentes y neutros',
        'Efecto de conflicto = TR incongruente − TR congruente; solo como referencia',
      ],
      toolAppName: 'Entrenamiento Stroop',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Sistemas de atención',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Anclas de atención',
      planHref: '/plans/21-day-focus/',
      planLabel: 'Foco en 21 días',
    },
    ja: {
      title: 'ストループ',
      description:
        'オンラインのストループ練習です。文字の意味と色が食い違うときにインクの色を選び、抑制のコントロールを鍛えます。',
      focus: '抑制のコントロール',
      summary:
        '文字の意味は無視して、インクの色を選びます。終了後には干渉効果を確認できます（科学解説向けの参考値です）。',
      tips: [
        '数字キーの 1〜4 が四つの色に対応しています',
        '一致・不一致・中立の試行が混ざっています',
        '干渉効果＝不一致の反応時間 − 一致の反応時間。あくまで参考値です',
      ],
      toolAppName: 'ストループトレーニング',
      principleHref: '/principles/attention-systems/',
      principleLabel: '注意システム',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意のアンカー',
      planHref: '/plans/21-day-focus/',
      planLabel: '21日集中再構築',
    },
    ko: {
      title: '스트룹',
      description: '온라인 스트룹 연습: 글자의 뜻과 색이 충돌할 때 잉크 색을 고르며 억제 통제를 훈련합니다. 결과로 갈등 효과도 확인할 수 있습니다.',
      focus: '억제 통제',
      summary: '글자의 뜻은 무시하고 잉크 색을 고르세요. 끝나면 갈등 효과를 볼 수 있습니다(교양용 참고 지표).',
      tips: [
        '숫자 키 1–4가 네 가지 색에 대응합니다',
        '일치/불일치/중립 시행이 섞여 나옵니다',
        '갈등 효과 = 불일치 RT − 일치 RT이며 참고용입니다',
      ],
      toolAppName: '스트룹 훈련',
      principleHref: '/principles/attention-systems/',
      principleLabel: '주의 시스템',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '주의 닻',
      planHref: '/plans/21-day-focus/',
      planLabel: '21일 집중 재구축',
    },
    ru: {
      title: 'Тест Струпа',
      description:
        'Онлайн-упражнение Струпа: выбирайте цвет чернил, когда значение слова и цвет противоречат друг другу, и тренируйте тормозный контроль.',
      focus: 'Тормозный контроль',
      summary:
        'Выбирайте цвет чернил, не обращая внимания на значение слова; после завершения можно посмотреть эффект конфликта (в научно-популярных целях).',
      tips: [
        'Цифровые клавиши 1–4 соответствуют четырём цветам',
        'Попытки смешанные: согласованные, конфликтные и нейтральные',
        'Эффект конфликта = время реакции в несогласованных попытках − время в согласованных; только для ориентира',
      ],
      toolAppName: 'Тренировка с тестом Струпа',
      principleHref: '/principles/attention-systems/',
      principleLabel: 'Системы внимания',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Якоря внимания',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 день восстановления фокуса',
    },
  },
  'focus-timer': {
    zh: {
      title: '专注会话计时',
      description: '免费在线专注计时器：可调节专注与休息节奏的番茄式会话计时，帮助重建深度工作习惯，配合数字断联与认知训练使用。',
      focus: '节律重建',
      summary: '可调专注/休息/长休息；标签标题显示倒计时；后台自动暂停。',
      tips: ['阶段切换有短提示音（可关闭）', '每 4 段专注可开启长休息', '完成后请立刻进入一件真实深工'],
      toolAppName: '专注会话计时',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: '刷刷机制',
      methodHref: '/methods/digital-environment/',
      methodLabel: '数字环境设计',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
    },
    en: {
      title: 'Focus session timer',
      description: 'Adjustable focus/break cycles for deep work and digital boundaries.',
      focus: 'Rhythm',
      summary: 'Focus, short break, long break; countdown in tab title; pauses in background.',
      tips: ['Optional chime on phase change', 'Long break every 4 focus blocks', 'Start real deep work right after a block'],
      toolAppName: 'Focus timer',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: 'Short-video reward loop',
      methodHref: '/methods/digital-environment/',
      methodLabel: 'Digital environment',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
    },
    es: {
      title: 'Temporizador de foco',
      description:
        'Temporizador de sesiones con ciclos de foco y descanso ajustables, para reconstruir el trabajo profundo y practicar la desconexión digital.',
      focus: 'Ritmo',
      summary:
        'Ajusta la duración del foco, la pausa corta y la pausa larga; la cuenta atrás aparece en el título de la pestaña y el temporizador se pausa solo en segundo plano.',
      tips: [
        'Suena un aviso breve al cambiar de fase (puedes desactivarlo)',
        'Puedes activar una pausa larga cada 4 bloques de foco',
        'Al terminar, empieza de inmediato una tarea real de trabajo profundo',
      ],
      toolAppName: 'Temporizador de foco',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: 'Bucle de recompensa',
      methodHref: '/methods/digital-environment/',
      methodLabel: 'Entorno digital',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
    },
    ja: {
      title: '集中タイマー',
      description:
        '集中と休憩のリズムを調整できるセッションタイマーです。深い作業の立て直しや、デジタル機器から離れる練習に役立ちます。',
      focus: 'リズムの立て直し',
      summary:
        '集中・休憩・長い休憩の時間を調整できます。タブのタイトルに残り時間が表示され、バックグラウンドでは自動的に一時停止します。',
      tips: [
        'フェーズが切り替わるときに短い通知音が鳴ります（オフにできます）',
        '集中を 4 回終えるごとに長い休憩を入れられます',
        '終わったらすぐに、実際の深い作業に一つ取りかかりましょう',
      ],
      toolAppName: '集中セッションタイマー',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: 'スクロールの仕組み',
      methodHref: '/methods/digital-environment/',
      methodLabel: 'デジタル環境設計',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
    },
    ko: {
      title: '집중 세션 타이머',
      description: '집중과 휴식의 리듬을 조절할 수 있는 세션 타이머로, 딥워크를 다시 세우고 디지털에서 잠시 벗어나는 연습을 돕습니다.',
      focus: '리듬 재구축',
      summary: '집중/휴식/긴 휴식 시간을 조절할 수 있고, 탭 제목에 남은 시간이 표시되며, 백그라운드로 가면 자동으로 일시정지됩니다.',
      tips: [
        '단계가 바뀔 때 짧은 알림음이 울립니다(끌 수 있음)',
        '집중 4회마다 긴 휴식을 켤 수 있습니다',
        '끝나면 곧바로 실제 딥워크 하나에 들어가세요',
      ],
      toolAppName: '집중 세션 타이머',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: '스크롤 메커니즘',
      methodHref: '/methods/digital-environment/',
      methodLabel: '디지털 환경 설계',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일 리셋',
    },
    ru: {
      title: 'Таймер сессий фокуса',
      description:
        'Таймер сессий с настраиваемым ритмом фокуса и отдыха помогает восстановить глубокую работу и тренировать цифровое отключение.',
      focus: 'Восстановление ритма',
      summary:
        'Настраиваемые фокус, отдых и длинный отдых; обратный отсчёт отображается в заголовке вкладки; в фоновом режиме таймер автоматически ставится на паузу.',
      tips: [
        'При смене фазы звучит короткий сигнал (его можно отключить)',
        'После каждых 4 блоков фокуса можно включить длинный перерыв',
        'По окончании сразу переходите к одной реальной задаче глубокой работы',
      ],
      toolAppName: 'Таймер сессий фокуса',
      principleHref: '/principles/reward-loop-short-video/',
      principleLabel: 'Петля скролла',
      methodHref: '/methods/digital-environment/',
      methodLabel: 'Проектирование цифровой среды',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
    },
  },
  'dual-nback': {
    zh: {
      title: 'Dual N-Back',
      description:
        '在线 Dual N-Back：同时判断位置与字母是否与 N 步前相同，双通道工作记忆训练。含进步曲线与证据说明。',
      focus: '双通道工作记忆',
      summary:
        'Dual N-Back 同时追踪空间位置与字母序列。任务成绩提升常见；远迁移到智力或日常专注仍有争议。A=位置相同，L=字母相同，可同时按下。请配合指南建立合理预期。',
      tips: [
        '热身试次无需作答；位置按 A，字母按 L',
        '都不同则不按；可同时按下两个键',
        '从 2-Back、较短试次开始，准确优先',
        '看进步曲线而非单次侥幸',
        '完整规则与迁移争议见 N-Back 指南',
      ],
      toolAppName: 'Dual N-Back 训练',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '工作记忆基础',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意力锚点',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 日专注重建',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'N-Back / Dual N-Back 指南',
    },
    en: {
      title: 'Dual N-Back',
      description:
        'Online Dual N-Back: track position and letter vs N steps back—dual-stream working memory with progress curves.',
      focus: 'Dual-stream WM',
      summary:
        'Dual N-Back tracks a spatial stream and a letter stream together. Task gains are common; far transfer remains debated. A=position, L=letter; press both if needed.',
      tips: [
        'Warm-up trials need no response; A=position, L=letter',
        'Press nothing if neither matches; both keys allowed',
        'Start at 2-Back with shorter blocks; accuracy first',
        'Trust the progress curve, not one lucky run',
        'See the N-Back guide for protocol and transfer debate',
      ],
      toolAppName: 'Dual N-Back training',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Working memory basics',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Attention anchors',
      planHref: '/plans/21-day-focus/',
      planLabel: '21-day focus',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'N-Back / Dual N-Back guide',
    },
    es: {
      title: 'Dual N-Back',
      description:
        'Dual N-Back en línea: decide si la posición y la letra coinciden con las de hace N pasos. Memoria de trabajo de doble canal con curvas de progreso.',
      focus: 'Memoria de trabajo dual',
      summary:
        'El Dual N-Back sigue a la vez una secuencia de posiciones espaciales y otra de letras. Mejorar en la tarea es habitual; la transferencia lejana a la inteligencia o al foco cotidiano sigue en debate. A = misma posición, L = misma letra; puedes pulsar ambas a la vez. Usa la guía para fijar expectativas razonables.',
      tips: [
        'Los ensayos de calentamiento no requieren respuesta; A para la posición, L para la letra',
        'Si no coincide ninguna, no pulses nada; puedes pulsar las dos teclas a la vez',
        'Empieza en 2-Back con bloques más cortos; la precisión va primero',
        'Fíate de la curva de progreso, no de una ronda afortunada',
        'Consulta la guía de N-Back para el protocolo completo y el debate sobre la transferencia',
      ],
      toolAppName: 'Entrenamiento Dual N-Back',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Memoria de trabajo',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Anclas de atención',
      planHref: '/plans/21-day-focus/',
      planLabel: 'Foco en 21 días',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'Guía de N-Back / Dual N-Back',
    },
    ja: {
      title: 'Dual N-Back',
      description:
        'オンラインの Dual N-Back です。位置と文字が N 個前と同じかどうかを同時に判断する、二系統の作業記憶トレーニング。進歩グラフと証拠の解説付きです。',
      focus: '二系統の作業記憶',
      summary:
        'Dual N-Back では、空間の位置と文字の系列を同時に追跡します。課題の成績が上がることはよくありますが、知能や日常の集中への遠転移にはいまも議論があります。A キー＝位置が同じ、L キー＝文字が同じで、両方同時に押すこともできます。ガイドとあわせて、現実的な期待を持ちましょう。',
      tips: [
        'ウォームアップの試行では答える必要はありません。位置は A キー、文字は L キーです',
        'どちらも違う場合は何も押しません。二つのキーを同時に押すこともできます',
        '2-Back と短めの試行数から始め、正確さを優先しましょう',
        '一回だけのまぐれではなく、進歩グラフを見ましょう',
        '詳しいルールと転移をめぐる議論は N-Back ガイドを参照してください',
      ],
      toolAppName: 'Dual N-Back トレーニング',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '作業記憶の基礎',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '注意のアンカー',
      planHref: '/plans/21-day-focus/',
      planLabel: '21日集中再構築',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'N-Back / Dual N-Back ガイド',
    },
    ko: {
      title: 'Dual N-Back',
      description:
        '온라인 Dual N-Back: 위치와 글자가 N단계 전과 같은지 동시에 판단하는 이중 채널 작업기억 훈련입니다. 진행 곡선과 근거 설명을 함께 제공합니다.',
      focus: '이중 채널 작업기억',
      summary:
        'Dual N-Back은 공간 위치와 글자 순서를 동시에 추적합니다. 과제 성적이 오르는 것은 흔하지만, 지능이나 일상 집중으로의 원거리 전이는 여전히 논쟁 중입니다. A=위치 같음, L=글자 같음이며 동시에 누를 수 있습니다. 가이드와 함께 합리적인 기대를 세우세요.',
      tips: [
        '워밍업 시행에는 답하지 않아도 됩니다. 위치는 A, 글자는 L',
        '둘 다 다르면 누르지 않고, 두 키를 동시에 누를 수도 있습니다',
        '2-Back과 짧은 시행부터 시작하고 정확도를 우선하세요',
        '한 번의 운 좋은 기록보다 진행 곡선을 보세요',
        '전체 규칙과 전이 논쟁은 N-Back 가이드를 참고하세요',
      ],
      toolAppName: 'Dual N-Back 훈련',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '작업기억 기초',
      methodHref: '/methods/attention-anchors/',
      methodLabel: '주의 닻',
      planHref: '/plans/21-day-focus/',
      planLabel: '21일 집중 재구축',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'N-Back / Dual N-Back 가이드',
    },
    ru: {
      title: 'Dual N-Back',
      description:
        'Онлайн Dual N-Back: одновременно сравнивайте позицию и букву с N шагами назад — двухканальная тренировка рабочей памяти с кривой прогресса.',
      focus: 'Двухканальная рабочая память',
      summary:
        'Dual N-Back одновременно отслеживает пространственную позицию и последовательность букв. Рост результатов в самом задании — обычное дело; дальний перенос на интеллект или повседневную концентрацию по-прежнему спорен. A — совпала позиция, L — совпала буква; можно нажимать обе клавиши одновременно. Используйте вместе с руководством, чтобы сформировать реалистичные ожидания.',
      tips: [
        'В разминочных попытках отвечать не нужно; позиция — клавиша A, буква — клавиша L',
        'Если ничего не совпало, ничего не нажимайте; можно нажать обе клавиши одновременно',
        'Начинайте с 2-Back и коротких подходов; точность в приоритете',
        'Смотрите на кривую прогресса, а не на одну случайную удачу',
        'Полные правила и споры о переносе — в руководстве по N-Back',
      ],
      toolAppName: 'Тренировка Dual N-Back',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Основы рабочей памяти',
      methodHref: '/methods/attention-anchors/',
      methodLabel: 'Якоря внимания',
      planHref: '/plans/21-day-focus/',
      planLabel: '21 день восстановления фокуса',
      evidenceHref: '/guides/nback-guide/',
      evidenceLabel: 'Руководство по N-Back / Dual N-Back',
    },
  },
  sudoku: {
    zh: {
      title: '数独',
      description:
        '在线轻量数独：9×9 填数练习逻辑推理与工作记忆。含本地成绩；技巧评级、教练提示与杀手数独见专业站 SudokuX（sudokux.pro）。',
      focus: '逻辑推理',
      summary:
        '数独练的是约束满足与工作记忆：在行、列、宫不重复的规则下推理填数。本站提供简单/中等/困难练习与本地最佳用时；完整技巧阶梯、教练提示与每日挑战请用 SudokuX。',
      tips: [
        '点击格子后用数字键或底部数字盘填入；Delete/Backspace 清除',
        '方向键移动选中格；Space 开新一局',
        '先选易局求稳，再提高难度；错误会计入本局',
        '专业技巧评级、教练模式与杀手数独见 SudokuX（sudokux.pro）',
        '证据与合理预期见「数独指南」',
      ],
      toolAppName: '数独训练',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '工作记忆基础',
      methodHref: '/methods/offline-drills/',
      methodLabel: '离线纸笔练习',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: '数独指南',
    },
    en: {
      title: 'Sudoku',
      description:
        'Lite online Sudoku for logic and working memory. Local best times; technique ratings, coach hints, and Killer Sudoku on SudokuX (sudokux.pro).',
      focus: 'Logic',
      summary:
        'Sudoku trains constraint reasoning and working memory on a 9×9 grid. This site is a simple practice build with easy/medium/hard and local scores; full coach mode lives on SudokuX.',
      tips: [
        'Select a cell, then use 1–9 or the pad; Delete/Backspace clears',
        'Arrow keys move; Space starts a new puzzle',
        'Start easy, then raise difficulty; wrong digits count as errors',
        'Technique ratings and coach hints on SudokuX (sudokux.pro)',
        'See the Sudoku guide for evidence and expectations',
      ],
      toolAppName: 'Sudoku training',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Working memory basics',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Offline drills',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: 'Sudoku guide',
    },
    es: {
      title: 'Sudoku',
      description:
        'Sudoku ligero en línea para la lógica y la memoria de trabajo, con récords locales. Técnicas, pistas de coach y Killer Sudoku en SudokuX (sudokux.pro).',
      focus: 'Lógica',
      summary:
        'El sudoku entrena el razonamiento con restricciones y la memoria de trabajo: deduces cifras sin repetir en fila, columna ni caja de 3×3. Este sitio ofrece práctica fácil, media y difícil con mejores tiempos locales; la escalera completa de técnicas, las pistas de coach y los retos diarios están en SudokuX.',
      tips: [
        'Selecciona una casilla y usa las teclas 1–9 o el teclado numérico inferior; Supr/Retroceso borra',
        'Las flechas mueven la casilla seleccionada; Espacio inicia una partida nueva',
        'Empieza por partidas fáciles para ganar estabilidad y luego sube la dificultad; las cifras erróneas cuentan como errores',
        'Valoración de técnicas, modo coach y Killer Sudoku en SudokuX (sudokux.pro)',
        'Consulta la guía de sudoku para la evidencia y las expectativas razonables',
      ],
      toolAppName: 'Entrenamiento de sudoku',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Memoria de trabajo',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Ejercicios sin pantalla',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: 'Guía de sudoku',
    },
    ja: {
      title: '数独',
      description:
        'オンラインの軽量版数独です。9×9 のマスに数字を埋めて、論理的推論と作業記憶を練習します。ローカルの成績付きで、テクニック評価やコーチのヒント、キラー数独は専門サイト SudokuX（sudokux.pro）で利用できます。',
      focus: '論理的推論',
      summary:
        '数独で鍛えるのは制約充足と作業記憶です。行・列・ブロックで数字が重ならないというルールのもとで推論して数字を埋めます。当サイトでは「やさしい／ふつう／むずかしい」の練習とローカルのベストタイムを提供しています。本格的なテクニックの段階、コーチのヒント、デイリーチャレンジは SudokuX をご利用ください。',
      tips: [
        'マスをクリックしてから、数字キーか下の数字パッドで入力します。Delete／Backspace で消去できます',
        '矢印キーで選択中のマスを移動し、Space キーで新しいゲームを始めます',
        'まずはやさしい盤面で安定させてから難易度を上げましょう。ミスはそのゲームの記録に含まれます',
        '本格的なテクニック評価、コーチモード、キラー数独は SudokuX（sudokux.pro）で利用できます',
        '証拠と現実的な期待については「数独ガイド」を参照してください',
      ],
      toolAppName: '数独トレーニング',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '作業記憶の基礎',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'オフライン練習',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: '数独ガイド',
    },
    ko: {
      title: '스도쿠',
      description:
        '온라인 가벼운 스도쿠: 9×9 숫자 채우기로 논리 추론과 작업기억을 연습합니다. 로컬 기록 제공, 기법 등급·코치 힌트·킬러 스도쿠는 SudokuX(sudokux.pro)에서.',
      focus: '논리 추론',
      summary:
        '스도쿠가 훈련하는 것은 제약 충족과 작업기억입니다. 행, 열, 박스에 숫자가 겹치지 않는다는 규칙 아래 추론해 채웁니다. 이 사이트는 쉬움/보통/어려움 연습과 로컬 최고 기록을 제공하며, 전체 기법 단계, 코치 힌트, 일일 도전은 SudokuX를 이용하세요.',
      tips: [
        '칸을 누른 뒤 숫자 키나 하단 숫자판으로 입력하고, Delete/Backspace로 지웁니다',
        '방향키로 선택 칸을 옮기고, Space로 새 판을 시작합니다',
        '쉬운 판으로 안정감을 먼저 잡고 난이도를 올리세요. 실수는 그 판에 기록됩니다',
        '전문 기법 등급, 코치 모드, 킬러 스도쿠는 SudokuX(sudokux.pro)에서 이용하세요',
        '근거와 합리적인 기대는 「스도쿠 가이드」를 참고하세요',
      ],
      toolAppName: '스도쿠 훈련',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '작업기억 기초',
      methodHref: '/methods/offline-drills/',
      methodLabel: '오프라인 연습',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일 리셋',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: '스도쿠 가이드',
    },
    ru: {
      title: 'Судоку',
      description:
        'Облегчённое онлайн-судоку 9×9 для логики и рабочей памяти. Локальные результаты; рейтинг техник, подсказки тренера и киллер-судоку — на sudokux.pro.',
      focus: 'Логическое рассуждение',
      summary:
        'Судоку тренирует удовлетворение ограничений и рабочую память: нужно расставлять цифры по правилу «без повторов в строке, столбце и блоке». На сайте есть уровни «лёгкий / средний / сложный» и локальное лучшее время; полную лестницу техник, подсказки тренера и ежедневные испытания ищите на SudokuX.',
      tips: [
        'Выберите клетку и введите цифру с клавиатуры или с панели внизу; Delete/Backspace очищает',
        'Стрелки перемещают выделение; Space начинает новую партию',
        'Сначала добейтесь стабильности на лёгких партиях, потом повышайте сложность; ошибки засчитываются в текущей партии',
        'Профессиональный рейтинг техник, режим тренера и киллер-судоку — на SudokuX (sudokux.pro)',
        'Доказательства и реалистичные ожидания — в «Руководстве по судоку»',
      ],
      toolAppName: 'Тренировка судоку',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Основы рабочей памяти',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Офлайн-упражнения',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
      evidenceHref: '/guides/sudoku-guide/',
      evidenceLabel: 'Руководство по судоку',
    },
  },
  kakuro: {
    zh: {
      title: 'Kakuro',
      description:
        '在线轻量 Kakuro（十字和）：按线索和与不重复规则填数，练习加法约束与工作记忆。本地成绩；每日挑战、技巧百科与可打印见专业站 kakuro.pro。',
      focus: '逻辑推理',
      summary:
        'Kakuro 在黑白格盘上按横/竖 run 的线索和填入 1–9，run 内数字不重复。本站提供简单/中等/困难小题库与本地最佳用时；完整技巧阶梯与每日挑战请用 kakuro.pro。',
      tips: [
        '点击白格后用 1–9 或数字盘填入；Delete 清除',
        '方向键在白格间移动；Space 开新一局',
        '先填唯一组合，再交叉核对',
        '专业技巧、每日盘与可打印见 kakuro.pro',
      ],
      toolAppName: 'Kakuro 训练',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '工作记忆基础',
      methodHref: '/methods/offline-drills/',
      methodLabel: '离线纸笔练习',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
    },
    en: {
      title: 'Kakuro',
      description:
        'Lite online Kakuro (cross sums): fill white cells so each run matches its clue without repeats. Local scores; daily, techniques, and printables on kakuro.pro.',
      focus: 'Logic',
      summary:
        'Kakuro trains sum constraints and working memory. This site is a small practice bank with easy/medium/hard and local best times; full technique content lives on kakuro.pro.',
      tips: [
        'Select a white cell, then use 1–9 or the pad; Delete clears',
        'Arrow keys move between white cells; Space starts a new puzzle',
        'Start with unique combinations, then cross-check runs',
        'Techniques, daily boards, and printables on kakuro.pro',
      ],
      toolAppName: 'Kakuro training',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Working memory basics',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Offline drills',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
    },
    es: {
      title: 'Kakuro',
      description:
        'Kakuro (sumas cruzadas) ligero en línea: rellena las casillas para que cada tramo sume su pista sin repetir cifras. Récords locales; más en kakuro.pro.',
      focus: 'Lógica',
      summary:
        'El kakuro entrena las restricciones de suma y la memoria de trabajo: en cada tramo horizontal o vertical colocas cifras del 1 al 9 que sumen la pista, sin repetir dentro del tramo. Este sitio ofrece un pequeño banco fácil, medio y difícil con mejores tiempos locales; la escalera completa de técnicas y los retos diarios están en kakuro.pro.',
      tips: [
        'Selecciona una casilla blanca y usa las teclas 1–9 o el teclado numérico; Supr borra',
        'Las flechas mueven entre casillas blancas; Espacio inicia una partida nueva',
        'Rellena primero las combinaciones únicas y luego cruza la información entre tramos',
        'Técnicas, tableros diarios y versiones imprimibles en kakuro.pro',
      ],
      toolAppName: 'Entrenamiento de kakuro',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Memoria de trabajo',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Ejercicios sin pantalla',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
    },
    ja: {
      title: 'カックロ',
      description:
        'オンラインの軽量版カックロです。ヒントの合計と重複なしのルールに従って数字を埋め、足し算の制約と作業記憶を練習します。デイリーチャレンジ、テクニック百科、印刷用の盤面は専門サイト kakuro.pro で利用できます。',
      focus: '論理的推論',
      summary:
        'カックロでは、黒と白のマスでできた盤面の横・縦の列（ラン）ごとに、ヒントの合計になるよう 1〜9 を入れます。同じランの中で数字は重複できません。当サイトでは「やさしい／ふつう／むずかしい」の小さな問題集とローカルのベストタイムを提供しています。本格的なテクニックの段階とデイリーチャレンジは kakuro.pro をご利用ください。',
      tips: [
        '白いマスをクリックしてから、1〜9 のキーか数字パッドで入力します。Delete で消去できます',
        '矢印キーで白いマスの間を移動し、Space キーで新しいゲームを始めます',
        'まず組み合わせが一通りしかないところを埋め、それから縦横で照らし合わせましょう',
        '本格的なテクニック、デイリー盤面、印刷用の盤面は kakuro.pro で利用できます',
      ],
      toolAppName: 'カックロトレーニング',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '作業記憶の基礎',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'オフライン練習',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
    },
    ko: {
      title: '카쿠로',
      description:
        '온라인 가벼운 카쿠로: 단서의 합과 중복 금지 규칙에 따라 숫자를 채우며 덧셈 제약과 작업기억을 연습합니다. 일일 도전과 인쇄용 퍼즐은 kakuro.pro에서.',
      focus: '논리 추론',
      summary:
        '카쿠로는 흑백 칸 보드에서 가로/세로 줄의 단서 합에 맞게 1–9를 채우며, 한 줄 안의 숫자는 겹치면 안 됩니다. 이 사이트는 쉬움/보통/어려움 소규모 문제와 로컬 최고 기록을 제공하며, 전체 기법 단계와 일일 도전은 kakuro.pro를 이용하세요.',
      tips: [
        '흰 칸을 누른 뒤 1–9 키나 숫자판으로 입력하고, Delete로 지웁니다',
        '방향키로 흰 칸 사이를 이동하고, Space로 새 판을 시작합니다',
        '조합이 하나뿐인 줄을 먼저 채운 뒤 가로세로를 교차 확인하세요',
        '전문 기법, 일일 퍼즐, 인쇄용 퍼즐은 kakuro.pro에서 이용하세요',
      ],
      toolAppName: '카쿠로 훈련',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '작업기억 기초',
      methodHref: '/methods/offline-drills/',
      methodLabel: '오프라인 연습',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일 리셋',
    },
    ru: {
      title: 'Какуро',
      description:
        'Облегчённое онлайн-какуро: заполняйте клетки по суммам-подсказкам без повторов. Локальные результаты; ежедневные поля и техники — на kakuro.pro.',
      focus: 'Логическое рассуждение',
      summary:
        'В какуро нужно вписывать цифры 1–9 в белые клетки так, чтобы каждая горизонтальная и вертикальная группа давала сумму из подсказки, а цифры внутри группы не повторялись. Это тренирует ограничения на сложение и рабочую память. На сайте — небольшой банк задач «лёгкий / средний / сложный» и локальное лучшее время; полную лестницу техник и ежедневные испытания ищите на kakuro.pro.',
      tips: [
        'Выберите белую клетку и введите 1–9 с клавиатуры или с панели; Delete очищает',
        'Стрелки перемещают между белыми клетками; Space начинает новую партию',
        'Сначала заполняйте группы с единственно возможной комбинацией, затем перепроверяйте пересечения',
        'Профессиональные техники, ежедневные поля и версии для печати — на kakuro.pro',
      ],
      toolAppName: 'Тренировка какуро',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Основы рабочей памяти',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Офлайн-упражнения',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
    },
  },
  nerdle: {
    zh: {
      title: 'Nerdle 算式猜谜',
      description:
        '在线轻量 Nerdle：6 次内猜出 8 个字符的隐藏算式，绿/紫/灰提示引导推理，练习心算与工作记忆。本地成绩；每日题、无限练习与多种盘面见专业站 nerdle.pro。',
      focus: '数字推理',
      summary:
        'Nerdle 是「数字版 Wordle」：每次输入一个成立的 8 字符算式（含一个 =，先乘除后加减），根据颜色反馈缩小范围。它练的是心算、假设检验与把多条线索同时放在脑中的工作记忆。本站提供简单/中等/困难小题库与本地最佳用时；每日挑战与 Mini/Maxi 等模式请用 nerdle.pro。',
      tips: [
        '键盘直接输入数字和 + - * / =，Enter 提交，Backspace 退格',
        '绿色=位置正确，紫色=存在但位置不对，灰色=不在算式中',
        '第一猜尽量覆盖多种数字与运算符，再根据颜色收敛',
        'Space 开新一局；每日题与更多盘面见 nerdle.pro',
      ],
      toolAppName: 'Nerdle 算式训练',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '工作记忆基础',
      methodHref: '/methods/offline-drills/',
      methodLabel: '离线纸笔练习',
      planHref: '/plans/7-day-reset/',
      planLabel: '7 日重置',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Nerdle 指南',
    },
    en: {
      title: 'Nerdle',
      description:
        'Lite online Nerdle: guess the hidden 8-character equation in 6 tries with color clues. Trains mental math and working memory; daily puzzles on nerdle.pro.',
      focus: 'Numeric reasoning',
      summary:
        'Nerdle is Wordle for numbers: every guess must be a valid 8-character equation with one equals sign (× ÷ before + −), and color clues narrow the answer. It exercises mental math, hypothesis testing, and holding several constraints in working memory. This site offers a small easy/medium/hard bank with local best times; daily challenges and Mini/Maxi modes live on nerdle.pro.',
      tips: [
        'Type digits and + - * / = on your keyboard; Enter submits, Backspace deletes',
        'Green = right spot, purple = wrong spot, gray = not in the equation',
        'Open with a guess that covers many digits and operators, then narrow down',
        'Space starts a new puzzle; daily puzzles and more boards on nerdle.pro',
      ],
      toolAppName: 'Nerdle training',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Working memory basics',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Offline drills',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-day reset',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Nerdle guide',
    },
    es: {
      title: 'Nerdle',
      description:
        'Nerdle ligero en línea: adivina la ecuación oculta de 8 caracteres en 6 intentos con pistas de color. Cálculo mental y memoria; retos en nerdle.pro.',
      focus: 'Razonamiento numérico',
      summary:
        'Nerdle es el Wordle de los números: cada intento debe ser una ecuación válida de 8 caracteres con un signo igual (× ÷ antes que + −) y los colores acotan la respuesta. Ejercita el cálculo mental, la comprobación de hipótesis y la memoria de trabajo necesaria para mantener varias pistas a la vez. Aquí hay un banco fácil/medio/difícil con mejores tiempos locales; el reto diario y los modos Mini/Maxi están en nerdle.pro.',
      tips: [
        'Escribe dígitos y + - * / = con el teclado; Enter envía y Retroceso borra',
        'Verde = posición correcta, morado = está pero en otra posición, gris = no está en la ecuación',
        'Empieza con una ecuación que cubra muchos dígitos y operadores, y luego acota según los colores',
        'Espacio inicia otra partida; el reto diario y más tableros están en nerdle.pro',
      ],
      toolAppName: 'Entrenamiento con Nerdle',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Memoria de trabajo',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Ejercicios sin pantalla',
      planHref: '/plans/7-day-reset/',
      planLabel: 'Reinicio de 7 días',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Guía de Nerdle',
    },
    ja: {
      title: 'Nerdle（数式当て）',
      description:
        'オンラインの軽量版 Nerdle です。8 文字の隠れた数式を 6 回以内に当て、緑・紫・灰のヒントで推理しながら暗算と作業記憶を練習します。デイリー問題、無制限練習、さまざまな盤面は専門サイト nerdle.pro で利用できます。',
      focus: '数的推論',
      summary:
        'Nerdle は「数字版 Wordle」です。毎回、成り立つ 8 文字の数式（= を 1 つ含み、掛け算・割り算は足し算・引き算より先に計算）を入力し、色のフィードバックをもとに答えを絞り込みます。鍛えられるのは、暗算、仮説の検証、そして複数の手がかりを同時に頭に置いておく作業記憶です。当サイトでは「やさしい／ふつう／むずかしい」の小さな問題集とローカルのベストタイムを提供しています。デイリーチャレンジや Mini/Maxi などのモードは nerdle.pro をご利用ください。',
      tips: [
        'キーボードから数字と + - * / = を直接入力し、Enter で送信、Backspace で 1 文字消去します',
        '緑＝位置も正しい、紫＝式に含まれるが位置が違う、灰＝式に含まれない',
        '最初の推測ではできるだけ多くの種類の数字と演算子を使い、それから色をもとに絞り込みましょう',
        'Space キーで新しいゲームを始めます。デイリー問題やほかの盤面は nerdle.pro で利用できます',
      ],
      toolAppName: 'Nerdle 数式トレーニング',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '作業記憶の基礎',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'オフライン練習',
      planHref: '/plans/7-day-reset/',
      planLabel: '7日リセット',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Nerdle ガイド',
    },
    ko: {
      title: 'Nerdle (수식 맞히기)',
      description:
        '가벼운 온라인 Nerdle: 숨겨진 8글자 수식을 6번 안에 맞히세요. 초록/보라/회색 힌트로 추론하며 암산과 작업기억을 훈련합니다. 일일 퍼즐과 다른 보드는 nerdle.pro.',
      focus: '수리 추론',
      summary:
        'Nerdle은 숫자판 Wordle입니다. 매번 =가 하나인 성립하는 8글자 수식(× ÷가 + −보다 먼저)을 입력하고 색 힌트로 답을 좁힙니다. 암산, 가설 검증, 여러 단서를 머릿속에 동시에 유지하는 작업기억을 훈련합니다. 이 사이트는 쉬움/보통/어려움 소규모 문제와 로컬 최고 기록을 제공하며, 일일 도전과 Mini/Maxi 모드는 nerdle.pro에 있습니다.',
      tips: [
        '키보드로 숫자와 + - * / = 입력, Enter 제출, Backspace 삭제',
        '초록=위치까지 정답, 보라=위치가 다름, 회색=식에 없음',
        '첫 시도는 다양한 숫자와 연산자를 넣어 정보를 모으세요',
        'Space로 새 판; 일일 퍼즐과 더 많은 보드는 nerdle.pro',
      ],
      toolAppName: 'Nerdle 훈련',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: '작업기억 기초',
      methodHref: '/methods/offline-drills/',
      methodLabel: '오프라인 연습',
      planHref: '/plans/7-day-reset/',
      planLabel: '7일 리셋',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Nerdle 가이드',
    },
    ru: {
      title: 'Nerdle',
      description:
        'Облегчённый Nerdle: угадайте уравнение из 8 символов за 6 попыток по цветовым подсказкам. Устный счёт и рабочая память; ежедневные задачи — на nerdle.pro.',
      focus: 'Числовое рассуждение',
      summary:
        'Nerdle — это «Wordle для чисел»: каждая попытка должна быть верным уравнением из 8 символов с одним знаком = (умножение и деление выполняются раньше сложения и вычитания), а цветовые подсказки сужают круг вариантов. Игра тренирует устный счёт, проверку гипотез и удержание нескольких подсказок в рабочей памяти одновременно. На сайте — небольшой банк задач «лёгкий / средний / сложный» и локальное лучшее время; ежедневные испытания и режимы Mini/Maxi — на nerdle.pro.',
      tips: [
        'Вводите цифры и + - * / = прямо с клавиатуры; Enter — отправить, Backspace — стереть',
        'Зелёный — символ на верном месте, фиолетовый — символ есть, но не на своём месте, серый — символа нет в уравнении',
        'В первой попытке постарайтесь охватить как можно больше разных цифр и операторов, затем сужайте круг по цветам',
        'Space начинает новую партию; ежедневные головоломки и другие поля — на nerdle.pro',
      ],
      toolAppName: 'Тренировка уравнений Nerdle',
      principleHref: '/principles/working-memory-basics/',
      principleLabel: 'Основы рабочей памяти',
      methodHref: '/methods/offline-drills/',
      methodLabel: 'Офлайн-упражнения',
      planHref: '/plans/7-day-reset/',
      planLabel: '7-дневная перезагрузка',
      evidenceHref: '/guides/nerdle-guide/',
      evidenceLabel: 'Руководство по Nerdle',
    },
  },
};

function lp(locale: Locale, path: string) {
  return localePath(locale, path);
}

export function getToolPage(slug: ToolSlug, locale: Locale): ToolPageConfig {
  const base = configs[slug][locale];
  return {
    slug,
    ...base,
    principleHref: lp(locale, base.principleHref),
    methodHref: base.methodHref ? lp(locale, base.methodHref) : undefined,
    planHref: base.planHref ? lp(locale, base.planHref) : undefined,
    evidenceHref: base.evidenceHref ? lp(locale, base.evidenceHref) : undefined,
  };
}

export const TOOL_SLUGS: ToolSlug[] = [
  'schulte',
  'reaction',
  'n-back',
  'dual-nback',
  'stroop',
  'focus-timer',
  'sudoku',
  'kakuro',
  'nerdle',
];

export function toolCanonical(slug: ToolSlug): string {
  return `/tools/${slug}/`;
}
