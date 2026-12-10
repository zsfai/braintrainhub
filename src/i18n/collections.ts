import type { Locale } from './types';
import type { ContentKind } from '../lib/content';

type CollectionCopy = { title: string; description: string; lead: string; toolsDirectAnswer?: string };

const data: Record<ContentKind | 'tools', Record<Locale, CollectionCopy>> = {
  principles: {
    zh: {
      title: '原理科普',
      description: '用专业科普语言理解注意力、奖赏回路、认知负荷、工作记忆与节律——不做医疗承诺。',
      lead: '理解机制，才能选对练习。以下文章只做认知与行为科普，帮助你建立正确心智模型。',
    },
    en: {
      title: 'Principles',
      description: 'Attention, reward loops, load, working memory, and rhythm—education, not medicine.',
      lead: 'Understand the mechanisms, then pick drills with intent.',
    },
    es: {
      title: 'Principios',
      description: 'Atención, recompensa, carga, memoria de trabajo y ritmo—educación, no medicina.',
      lead: 'Entiende los mecanismos y elige ejercicios con intención.',
    },
    ja: {
      title: '原理',
      description: '注意・報酬・負荷・WM・リズムの解説（非医療）。',
      lead: '仕組みを理解してから練習を選ぶ。',
    },
    ko: {
      title: '원리',
      description: '주의, 보상, 부하, 작업기억, 리듬—교육 목적.',
      lead: '메커니즘을 이해한 뒤 훈련을 고르세요.',
    },
    ru: {
      title: 'Принципы',
      description: 'Внимание, награда, нагрузка, память, ритм — не медицина.',
      lead: 'Поймите механизмы — тогда выбор упражнений осмыслен.',
    },
  },
  methods: {
    zh: {
      title: '方法手段',
      description: '环境设计、数字极简、离线练习、呼吸节奏与日程锚点——可立即执行的专注重建方法。',
      lead: '方法强调可执行与可重复。先改环境与节奏，再叠加认知训练，阻力会小很多。',
    },
    en: {
      title: 'Methods',
      description: 'Environment design, digital minimalism, offline drills, breath, and daily anchors.',
      lead: 'Executable habits first—environment and rhythm, then cognitive drills.',
    },
    es: {
      title: 'Métodos',
      description: 'Entorno digital, minimalismo, ejercicios offline, respiración y anclas diarias.',
      lead: 'Hábitos ejecutables primero—entorno y ritmo, luego entrenamiento cognitivo.',
    },
    ja: {
      title: '方法',
      description: '環境・デジタル・オフライン・呼吸・日課のアンカー。',
      lead: '実行可能な習慣から。環境とリズムを先に。',
    },
    ko: {
      title: '방법',
      description: '환경, 디지털 미니멀, 오프라인, 호흡, 일과 앵커.',
      lead: '실행 가능한 습관부터—환경과 리듬, 그다음 인지 훈련.',
    },
    ru: {
      title: 'Методы',
      description: 'Среда, цифровой минимализм, офлайн, дыхание, якоря дня.',
      lead: 'Сначала среда и ритм, потом когнитивные упражнения.',
    },
  },
  plans: {
    zh: {
      title: '训练计划',
      description: '7 日重置、21 日专注重建与四周综合计划，把工具、方法与原理串成可执行路径。',
      lead: '选一个符合当前状态的计划开始。短而规律，胜过偶发猛练。',
    },
    en: {
      title: 'Plans',
      description: '7-day reset, 21-day focus rebuild, and 4-week programs.',
      lead: 'Pick a plan that fits now. Short and steady wins.',
    },
    es: {
      title: 'Planes',
      description: 'Reinicio de 7 días, foco de 21 días y programa de 4 semanas.',
      lead: 'Elige un plan que encaje ahora. Corto y constante.',
    },
    ja: {
      title: 'プラン',
      description: '7日・21日・4週間プログラム。',
      lead: '今の状態に合うプランから。短く継続。',
    },
    ko: {
      title: '플랜',
      description: '7일·21일·4주 프로그램.',
      lead: '지금에 맞는 플랜부터. 짧고 꾸준히.',
    },
    ru: {
      title: 'Планы',
      description: '7 дней, 21 день, 4 недели.',
      lead: 'Выберите план под текущее состояние. Регулярность важнее.',
    },
  },
  blog: {
    zh: {
      title: '博客',
      description: '专注力与认知训练的随笔、习惯记录与玩家视角——补充原理与指南，不构成医疗建议。',
      lead: '偏经验与习惯的短文章，链回本站工具与指南；证据边界仍以原理科普与专业指南为准。',
    },
    en: {
      title: 'Blog',
      description: 'Essays on focus habits and cognitive drills—player perspective, not medical advice.',
      lead: 'Short, experience-led posts that link back to tools and guides.',
    },
    es: {
      title: 'Blog',
      description: 'Ensayos sobre hábitos de foco y entrenamiento cognitivo.',
      lead: 'Textos cortos de experiencia con enlaces a herramientas y guías.',
    },
    ja: {
      title: 'ブログ',
      description: '集中の習慣と認知ドリルに関する随筆。',
      lead: '体験ベースの短い記事。ツールとガイドへつなぐ。',
    },
    ko: {
      title: '블로그',
      description: '집중 습관과 인지 훈련에 관한 짧은 글.',
      lead: '경험 중심의 글. 도구와 가이드로 연결.',
    },
    ru: {
      title: 'Блог',
      description: 'Заметки о привычках фокуса и когнитивных упражнениях.',
      lead: 'Короткие тексты от игрока со ссылками на инструменты и гайды.',
    },
  },
  guides: {
    zh: {
      title: '专业指南',
      description: '认知训练证据、N-Back/Dual N-Back、舒尔特方格、数独、Nerdle、短视频专注重置与深度工作指南。',
      lead: '指南把证据、合理预期与可执行步骤写清楚，并链回工具与计划——只做专业科普，不做医疗承诺。',
    },
    en: {
      title: 'Guides',
      description: 'Evidence, N-Back/Dual N-Back, Schulte, Sudoku, Nerdle, short-video focus reset, and deep-work guides.',
      lead: 'Guides clarify evidence, expectations, and next steps—then link back to tools and plans.',
    },
    es: {
      title: 'Guías',
      description: 'Evidencia, N-Back/Dual, Schulte, Sudoku, Nerdle, reinicio tras vídeos cortos y trabajo profundo.',
      lead: 'Evidencia, expectativas y pasos ejecutables—luego vuelves a herramientas y planes.',
    },
    ja: {
      title: 'ガイド',
      description: '証拠、N-Back/Dual、シュルテ、数独、Nerdle、ショート動画後の集中、深い作業。',
      lead: '証拠と期待値、次の一歩を明確にし、ツールとプランへつなぐ。',
    },
    ko: {
      title: '가이드',
      description: '근거, N-Back/Dual, 슐테, 스도쿠, Nerdle, 숏폼 이후 집중, 딥워크.',
      lead: '근거와 기대, 실행 단계를 정리하고 도구·플랜으로 연결합니다.',
    },
    ru: {
      title: 'Гайды',
      description: 'Доказательства, N-Back/Dual, Шульте, судоку, Nerdle, сброс после ленты, глубокая работа.',
      lead: 'Доказательства, ожидания и шаги — затем к инструментам и планам.',
    },
  },
  glossary: {
    zh: {
      title: '术语表',
      description: '注意系统、工作记忆、抑制控制、认知负荷、可变奖赏、神经可塑性、Dual N-Back、舒尔特方格、数独、Nerdle 等术语速查。',
      lead: '用短条目对齐关键概念，方便在原理、指南与工具之间跳转阅读。',
    },
    en: {
      title: 'Glossary',
      description: 'Attention systems, working memory, inhibition, load, variable reward, plasticity, Dual N-Back, Schulte, Sudoku, Nerdle.',
      lead: 'Short definitions that connect principles, guides, and tools.',
    },
    es: {
      title: 'Glosario',
      description: 'Atención, memoria de trabajo, inhibición, carga, recompensa variable, plasticidad, Dual N-Back, Schulte, Sudoku, Nerdle.',
      lead: 'Definiciones breves que conectan principios, guías y herramientas.',
    },
    ja: {
      title: '用語集',
      description: '注意、WM、抑制、負荷、可変報酬、可塑性、Dual N-Back、シュルテ、数独、Nerdle。',
      lead: '原理・ガイド・ツールをつなぐ短い定義。',
    },
    ko: {
      title: '용어집',
      description: '주의, 작업기억, 억제, 부하, 가변 보상, 가소성, Dual N-Back, 슐테, 스도쿠, Nerdle.',
      lead: '원리·가이드·도구를 잇는 짧은 정의.',
    },
    ru: {
      title: 'Глоссарий',
      description: 'Внимание, WM, торможение, нагрузка, переменная награда, пластичность, Dual N-Back, Шульте, судоку, Nerdle.',
      lead: 'Краткие определения, связывающие принципы, гайды и инструменты.',
    },
  },
  tools: {
    zh: {
      title: '训练工具',
      description: '舒尔特方格、反应时、N-Back、Dual N-Back、斯特鲁普、专注会话计时、数独、Kakuro 与 Nerdle——在线认知训练工具合集。',
      lead: '',
      toolsDirectAnswer:
        'BrainTrainLab 提供免费在线认知训练工具（含 Dual N-Back、数独、Kakuro 与 Nerdle），成绩保存在本机；适用于注意力、工作记忆、抑制控制、逻辑推理与专注节律练习，非医疗用途。',
    },
    en: {
      title: 'Training tools',
      description: 'Schulte, reaction time, N-Back, Dual N-Back, Stroop, focus timer, Sudoku, Kakuro, and Nerdle—in-browser drills.',
      lead: '',
      toolsDirectAnswer:
        'Free in-browser cognitive drills including Dual N-Back, Sudoku, Kakuro, and Nerdle; scores stay local. For attention, working memory, inhibition, logic, and rhythm—not medical use.',
    },
    es: {
      title: 'Herramientas',
      description: 'Schulte, reacción, N-Back, Dual N-Back, Stroop, temporizador de foco, Sudoku, Kakuro y Nerdle.',
      lead: '',
      toolsDirectAnswer:
        'Ejercicios gratis en el navegador (incl. Dual N-Back, Sudoku, Kakuro y Nerdle); puntuaciones locales—no uso médico.',
    },
    ja: {
      title: 'ツール',
      description: 'シュルテ、反応、N-Back、Dual N-Back、ストループ、集中タイマー、数独、カックロ、Nerdle。',
      lead: '',
      toolsDirectAnswer: '無料ブラウザドリル（Dual N-Back・数独・カックロ・Nerdle 含む）。スコアはローカル。非医療。',
    },
    ko: {
      title: '훈련 도구',
      description: '슐테, 반응시, N-Back, Dual N-Back, 스트룹, 집중 타이머, 스도쿠, 카쿠로, Nerdle.',
      lead: '',
      toolsDirectAnswer: '무료 브라우저 드릴(Dual N-Back·스도쿠·카쿠로·Nerdle 포함). 점수는 로컬. 비의료.',
    },
    ru: {
      title: 'Инструменты',
      description: 'Шульте, реакция, N-Back, Dual N-Back, Струп, таймер фокуса, судоку, Kakuro и Nerdle.',
      lead: '',
      toolsDirectAnswer: 'Бесплатные упражнения в браузере (включая Dual N-Back, судоку, Kakuro и Nerdle). Локально. Не медицина.',
    },
  },
};

export function collectionCopy(kind: ContentKind | 'tools', locale: Locale): CollectionCopy {
  return data[kind][locale];
}
