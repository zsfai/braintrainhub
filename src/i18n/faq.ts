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
    question: 'Nerdle 是什么？为什么要链到 nerdle.pro？',
    answer:
      'Nerdle 是「数字版 Wordle」：6 次内猜出 8 个字符的隐藏算式，绿色表示位置正确、紫色表示存在但位置不对、灰色表示不在算式中，主要练习心算与工作记忆。本站提供轻量练习题库与本地成绩；每日题、无限练习、Mini/Micro/Maxi 盘面与多语言攻略由 nerdle.pro 提供。',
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
    question: 'What is Nerdle, and why link to nerdle.pro?',
    answer:
      'Nerdle is Wordle for numbers: guess a hidden 8-character equation in 6 tries. Green means right spot, purple means wrong spot, gray means not in the equation; it mainly exercises mental arithmetic and working memory. This site offers a lite practice bank with local scores; daily puzzles, unlimited practice, Mini/Micro/Maxi boards, and multilingual guides live on nerdle.pro.',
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
    answer:
      'いいえ。認知トレーニングツール、行動・認知科学の一般向け解説、実行可能な習慣プランを提供します。医療・心理カウンセリング・診断のアドバイスではありません。つらさが続く場合は、資格を持つ専門家に相談してください。',
  },
  {
    question: 'ショート動画のあと集中しにくくなりました。まず何をすればよいですか？',
    answer:
      'まず二つ：デジタル環境を絞る（手軽にショート動画を開けないようにする）こと、短く完了できる訓練でリズムを作ること（集中タイマーや軽いシュルテなど）。あわせて [ショート動画後の集中再構築ガイド](/ja/guides/short-video-focus-reset/) で仕組みを読んでください。',
  },
  {
    question: '認知トレーニングは効く？IQ は上がる？',
    answer:
      '練習したことへの近転移は比較的明確です。IQ、学業、広い日常の集中への遠転移は弱いか議論があります。ツールは特定の練習とリズム補助と捉え、[認知トレーニングのエビデンス](/ja/guides/cognitive-training-evidence/) ガイドを読んでください。',
  },
  {
    question: 'N-Back と Dual N-Back の違いは？',
    answer:
      'N-Back は一つの刺激系列（例：文字）を追跡します。Dual N-Back は位置と文字の二系列を同時に追跡し、負荷が高くなります。どちらも主に作業記憶の更新練習であり、医療的介入ではありません。詳細は [N-Back ガイド](/ja/guides/nback-guide/) を参照。',
  },
  {
    question: 'どのくらいの頻度・時間で練習するのがよい？',
    answer:
      '多くの人には、たまに長時間やるより、毎日または隔日で 5～15 分、一セット完了できたら止めるほうが向いています。[7日](/ja/plans/7-day-reset/)、[21日](/ja/plans/21-day-focus/)、[4週間](/ja/plans/4-week-reset/) のプランでリズムを組めます。短く規則的を優先してください。',
  },
  {
    question: '訓練の成績はどこに保存される？',
    answer:
      '各ツールの直近の成績、セッション要約、進歩曲線はブラウザの localStorage にのみ保存され、サーバーにはアップロードされません。端末を変えるかサイトデータを消すと記録は失われます。',
  },
  {
    question: '子どもや青少年も使える？',
    answer:
      'ツール自体は教育向けの軽量練習ですが、年齢区分の評価や教育診断は行いません。未成年の利用は保護者が時間と内容の適否を判断し、学業の補習や医療の手段として使わないでください。',
  },
  {
    question: 'ADHD の治療との関係は？',
    answer:
      'ADHD やその他の精神・神経発達に関する診断・治療は行いません。ご自身や家族に臨床的な心配がある場合は専門家に相談してください。当サイトは一般的な集中練習とデジタル習慣のみを扱います。',
  },
  {
    question: 'なぜシュルテは schultetable.pro へリンク？',
    answer:
      '当サイトは軽量なシュルテ練習と進歩曲線を提供します。ミリ秒計測、多モード、印刷用キットなどの専門機能は Schulte Table Pro で提供しています。',
  },
  {
    question: 'なぜ数独は sudokux.pro へリンク？',
    answer:
      '当サイトは軽量な数独練習とローカル成績を提供します。テクニック評価の難易度、コーチヒント、キラー数独、テクニック百科などは SudokuX（Sudiku）側です。',
  },
  {
    question: 'Nerdle とは？なぜ nerdle.pro へリンク？',
    answer:
      'Nerdle は「数字版 Wordle」です。8 文字の隠れた算式を 6 回以内に当てます（緑＝位置も正しい、紫＝含まれるが位置が違う、灰＝含まれない）。主に暗算と作業記憶を練習します。当サイトは軽量な練習問題集とローカル成績を提供し、デイリー問題、無制限練習、Mini/Micro/Maxi 盤面、多言語の攻略ガイドは nerdle.pro で提供しています。',
  },
  {
    question: '訓練プランはどう始める？',
    answer:
      'コントロールを失っている感覚が強いなら、[7日リセット](/ja/plans/7-day-reset/) でまず損切りしましょう。体系的に進めたいなら [21日集中再構築](/ja/plans/21-day-focus/) か [4週間リセット](/ja/plans/4-week-reset/) を選べます。たまの猛練習より短く規則的な練習のほうが効果的で、練習を増やして自分を罰することはしないでください。',
  },
  {
    question: 'コンテンツはどのくらいの頻度で更新？根拠は？',
    answer:
      '原理・ガイド・用語はエビデンスのレビューと製品更新に合わせて更新します。文中の更新日と参考文献で主要根拠を示します。査読論文と権威あるレビューを優先し、近転移と遠転移の境界を明示します。',
  },
  {
    question: '連絡や誤りの報告は？',
    answer:
      'About ページに記載の連絡先から、誤字、リンク切れ、エビデンス表現の問題をお知らせください。編集方針に沿って確認のうえ修正します。',
  },
];

const ko: FaqItem[] = [
  {
    question: 'BrainTrainLab는 의료나 심리 치료 사이트인가요?',
    answer:
      '아니요. 이 사이트는 인지 훈련 도구, 행동·인지과학 교양 해설, 실행 가능한 습관 플랜을 제공하며 의료, 심리 상담 또는 진단 조언이 아닙니다. 어려움이 지속된다면 자격을 갖춘 전문가의 도움을 받으세요.',
  },
  {
    question: '숏폼을 본 뒤 집중력이 떨어졌어요. 무엇부터 하면 되나요?',
    answer:
      '두 가지를 먼저 하세요. 디지털 환경을 정리해 손만 뻗으면 열리는 숏폼 진입로를 줄이고, 짧은 시간에 끝낼 수 있는 훈련으로 리듬을 세우세요. 예를 들어 집중 타이머나 가벼운 슐테 표 연습을 한 뒤 「숏폼 이후 집중 회복」 가이드를 읽고 메커니즘을 이해하면 좋습니다.',
  },
  {
    question: '인지 훈련은 효과가 있나요? IQ를 높일 수 있나요?',
    answer:
      '연습한 과제가 늘어나는 근접 전이는 비교적 분명합니다. 하지만 IQ, 학업 또는 폭넓은 일상 집중으로 옮겨 가는 원거리 전이의 근거는 약하거나 논쟁적입니다. 도구는 특화 연습과 리듬 보조로 여기시고 「인지 훈련 근거」 가이드를 읽어 보세요.',
  },
  {
    question: 'N-Back과 Dual N-Back은 어떻게 다른가요?',
    answer:
      'N-Back은 하나의 자극 흐름(예: 글자)을 추적하고, Dual N-Back은 위치와 글자 두 채널을 동시에 추적하므로 부하가 더 높습니다. 둘 다 주로 작업기억 갱신 연습에 쓰이며 의료적 개입이 아닙니다. 자세한 내용은 N-Back 가이드를 참고하세요.',
  },
  {
    question: '얼마나 자주, 얼마나 길게 훈련해야 하나요?',
    answer:
      '대부분 매일 또는 격일 5–15분, 한 세트를 끝낼 수 있을 때 멈추는 편이 낫습니다. 계획 페이지의 7일/21일/4주 리듬을 쓰세요. 짧고 규칙적이 우선입니다.',
  },
  {
    question: '점수는 어디에 저장되나요?',
    answer:
      '각 도구의 최근 기록, 세션 요약, 진행 곡선은 브라우저 localStorage에만 있으며 서버로 올라가지 않습니다. 기기를 바꾸거나 사이트 데이터를 지우면 기록이 사라집니다.',
  },
  {
    question: '어린이나 청소년도 쓸 수 있나요?',
    answer:
      '도구는 교육용 가벼운 연습이지만 연령 등급 평가나 교육 진단은 하지 않습니다. 미성년자는 보호자가 시간과 내용 적합성을 판단하고, 학업 보충이나 의료 수단으로 쓰지 마세요.',
  },
  {
    question: '이것은 ADHD 치료와 어떤 관계가 있나요?',
    answer:
      '이 사이트는 ADHD나 기타 정신·신경발달 관련 상태를 진단하거나 치료하지 않습니다. 본인이나 가족에게 임상적 문제가 의심된다면 자격을 갖춘 전문가와 상담하세요. 사이트의 내용은 일반적인 집중 연습과 디지털 습관만을 다룹니다.',
  },
  {
    question: '슐테 표는 왜 schultetable.pro로 연결되나요?',
    answer:
      '이 사이트는 가벼운 슐테 표 연습과 진행 곡선을 제공합니다. 밀리초 단위 측정, 다양한 모드, 인쇄 같은 전문 기능은 Schulte Table Pro에서 제공합니다.',
  },
  {
    question: '스도쿠는 왜 sudokux.pro로 연결되나요?',
    answer:
      '이 사이트는 가벼운 스도쿠 연습과 로컬 기록을 제공합니다. 기법 기반 난이도 등급, 코치 힌트, 킬러 스도쿠, 기법 백과 같은 전문 기능은 SudokuX(Sudiku)에서 제공합니다.',
  },
  {
    question: 'Nerdle이란 무엇이고, 왜 nerdle.pro로 연결되나요?',
    answer:
      'Nerdle은 ‘숫자판 Wordle’입니다. 숨겨진 8글자 수식을 6번 안에 맞히는 게임으로, 초록색은 위치까지 정답, 보라색은 수식에 있지만 위치가 다름, 회색은 수식에 없음을 뜻하며 주로 암산과 작업기억을 연습합니다. 이 사이트는 가벼운 연습 문제와 로컬 기록을 제공하고, 일일 퍼즐, 무제한 연습, Mini/Micro/Maxi 보드, 다국어 공략은 nerdle.pro에서 제공합니다.',
  },
  {
    question: '훈련 플랜은 어떻게 시작하나요?',
    answer:
      '통제가 크게 무너졌다면 「7일 리셋」으로 손실을 멈추세요. 체계적으로 가려면 「21일 집중 재구축」이나 「4주 종합」을 고르세요. 짧고 규칙적으로, 실패 시 추가 훈련으로 벌하지 마세요.',
  },
  {
    question: '콘텐츠는 얼마나 자주 업데이트되나요? 근거는?',
    answer:
      '원리·가이드·용어는 근거 검토와 제품 변경에 따라 갱신되며, 「업데이트」 날짜와 참고문헌이 주요 근거를 표시합니다. 동료 심사 논문과 권위 있는 리뷰를 우선하며 근접·원거리 전이 경계를 밝힙니다.',
  },
  {
    question: '연락이나 오류 신고는?',
    answer:
      '사이트 소개 페이지에 공개된 연락처로 오탈자, 깨진 링크, 근거 표현의 문제를 알려 주세요. 편집 원칙에 따라 확인한 뒤 수정합니다.',
  },
];

const es: FaqItem[] = [
  {
    question: '¿BrainTrainLab es un sitio médico o de terapia?',
    answer:
      'No. Ofrecemos ejercicios cognitivos, divulgación de ciencia conductual y planes de hábitos, no diagnóstico, tratamiento ni asesoramiento clínico. Si estás pasándolo mal, busca ayuda cualificada.',
  },
  {
    question: 'Tras los vídeos cortos la atención va peor: ¿por dónde empezar?',
    answer:
      'Haz dos cosas primero: ordena el entorno digital (menos accesos a vídeos cortos a un toque) y crea ritmo con sesiones cortas que puedas terminar, como el temporizador de foco o una tabla de Schulte ligera. Después, lee nuestra guía para recuperar el foco tras los vídeos cortos y entender el mecanismo.',
  },
  {
    question: '¿Funciona el entrenamiento cognitivo? ¿Sube el CI?',
    answer:
      'La transferencia cercana (mejorar en lo que practicas) suele ser clara; la transferencia lejana al CI, a las notas o al foco cotidiano amplio es débil o debatida. Trata las herramientas como práctica específica y ayuda de ritmo; consulta nuestra guía de evidencia.',
  },
  {
    question: '¿N-Back frente a Dual N-Back?',
    answer:
      'N-Back sigue un flujo (por ejemplo, letras). Dual N-Back sigue posición y letra a la vez. Ambos entrenan actualización de memoria de trabajo, no atención médica. Ver la guía N-Back.',
  },
  {
    question: '¿Con qué frecuencia y cuánto tiempo debo entrenar?',
    answer:
      'A la mayoría les va mejor practicar 5–15 minutos al día o en días alternos, y parar al terminar una serie, que hacer sesiones maratón esporádicas. Usa los planes de 7 días, 21 días o 4 semanas para el ritmo; corto y regular es lo prioritario.',
  },
  {
    question: '¿Dónde se guardan las puntuaciones?',
    answer:
      'Solo en el localStorage del navegador, incluidas sesiones recientes y curvas de progreso. No se sube nada al servidor. Otro dispositivo o borrar datos del sitio implica perder registros.',
  },
  {
    question: '¿Pueden usarlo niños o adolescentes?',
    answer:
      'Las herramientas son ejercicios ligeros con fines educativos, no evaluaciones por edad. Los tutores deben decidir si encajan y la duración; no las uses como remedio académico ni terapia médica.',
  },
  {
    question: '¿Qué relación tiene con el TDAH?',
    answer:
      'No diagnosticamos ni tratamos TDAH u otras condiciones clínicas. Si sospechas un problema clínico, consulta profesionales cualificados. Nuestro contenido trata solo práctica general de foco y hábitos digitales.',
  },
  {
    question: '¿Por qué enlazar Schulte a schultetable.pro?',
    answer:
      'Este sitio ofrece una versión ligera de Schulte con progreso local; cronometraje al milisegundo, modos e impresión están en Schulte Table Pro.',
  },
  {
    question: '¿Por qué enlazar Sudoku a sudokux.pro?',
    answer:
      'Este sitio es práctica ligera de sudoku con puntuaciones locales; valoración de técnicas, pistas de coach, Killer Sudoku y enciclopedia de técnicas están en SudokuX (Sudiku).',
  },
  {
    question: '¿Qué es Nerdle y por qué enlazar a nerdle.pro?',
    answer:
      'Nerdle es el Wordle de los números: adivina una ecuación oculta de 8 caracteres en 6 intentos. Verde significa posición correcta, morado posición incorrecta, gris que no está en la ecuación; ejercita sobre todo cálculo mental y memoria de trabajo. Este sitio ofrece un banco de práctica ligero con puntuaciones locales; retos diarios, práctica ilimitada, tableros Mini/Micro/Maxi y guías multilingües están en nerdle.pro.',
  },
  {
    question: '¿Cómo debo empezar un plan?',
    answer:
      'Si sientes que todo se descontrola, prueba el reset de 7 días; para estructura, la reconstrucción de foco de 21 días o el plan de 4 semanas. Corto y regular gana a la intensidad ocasional.',
  },
  {
    question: '¿Con qué frecuencia se actualiza el contenido y en qué se basa?',
    answer:
      'Guías y principios se actualizan con revisiones de evidencia y cambios del producto. Las fechas «Actualizado» y los bloques de referencias muestran las fuentes. Preferimos artículos revisados por pares y dejamos claros los límites de transferencia cercana y lejana.',
  },
  {
    question: '¿Cómo puedo contactar con el equipo o reportar errores?',
    answer:
      'Usa los datos de contacto de la página Acerca de para erratas, enlaces rotos o problemas en la redacción de evidencia. Corregimos tras revisión editorial.',
  },
];

const ru: FaqItem[] = [
  {
    question: 'BrainTrainLab — это медицинский или психотерапевтический сайт?',
    answer:
      'Нет. Сайт предлагает инструменты когнитивной тренировки, научно-популярные материалы о поведении и когнитивной науке и выполнимые планы привычек; это не медицинская или психологическая консультация и не диагностика. Если трудности сохраняются, обратитесь к квалифицированному специалисту.',
  },
  {
    question: 'После коротких видео внимание стало хуже — с чего начать?',
    answer:
      'В первую очередь сделайте две вещи: упорядочьте цифровую среду (уберите точки входа в короткие видео, до которых легко дотянуться) и выстройте ритм с помощью коротких выполнимых тренировок — например, таймера фокуса или лёгкой таблицы Шульте. Затем прочитайте руководство «Как восстановить фокус после коротких видео», чтобы понять механизм.',
  },
  {
    question: 'Помогает ли когнитивная тренировка? Повышает ли она IQ?',
    answer:
      'Как правило, улучшается то, что вы тренируете (ближний перенос), — это довольно надёжно. Доказательства переноса на IQ, учёбу или широкую повседневную концентрацию (дальний перенос) слабее или спорны. Относитесь к инструментам как к специальной практике и помощи в поддержании ритма и прочитайте руководство о доказательствах когнитивной тренировки.',
  },
  {
    question: 'Чем N-Back отличается от Dual N-Back?',
    answer:
      'N-Back отслеживает один поток стимулов (например, буквы); Dual N-Back одновременно отслеживает два канала — позицию и букву, поэтому нагрузка выше. Оба в основном служат упражнением на обновление рабочей памяти и не являются медицинским вмешательством. Подробнее — в руководстве по N-Back.',
  },
  {
    question: 'Как часто и сколько тренироваться?',
    answer:
      'Большинству людей лучше подходят 5–15 минут каждый день или через день — выполнили подход и остановились, — чем редкие интенсивные марафоны. На страницах планов есть ритмы на 7 дней, 21 день и четыре недели; короткие и регулярные занятия в приоритете.',
  },
  {
    question: 'Где хранятся результаты тренировок на сайте?',
    answer:
      'Последние результаты каждого инструмента, сводки сессий и данные кривых прогресса хранятся в localStorage вашего браузера и не отправляются на сервер. При смене устройства или очистке данных сайта записи будут потеряны.',
  },
  {
    question: 'Могут ли пользоваться сайтом дети и подростки?',
    answer:
      'Сами инструменты — образовательные облегчённые упражнения, но сайт не проводит возрастную оценку или педагогическую диагностику. Если ими пользуются несовершеннолетние, родители или опекуны должны решить, подходят ли длительность и содержание; не используйте их как средство учебной коррекции или лечения.',
  },
  {
    question: 'Как это связано с лечением СДВГ?',
    answer:
      'Сайт не диагностирует и не лечит СДВГ и другие психические или нейроразвитийные состояния. Если вы подозреваете клиническую проблему у себя или у близких, обратитесь к квалифицированному специалисту. Материалы сайта касаются только общей практики концентрации и цифровых привычек.',
  },
  {
    question: 'Почему таблица Шульте ссылается на schultetable.pro?',
    answer:
      'На этом сайте — облегчённая практика таблицы Шульте с кривой прогресса; профессиональные функции — хронометраж с точностью до миллисекунд, несколько режимов и печатные наборы — предоставляет Schulte Table Pro.',
  },
  {
    question: 'Почему судоку ссылается на sudokux.pro?',
    answer:
      'На этом сайте — облегчённая практика судоку с локальными результатами; профессиональные функции — оценка сложности по техникам, подсказки тренера, киллер-судоку и энциклопедия техник — предоставляет SudokuX (Sudiku).',
  },
  {
    question: 'Что такое Nerdle и почему он ссылается на nerdle.pro?',
    answer:
      'Nerdle — это «Wordle для чисел»: нужно за 6 попыток угадать скрытое уравнение из 8 символов. Зелёный означает верное место, фиолетовый — символ есть, но не на своём месте, серый — символа нет в уравнении; игра в основном тренирует устный счёт и рабочую память. На этом сайте — облегчённый банк задач с локальными результатами; ежедневные головоломки, неограниченная практика, поля Mini/Micro/Maxi и руководства на нескольких языках — на nerdle.pro.',
  },
  {
    question: 'С чего начать план тренировок?',
    answer:
      'Если вы чувствуете заметную потерю контроля, начните с «7-дневной перезагрузки», чтобы остановить потери; для системного продвижения выберите «21 день восстановления фокуса» или «четырёхнедельную комплексную перезагрузку». Короткие регулярные занятия лучше редких интенсивных, и не наказывайте себя дополнительными тренировками.',
  },
  {
    question: 'Как часто обновляется контент и на чём он основан?',
    answer:
      'Статьи о принципах, руководства и глоссарий обновляются по мере выхода обзоров доказательств и развития продукта; дата «Обновлено» и блок литературы в тексте указывают основные источники. Мы в первую очередь ссылаемся на рецензируемые статьи и авторитетные обзоры и явно обозначаем границы ближнего и дальнего переноса.',
  },
  {
    question: 'Как связаться с вами или сообщить об ошибке?',
    answer:
      'Сообщить об опечатках, неработающих ссылках или неточных формулировках о доказательствах можно по контактам, указанным на странице «О проекте». Мы проверим сообщение согласно редакционным принципам и внесём исправления.',
  },
];

const map: Record<Locale, FaqItem[]> = { zh, en, es, ja, ko, ru };

export function getFaqs(locale: Locale): FaqItem[] {
  return map[locale] ?? zh;
}
