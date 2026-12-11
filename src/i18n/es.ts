import type { UiDict } from './types';

export const es: UiDict = {
  siteName: 'BrainTrainLab',
  tagline: 'Entrenamiento cognitivo y recuperación del foco',
  nav: [
    { href: '/tools/', label: 'Herramientas' },
    { href: '/guides/', label: 'Guías' },
    { href: '/blog/', label: 'Blog' },
    { href: '/principles/', label: 'Principios' },
    { href: '/methods/', label: 'Métodos' },
    { href: '/plans/', label: 'Planes' },
    { href: '/about/', label: 'Acerca de' },
  ],
  ctaTrain: 'Empezar',
  ctaPrinciples: 'Ver principios',
  footerAbout:
    'BrainTrainLab ofrece herramientas de entrenamiento cognitivo, métodos y divulgación científica para reconstruir el foco y el ritmo diario.',
  breadcrumbHome: 'Inicio',
  level: { beginner: 'Inicio', intermediate: 'Intermedio', advanced: 'Avanzado' },
  related: 'Relacionado',
  startTraining: 'Practicar',
  bestScore: 'Mejor',
  lastScore: 'Anterior',
  reset: 'Reiniciar',
  start: 'Iniciar',
  pause: 'Pausa',
  resume: 'Continuar',
  next: 'Siguiente ronda',
  correct: 'Correcto',
  wrong: 'Incorrecto',
  ready: 'Listo',
  round: 'Ronda',
  time: 'Tiempo',
  accuracy: 'Precisión',
  settings: 'Ajustes',
  directAnswerLabel: 'En resumen',
  skipToContent: 'Saltar al contenido',
  menu: 'Menú',
  footerFaq: 'FAQ',
  footerAboutLink: 'Acerca de',
  footerTools: 'Herramientas',
  footerPlans: 'Planes',
  navAbout: 'Acerca de',
  kindPrinciples: 'Principios',
  kindMethods: 'Métodos',
  kindPlans: 'Planes',
  kindTools: 'Herramientas',
  kindGuides: 'Guías',
  kindGlossary: 'Glosario',
  kindBlog: 'Blog',
  toolEvidence: 'Evidencia y expectativas',
  evidenceHonestyTitle: 'Honestidad sobre la evidencia',
  evidenceHonestyBody:
    'La transferencia cercana (mejorar en lo practicado) suele ser clara; la lejana a CI, notas o foco cotidiano es débil o debatida. No es atención médica.',
  progressTitle: 'Progreso reciente',
  editorialPolicy: 'Política editorial',
  sourcesLabel: 'Estándares de fuentes',
  contactLabel: 'Contacto',
  readingTime: (n) => `${n} min de lectura`,
  glossaryTermTitle: (term) => `${term}: definición`,
  toolHowTo: 'Cómo usar esta herramienta',
  toolPrinciple: 'Principio',
  toolMethod: 'Método',
  toolPlan: 'Plan',
  viewAllPrinciples: 'Todos los principios',
  viewAllFaq: 'Todas las FAQ',
  relatedToolsTitle: 'Herramientas relacionadas',
  updatedOn: 'Actualizado',
  home: {
    title: 'BrainTrainLab | Entrenamiento cognitivo y de concentración',
    metaDescription:
      'Entrenamiento de concentración y cognición gratis en el navegador, divulgación y planes para recuperar el foco tras el exceso de vídeos cortos.',
    directAnswer:
      'BrainTrainLab ofrece ejercicios cognitivos en el navegador, divulgación científica y planes de entrenamiento para recuperar el foco y el ritmo; no es atención médica.',
    heroLead:
      'La atención perdida en clips infinitos puede reconstruirse con práctica y ritmo. Herramientas, principios y planes: solo divulgación, sin promesas médicas.',
    sectionTrain: 'Empieza con las herramientas',
    sectionTrainLead:
      'Ejercicios en el navegador: atención, reacción, memoria de trabajo, inhibición, Dual N-Back, Sudoku, Kakuro, Nerdle y sesiones de foco.',
    sectionPrinciples: 'Entiende primero',
    sectionPrinciplesLead:
      'Conoce los sistemas de atención, el circuito de recompensa y la carga cognitiva para elegir tus ejercicios con criterio.',
    sectionPlans: 'Sigue un plan',
    sectionPlansLead:
      'Reinicio de 7 días, reconstrucción del foco en 21 días o plan integral de 4 semanas: lo breve y constante gana a la intensidad improvisada.',
    sectionFaq: 'FAQ',
    methodsLink: 'Métodos',
    aboutLink: 'Acerca de',
    faqLink: 'FAQ',
  },
  about: {
    title: 'Acerca de BrainTrainLab',
    metaDescription:
      'Misión de BrainTrainLab, política editorial, estándares de fuentes y aviso de que el contenido es educativo y no constituye consejo médico.',
    directAnswer:
      'BrainTrainLab reúne herramientas, métodos y divulgación de principios para el foco y el ritmo. Más abajo verás qué ofrecemos y qué no.',
    weDo: 'Qué hacemos',
    weDont: 'Qué no hacemos',
    principles: 'Principios del contenido',
    weDoItems: [
      'Ejercicios cognitivos en el navegador (atención, memoria de trabajo, inhibición, Sudoku, Kakuro, Nerdle, ritmo)',
      'Divulgación de ciencia conductual y cognitiva',
      'Métodos de entorno, hábitos y horarios',
      'Planes de entrenamiento que conectan todo lo anterior',
    ],
    weDontItems: [
      'Sin diagnóstico, psicoterapia ni afirmaciones de tratamiento médico',
      'Sin recetas ni interpretación de escalas clínicas',
      'Sin hype de «curar» o «reconectar» el cerebro',
    ],
    principlesBody:
      'Usamos términos como entrenamiento cognitivo, práctica de atención, reconstrucción de hábitos y divulgación. Sobre el sueño, la motivación y la atención solo hablamos de autogestión. Si tienes un malestar persistente, busca ayuda profesional cualificada.',
    editorialBody:
      'Priorizamos los mecanismos, qué entrena y qué no entrena cada práctica, y los límites de la transferencia cercana y lejana. Nada de marketing alarmista ni promesas de «curar el cerebro». Las revisiones importantes actualizan la fecha de la página y mantienen referencias verificables siempre que es posible.',
    sourcesBody:
      'Preferimos artículos revisados por pares, metaanálisis y revisiones de referencia (redes atencionales, memoria de trabajo, carga cognitiva, sueño, hábitos). La divulgación secundaria debe remitir a trabajos originales; la incertidumbre se señala como evidencia limitada o debatida.',
    updatePolicyBody:
      'Las guías y los principios se actualizan con las revisiones de la evidencia y los cambios del producto; las páginas de herramientas revisan sus instrucciones cuando cambian las funciones. Las FAQ y la página Acerca de registran los cambios en la política de límites.',
    contactBody:
      'Para erratas, enlaces rotos o problemas en la redacción de la evidencia, escribe a hello@braintrainlab.com (no atendemos consultas médicas). Corregimos tras una revisión editorial.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    metaDescription:
      'Preguntas frecuentes sobre las herramientas, el almacenamiento local de puntuaciones, los límites no médicos y cómo empezar un plan de entrenamiento.',
    directAnswer:
      'Índice rápido sobre herramientas, almacenamiento de datos, límites y primeros pasos; encontrarás las respuestas más abajo.',
  },
  toolsIndex: {
    title: 'Herramientas de entrenamiento',
    metaDescription:
      'Tabla de Schulte, tiempo de reacción, N-Back, Dual N-Back, Stroop, temporizador de foco, sudoku, kakuro y Nerdle, gratis en el navegador.',
    lead: 'Elige una sesión que puedas terminar hoy. Las puntuaciones se quedan en tu navegador y puedes reiniciarlas cuando quieras.',
  },
  notFound: {
    title: 'Página no encontrada',
    description:
      'La página que buscas no existe o se ha movido. Prueba a volver al inicio, a las herramientas de entrenamiento o a las preguntas frecuentes.',
    heading: 'Página no encontrada',
    try: 'Prueba',
    home: 'Inicio',
  },
  disclaimer: {
    label: 'Aviso educativo',
    scope:
      'El contenido es solo para entrenamiento cognitivo y educación conductual—no es consejo médico ni psicológico.',
    help: 'Si tienes dificultades persistentes, busca ayuda de un profesional cualificado.',
    helpPrefix: 'Si necesitas ayuda',
  },
};
