import type { Locale } from './types';
import type { ContentKind } from '../lib/content';

type CollectionCopy = { title: string; description: string; lead: string; toolsDirectAnswer?: string };

const data: Record<ContentKind | 'tools', Record<Locale, CollectionCopy>> = {
  principles: {
    zh: {
      title: '原理科普',
      description: '用专业科普语言理解注意力系统、短视频奖赏回路、认知负荷、工作记忆、神经可塑性与睡眠节律，并说明证据边界——不做医疗承诺。',
      lead: '理解机制，才能选对练习。以下文章只做认知与行为科普，帮助你建立正确心智模型。',
    },
    en: {
      title: 'Principles',
      description: 'Attention, reward loops, load, working memory, and rhythm—education, not medicine.',
      lead: 'Understand the mechanisms, then pick drills with intent.',
    },
    es: {
      title: 'Principios',
      description: 'Divulgación rigurosa para entender la atención, el circuito de recompensa, la carga cognitiva, la memoria de trabajo y el ritmo, sin promesas médicas.',
      lead: 'Entender los mecanismos es lo que permite elegir bien la práctica. Estos artículos son divulgación cognitiva y conductual para ayudarte a construir un modelo mental correcto.',
    },
    ja: {
      title: '原理',
      description: '注意、報酬回路、認知負荷、作業記憶、生活リズムを、専門的でわかりやすい科学解説で理解します。医療的な約束はしません。',
      lead: '仕組みを理解してこそ、適切な練習を選べます。以下の記事は認知科学と行動科学の解説に徹し、正しいメンタルモデルを築く手助けをします。',
    },
    ko: {
      title: '원리',
      description: '주의, 보상 회로, 인지 부하, 작업기억, 생활 리듬을 전문적인 교양 해설로 이해합니다. 의료적 약속은 하지 않습니다.',
      lead: '메커니즘을 이해해야 알맞은 연습을 고를 수 있습니다. 아래 글은 인지·행동과학 교양 해설로, 올바른 정신 모델을 세우도록 돕습니다.',
    },
    ru: {
      title: 'Принципы',
      description: 'Научно-популярные статьи о внимании, цикле вознаграждения, когнитивной нагрузке, рабочей памяти и ритме — без медицинских обещаний.',
      lead: 'Только поняв механизмы, можно выбрать подходящие упражнения. Эти статьи — научно-популярные материалы о когнитивной и поведенческой науке, которые помогут выстроить верную мысленную модель.',
    },
  },
  methods: {
    zh: {
      title: '方法手段',
      description: '数字环境设计、数字极简、离线练习、呼吸节奏、注意力锚点与日程节律——今天就能执行的专注重建方法，并与在线训练工具和计划衔接。',
      lead: '方法强调可执行与可重复。先改环境与节奏，再叠加认知训练，阻力会小很多。',
    },
    en: {
      title: 'Methods',
      description: 'Environment design, digital minimalism, offline drills, breath, and daily anchors.',
      lead: 'Executable habits first—environment and rhythm, then cognitive drills.',
    },
    es: {
      title: 'Métodos',
      description: 'Diseño del entorno, minimalismo digital, ejercicios sin pantalla, ritmo respiratorio y anclas diarias: métodos aplicables ya para recuperar el foco.',
      lead: 'Los métodos priorizan lo ejecutable y repetible. Si cambias primero el entorno y el ritmo, y después sumas entrenamiento cognitivo, la resistencia será mucho menor.',
    },
    ja: {
      title: '方法',
      description: '環境設計、デジタルミニマリズム、オフライン練習、呼吸リズム、一日のアンカーなど、すぐに実行できる集中の立て直し方をまとめました。',
      lead: '方法では、実行しやすさと繰り返しやすさを重視しています。まず環境とリズムを変え、そのうえで認知トレーニングを重ねると、抵抗がずっと小さくなります。',
    },
    ko: {
      title: '방법',
      description: '환경 설계, 디지털 미니멀리즘, 오프라인 연습, 호흡 리듬, 일과의 닻까지, 바로 실행할 수 있는 집중 재구축 방법을 모았습니다.',
      lead: '방법은 실행 가능성과 반복 가능성을 중시합니다. 먼저 환경과 리듬을 바꾸고 그 위에 인지 훈련을 더하면 저항이 훨씬 줄어듭니다.',
    },
    ru: {
      title: 'Методы',
      description: 'Проектирование среды, цифровой минимализм, офлайн-упражнения, темп дыхания и якоря дня — методы восстановления фокуса на практике.',
      lead: 'Методы делают упор на выполнимость и повторяемость. Сначала измените среду и ритм, а затем добавляйте когнитивные тренировки — сопротивление будет гораздо меньше.',
    },
  },
  plans: {
    zh: {
      title: '训练计划',
      description: '7 日重置、21 日专注重建与四周综合计划：把在线训练工具、日常方法与科普原理串成每天可执行、可复盘的专注恢复路径。',
      lead: '选一个符合当前状态的计划开始。短而规律，胜过偶发猛练。',
    },
    en: {
      title: 'Plans',
      description: '7-day reset, 21-day focus rebuild, and 4-week programs.',
      lead: 'Pick a plan that fits now. Short and steady wins.',
    },
    es: {
      title: 'Planes',
      description: 'Reinicio de 7 días, reconstrucción del foco en 21 días y plan integral de cuatro semanas: herramientas, métodos y principios en un camino ejecutable.',
      lead: 'Elige un plan que encaje con tu estado actual y empieza. Lo breve y regular gana a los atracones ocasionales de entrenamiento.',
    },
    ja: {
      title: 'プラン',
      description: '7日リセット、21日集中再構築、4週間総合プランで、ツール・方法・原理を実行できる一つの道筋にまとめます。',
      lead: '今の状態に合ったプランを一つ選んで始めましょう。短く規則的な練習は、ときどきの猛練習に勝ります。',
    },
    ko: {
      title: '플랜',
      description: '7일 리셋, 21일 집중 재구축, 4주 종합 플랜으로 도구, 방법, 원리를 하나의 실행 가능한 경로로 엮습니다.',
      lead: '지금 상태에 맞는 플랜 하나를 골라 시작하세요. 짧고 규칙적인 연습이 가끔 몰아서 하는 고강도 연습보다 낫습니다.',
    },
    ru: {
      title: 'Планы',
      description: '7-дневная перезагрузка, 21 день восстановления фокуса и четырёхнедельный план связывают инструменты, методы и принципы в один путь.',
      lead: 'Выберите план, который подходит вашему текущему состоянию, и начните. Короткие регулярные занятия лучше редких интенсивных.',
    },
  },
  blog: {
    zh: {
      title: '博客',
      description: '专注力与认知训练的随笔、习惯记录与玩家视角：数独、N-Back 等日常练习的真实体验，补充原理与指南，不构成医疗建议。',
      lead: '偏经验与习惯的短文章，链回本站工具与指南；证据边界仍以原理科普与专业指南为准。',
    },
    en: {
      title: 'Blog',
      description: 'Essays on focus habits and cognitive drills—player perspective, not medical advice.',
      lead: 'Short, experience-led posts that link back to tools and guides.',
    },
    es: {
      title: 'Blog de concentración',
      description: 'Ensayos sobre concentración y entrenamiento cognitivo, hábitos y la mirada del jugador, como complemento a principios y guías. No es consejo médico.',
      lead: 'Textos breves centrados en la experiencia y los hábitos, con enlaces a las herramientas y guías del sitio; los límites de la evidencia los marcan los principios y las guías.',
    },
    ja: {
      title: 'ブログ',
      description: '集中力と認知トレーニングをめぐるエッセイ、習慣の記録、プレイヤー目線の記事で、原理とガイドを補います。医療上の助言ではありません。',
      lead: '経験と習慣を中心にした短い記事で、当サイトのツールやガイドへつながっています。証拠の範囲については、原理の解説と専門ガイドを基準としてください。',
    },
    ko: {
      title: '블로그',
      description: '집중력과 인지 훈련에 관한 에세이, 습관 기록, 플레이어 관점의 글로 원리와 가이드를 보완합니다. 의료 조언이 아닙니다.',
      lead: '경험과 습관 중심의 짧은 글로, 이 사이트의 도구와 가이드로 이어집니다. 근거의 경계는 원리 해설과 전문 가이드를 기준으로 합니다.',
    },
    ru: {
      title: 'Блог',
      description: 'Эссе о концентрации и когнитивной тренировке, записи о привычках и взгляд игрока — дополнение к принципам и руководствам, не медицинский совет.',
      lead: 'Короткие статьи об опыте и привычках со ссылками на инструменты и руководства сайта; границы доказательств по-прежнему определяют статьи о принципах и профильные руководства.',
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
      description: 'Guías sobre la evidencia del entrenamiento cognitivo, N-Back/Dual N-Back, tabla de Schulte, sudoku, Nerdle, foco tras vídeos cortos y trabajo profundo.',
      lead: 'Las guías explican con claridad la evidencia, las expectativas razonables y los pasos ejecutables, y enlazan con herramientas y planes. Divulgación rigurosa, sin promesas médicas.',
    },
    ja: {
      title: 'ガイド',
      description: '認知トレーニングの証拠、N-Back／Dual N-Back、シュルテ表、数独、Nerdle、ショート動画後の集中リセット、ディープワークの専門ガイドです。',
      lead: 'ガイドでは、証拠、現実的な期待、実行できる手順をはっきりと示し、ツールやプランへつなげます。専門的な科学解説に徹し、医療的な約束はしません。',
    },
    ko: {
      title: '가이드',
      description: '인지 훈련의 근거, N-Back/Dual N-Back, 슐테 표, 스도쿠, Nerdle, 숏폼 이후 집중 회복, 딥워크를 다루는 전문 가이드입니다.',
      lead: '가이드는 근거, 합리적인 기대, 실행 가능한 단계를 분명히 정리하고 도구와 플랜으로 연결합니다. 전문 교양 해설일 뿐 의료적 약속은 하지 않습니다.',
    },
    ru: {
      title: 'Гайды',
      description: 'Руководства: доказательства когнитивной тренировки, N-Back и Dual N-Back, таблица Шульте, судоку, Nerdle, фокус после ленты и глубокая работа.',
      lead: 'Руководства чётко описывают доказательства, реалистичные ожидания и выполнимые шаги и ведут обратно к инструментам и планам — это профессиональная научно-популярная информация без медицинских обещаний.',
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
      description: 'Consulta rápida: sistemas de atención, memoria de trabajo, control inhibitorio, carga cognitiva, recompensa variable, neuroplasticidad, Dual N-Back y más.',
      lead: 'Entradas breves que fijan los conceptos clave para que puedas saltar con facilidad entre principios, guías y herramientas.',
    },
    ja: {
      title: '用語集',
      description: '注意システム、作業記憶、抑制のコントロール、認知負荷、可変報酬、神経可塑性、Dual N-Back、シュルテ表、数独、Nerdle などの用語をすばやく確認できます。',
      lead: '短い項目で重要な概念をそろえ、原理、ガイド、ツールのあいだを行き来しながら読みやすくしています。',
    },
    ko: {
      title: '용어집',
      description: '주의 시스템, 작업기억, 억제 통제, 인지 부하, 가변 보상, 신경가소성, Dual N-Back, 슐테 표, 스도쿠, Nerdle 등 핵심 용어를 빠르게 찾아봅니다.',
      lead: '짧은 항목으로 핵심 개념을 정리해 원리, 가이드, 도구 사이를 오가며 읽기 쉽게 했습니다.',
    },
    ru: {
      title: 'Глоссарий',
      description: 'Системы внимания, рабочая память, тормозный контроль, когнитивная нагрузка, переменное вознаграждение, Dual N-Back, таблица Шульте, судоку, Nerdle.',
      lead: 'Короткие статьи согласуют ключевые понятия, чтобы было удобно переходить между принципами, руководствами и инструментами.',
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
      description: 'Tabla de Schulte, tiempo de reacción, N-Back, Dual N-Back, Stroop, temporizador de foco, sudoku, kakuro y Nerdle: entrenamiento cognitivo en línea.',
      lead: '',
      toolsDirectAnswer:
        'BrainTrainLab ofrece herramientas gratuitas de entrenamiento cognitivo en el navegador (incluidos Dual N-Back, sudoku, kakuro y Nerdle); las puntuaciones se guardan en tu dispositivo. Sirven para practicar atención, memoria de trabajo, control inhibitorio, razonamiento lógico y ritmo de foco; no tienen uso médico.',
    },
    ja: {
      title: 'ツール',
      description: 'シュルテ表、反応時間、N-Back、Dual N-Back、ストループ、集中セッションタイマー、数独、カックロ、Nerdle をそろえたオンライン認知トレーニングツール集です。',
      lead: '',
      toolsDirectAnswer:
        'BrainTrainLab は無料のオンライン認知トレーニングツール（Dual N-Back、数独、カックロ、Nerdle を含む）を提供しており、成績はこの端末に保存されます。注意、作業記憶、抑制のコントロール、論理的推論、集中のリズムの練習用であり、医療目的ではありません。',
    },
    ko: {
      title: '훈련 도구',
      description: '슐테 표, 반응 시간, N-Back, Dual N-Back, 스트룹, 집중 세션 타이머, 스도쿠, 카쿠로, Nerdle까지 온라인 인지 훈련 도구 모음입니다.',
      lead: '',
      toolsDirectAnswer:
        'BrainTrainLab는 무료 온라인 인지 훈련 도구(Dual N-Back, 스도쿠, 카쿠로, Nerdle 포함)를 제공하며 기록은 이 기기에 저장됩니다. 주의, 작업기억, 억제 통제, 논리 추론, 집중 리듬 연습용이며 의료 목적이 아닙니다.',
    },
    ru: {
      title: 'Инструменты',
      description: 'Таблица Шульте, время реакции, N-Back, Dual N-Back, тест Струпа, таймер фокуса, судоку, какуро и Nerdle — когнитивные тренажёры онлайн.',
      lead: '',
      toolsDirectAnswer:
        'BrainTrainLab предлагает бесплатные онлайн-инструменты когнитивной тренировки (включая Dual N-Back, судоку, какуро и Nerdle); результаты хранятся на вашем устройстве. Они подходят для тренировки внимания, рабочей памяти, тормозного контроля, логического рассуждения и ритма концентрации и не предназначены для медицинских целей.',
    },
  },
};

export function collectionCopy(kind: ContentKind | 'tools', locale: Locale): CollectionCopy {
  return data[kind][locale];
}
