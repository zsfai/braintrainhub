import type { FaqItem } from '../lib/seo-schemas';
import type { Locale } from './types';

const zh: FaqItem[] = [
  {
    question: 'BrainTrainLab 是医疗或心理治疗网站吗？',
    answer:
      '不是。本站提供认知训练工具、行为与认知科学科普及可执行习惯计划，不构成医疗、心理咨询或诊断建议。若有持续困扰，请寻求合格专业人士帮助。',
  },
  {
    question: '刷短视频后注意力变差，可以先做什么？',
    answer:
      '优先做两件事：收束数字环境（减少随手可点的短视频入口），以及用短时间可完成的训练建立节律，例如专注计时或舒尔特方格轻量练习，再阅读「刷短视频后如何重建专注」指南理解机制。',
  },
  {
    question: '认知训练有没有用？能提高智商吗？',
    answer:
      '练什么通常会涨什么（近迁移）较明确；迁移到智商、学业或广泛日常专注（远迁移）证据较弱或有争议。请把工具当作专项练习与节律辅助，并阅读「认知训练证据」指南。',
  },
  {
    question: 'N-Back 和 Dual N-Back 有什么区别？',
    answer:
      'N-Back 追踪单一刺激流（如字母）；Dual N-Back 同时追踪位置与字母两个通道，负荷更高。两者都主要用于工作记忆更新练习，不是医疗干预。详见 N-Back 指南。',
  },
  {
    question: '建议多久练一次、每次多久？',
    answer:
      '多数人更适合每天或隔天 5–15 分钟、能完成一组就停，而不是偶发猛练。计划页提供 7 日 / 21 日 / 四周节奏；短而规律优先。',
  },
  {
    question: '网站上的训练成绩保存在哪里？',
    answer:
      '各工具的最近成绩、会话摘要与进步曲线数据保存在你的浏览器 localStorage 中，不上传服务器。换设备或清空站点数据会丢失记录。',
  },
  {
    question: '儿童或青少年可以使用吗？',
    answer:
      '工具本身是教育向的轻量练习，但本站不做年龄分级评估或教育诊断。未成年人使用请由监护人判断时长与内容是否合适，并避免当作学业补救或医疗手段。',
  },
  {
    question: '这和 ADHD 治疗有什么关系？',
    answer:
      '本站不诊断、不治疗 ADHD 或其他精神/神经发育相关状况。若你怀疑自己或家人有临床问题，请咨询合格专业人士。本站内容仅讨论一般性的专注练习与数字习惯。',
  },
  {
    question: '舒尔特方格为什么要链到 schultetable.pro？',
    answer:
      '本站提供轻量舒尔特练习与进步曲线；毫秒级计时、多模式与打印等专业功能由 Schulte Table Pro 提供。',
  },
  {
    question: '数独为什么要链到 sudokux.pro？',
    answer:
      '本站提供轻量数独练习与本地成绩；技巧评级难度、教练提示、杀手数独与技巧百科等专业功能由 SudokuX（Sudiku）提供。',
  },
  {
    question: '训练计划应如何入门？',
    answer:
      '若感觉失控明显，可从「7 日重置」停损；想系统推进可选「21 日专注重建」或「四周综合」。短而规律优于偶发猛练，且不要用加练惩罚自己。',
  },
  {
    question: '内容多久更新？依据是什么？',
    answer:
      '原理、指南与术语会随证据综述与产品迭代更新；文内「更新于」日期与参考文献块标明主要依据。我们优先引用同行评议论文与权威综述，并明确近/远迁移边界。',
  },
  {
    question: '如何联系你们或反馈错误？',
    answer:
      '可通过站点 About 页公布的联系方式反馈笔误、死链或证据表述问题。我们会按编辑原则核对后修正。',
  },
];

const en: FaqItem[] = [
  {
    question: 'Is BrainTrainLab a medical or therapy site?',
    answer:
      'No. We offer cognitive drills, behavioral science explainers, and habit plans—not diagnosis, treatment, or clinical advice. Seek qualified help if you are struggling.',
  },
  {
    question: 'Attention feels worse after short videos—what first?',
    answer:
      'Tighten your digital environment and add short, finishable sessions—focus timer or light Schulte—plus our short-video focus reset guide.',
  },
  {
    question: 'Does cognitive training work? Will it raise IQ?',
    answer:
      'Near transfer (better at what you practice) is usually clear; far transfer to IQ, grades, or broad everyday focus is weak or debated. Treat tools as specific practice and rhythm aids—see our evidence guide.',
  },
  {
    question: 'N-Back vs Dual N-Back?',
    answer:
      'N-Back tracks one stream (e.g., letters). Dual N-Back tracks position and letter together. Both train working-memory updating, not medical care. See the N-Back guide.',
  },
  {
    question: 'How often and how long should I train?',
    answer:
      'Most people do better with 5–15 minutes daily or every other day than rare marathon sessions. Use the 7-day / 21-day / 4-week plans for rhythm.',
  },
  {
    question: 'Where are scores saved?',
    answer:
      'In your browser localStorage only—including recent sessions and progress curves. Nothing is uploaded. New device or cleared data means lost records.',
  },
  {
    question: 'Can children or teens use this?',
    answer:
      'Tools are educational lite drills, not age-graded assessments. Guardians should decide fit and duration; do not treat them as academic remediation or medical therapy.',
  },
  {
    question: 'How does this relate to ADHD?',
    answer:
      'We do not diagnose or treat ADHD or other clinical conditions. If you suspect a clinical issue, consult qualified professionals. Our content covers general focus practice and digital habits only.',
  },
  {
    question: 'Why link Schulte to schultetable.pro?',
    answer:
      'This site is a light Schulte build with local progress; millisecond timing, modes, and print kits live on Schulte Table Pro.',
  },
  {
    question: 'Why link Sudoku to sudokux.pro?',
    answer:
      'This site is a lite Sudoku practice with local scores; technique ratings, coach hints, Killer Sudoku, and the encyclopedia live on SudokuX (Sudiku).',
  },
  {
    question: 'How should I start a plan?',
    answer:
      'If things feel out of control, try the 7-day reset; for structure, 21-day focus or 4-week blend. Short and regular beats occasional intensity.',
  },
  {
    question: 'How often is content updated, and on what basis?',
    answer:
      'Guides and principles update with evidence reviews and product changes. “Updated” dates and reference blocks show sources. We prefer peer-reviewed papers and state near/far transfer limits clearly.',
  },
  {
    question: 'How can I report errors?',
    answer:
      'Use the contact details on the About page for typos, broken links, or evidence wording issues. We correct after editorial review.',
  },
];

const ja: FaqItem[] = [
  {
    question: 'BrainTrainLab は医療・心理サイトですか？',
    answer: 'いいえ。認知ドリル、科学解説、習慣プランのみで、診断・治療ではありません。',
  },
  {
    question: 'ショート動画の後、何から始めれば？',
    answer: 'デジタル環境を整え、短いセッションとガイドから。',
  },
  {
    question: '認知トレーニングで IQ は上がりますか？',
    answer: '近転移は明確なことが多い一方、IQ などへの遠転移は弱いか議論中です。',
  },
  {
    question: 'N-Back と Dual の違いは？',
    answer: '単一流か位置+文字の二流か。どちらも非医療の WM 練習です。',
  },
  {
    question: 'スコアの保存先は？',
    answer: 'ブラウザの localStorage のみ。',
  },
  {
    question: 'ADHD の治療ですか？',
    answer: 'いいえ。診断・治療は行いません。臨床の心配は専門家へ。',
  },
  {
    question: 'なぜ schultetable.pro へリンク？',
    answer: '軽量版は当サイト。高精度・多モードは Pro へ。',
  },
  {
    question: 'なぜ sudokux.pro へリンク？',
    answer: '軽量数独は当サイト。コーチとテクニック評価は SudokuX（Sudiku）。',
  },
  {
    question: 'プランの始め方は？',
    answer: '7日リセットから。21日・4週間は継続を優先。',
  },
];

const ko: FaqItem[] = [
  {
    question: 'BrainTrainLab는 의료·치료 사이트인가요?',
    answer: '아니요. 인지 드릴·교육·습관 플랜이며 진단·치료가 아닙니다.',
  },
  {
    question: '숏폼 후 집중력이 떨어지면?',
    answer: '디지털 환경 정리와 짧은 세션, 가이드를 함께하세요.',
  },
  {
    question: '인지 훈련이 IQ를 올리나요?',
    answer: '근접 전이는 분명한 편이나 원거리 전이는 약하거나 논쟁적입니다.',
  },
  {
    question: 'N-Back과 Dual 차이는?',
    answer: '단일 스트림 vs 위치+글자. 모두 비의료 WM 연습입니다.',
  },
  {
    question: '점수는 어디에 저장되나요?',
    answer: '브라우저 localStorage에만 저장됩니다.',
  },
  {
    question: 'ADHD 치료인가요?',
    answer: '아니요. 진단·치료를 하지 않습니다.',
  },
  {
    question: '왜 schultetable.pro 링크?',
    answer: '가벼운 슐테는 여기, 전문 기능은 Pro.',
  },
  {
    question: '왜 sudokux.pro 링크?',
    answer: '가벼운 스도쿠는 여기, 코치·기법 등급은 SudokuX(Sudiku).',
  },
  {
    question: '플랜 시작법?',
    answer: '7일 리셋부터. 짧고 규칙적으로.',
  },
];

const es: FaqItem[] = [
  {
    question: '¿BrainTrainLab es un sitio médico o de terapia?',
    answer:
      'No. Ofrecemos ejercicios cognitivos, divulgación y planes de hábitos—no diagnóstico ni tratamiento clínico.',
  },
  {
    question: 'Tras los vídeos cortos, ¿por dónde empezar?',
    answer: 'Ordena el entorno digital y añade sesiones cortas más la guía de reinicio de foco.',
  },
  {
    question: '¿El entrenamiento cognitivo sube el CI?',
    answer:
      'La transferencia cercana suele ser clara; la lejana a CI o foco cotidiano es débil o debatida.',
  },
  {
    question: '¿N-Back vs Dual N-Back?',
    answer: 'Un flujo frente a posición+letra. Ambos son práctica de MT, no medicina.',
  },
  {
    question: '¿Dónde se guardan las puntuaciones?',
    answer: 'Solo en el localStorage del navegador.',
  },
  {
    question: '¿Trata el TDAH?',
    answer: 'No diagnosticamos ni tratamos TDAH u otras condiciones clínicas.',
  },
  {
    question: '¿Por qué enlazar Schulte a schultetable.pro?',
    answer: 'Aquí hay versión ligera; Pro tiene tiempo al ms y más modos.',
  },
  {
    question: '¿Por qué enlazar Sudoku a sudokux.pro?',
    answer: 'Aquí hay Sudoku ligero; coach y técnicas avanzadas están en SudokuX (Sudiku).',
  },
  {
    question: '¿Cómo empezar un plan?',
    answer: 'Reinicio de 7 días si hay descontrol; 21 días o 4 semanas para estructura.',
  },
];

const ru: FaqItem[] = [
  {
    question: 'Это медицинский сайт?',
    answer: 'Нет. Только тренировки, обзоры и планы привычек—не лечение и не диагностика.',
  },
  {
    question: 'Внимание хуже после ленты—с чего начать?',
    answer: 'Упростите среду и добавьте короткие сессии плюс гайд по сбросу фокуса.',
  },
  {
    question: 'Повышает ли тренировка IQ?',
    answer: 'Близкий перенос обычно ясен; далёкий к IQ или повседневному фокусу слаб или спорен.',
  },
  {
    question: 'N-Back и Dual N-Back?',
    answer: 'Один поток vs позиция+буква. Оба — практика WM, не медицина.',
  },
  {
    question: 'Где хранятся результаты?',
    answer: 'Только в localStorage браузера.',
  },
  {
    question: 'Это лечение СДВГ?',
    answer: 'Нет. Мы не диагностируем и не лечим СДВГ.',
  },
  {
    question: 'Зачем ссылка на schultetable.pro?',
    answer: 'Здесь лёгкая версия; полный функционал — на Pro.',
  },
  {
    question: 'Зачем ссылка на sudokux.pro?',
    answer: 'Здесь лёгкое судоку; коуч и рейтинг техник — на SudokuX (Sudiku).',
  },
  {
    question: 'С чего начать план?',
    answer: 'С 7-дневного сброса; дальше 21 день или 4 недели.',
  },
];

const map: Record<Locale, FaqItem[]> = { zh, en, es, ja, ko, ru };

export function getFaqs(locale: Locale): FaqItem[] {
  return map[locale] ?? zh;
}
