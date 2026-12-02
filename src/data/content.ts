/**
 * TODA la información del sitio vive aquí (fuente: CV de Francisca Sanhueza Pulgar).
 * Todo texto que empieza con "TODO" se pinta como marcador ámbar: reemplázalo cuando tengas el dato.
 * No hay cifras, clientes ni enlaces inventados.
 */

export type Lang = 'es' | 'en';

export const isTodo = (s?: string) => !!s && s.trim().startsWith('TODO');

/** Datos que no cambian con el idioma. */
export const NAME = 'Francisca Sanhueza Pulgar';
export const LINKS = {
  email: 'fr.sanhueza.25@gmail.com',
  linkedin: 'https://www.linkedin.com/in/francisca-sanhueza-090299286/',
  github: 'https://github.com/Francisca-Sanhueza',
  flexibookRepo: 'https://github.com/Flexi-book/booking-web-app',
  // TODO: publica los repositorios y la demo, y pega aquí los enlaces.
  inspectRepo: 'https://github.com/Francisca-Sanhueza/hsec-inspect',
  inspectDemo: 'https://hsec-inspect.vercel.app',
  automationRepo: 'https://github.com/Francisca-Sanhueza/hsec-automation',
  retailmaxRepo: 'https://github.com/Francisca-Sanhueza/retailmax-mvp',
};

export const SECTION_IDS = [
  'sobre-mi',
  'experiencia',
  'proyectos',
  'habilidades',
  'formacion',
  'contacto',
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

const es = {
  meta: {
    title: 'Francisca Sanhueza · Analista Programadora | Desarrolladora Full Stack',
    description:
      'Francisca Sanhueza Pulgar, analista programadora y desarrolladora full stack. Medioambiente y SST (HSEC), React, TypeScript, Node.js, PostgreSQL y automatización con RPA (Blue Prism).',
  },
  ui: {
    skip: 'Saltar al contenido',
    navLabel: 'Navegación principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    langLabel: 'Idioma',
    proOn: 'Modo profesional',
    proOff: 'Modo animado',
    introTitle: 'INICIALIZANDO FLUJO',
    introSkip: 'Saltar',
    introLines: ['cargando módulos', 'conectando nodos', 'validando flujo', 'flujo en línea'],
    current: 'ACTUAL',
    backToTop: 'Volver arriba',
    scroll: 'SCROLL',
    brand: 'F. SANHUEZA',
    footer: 'Diseñado como un pipeline.',
    external: 'se abre en una pestaña nueva',
  },
  sections: {
    'sobre-mi': 'Sobre mí',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    habilidades: 'Habilidades',
    formacion: 'Formación',
    contacto: 'Contacto',
  } as Record<SectionId, string>,
  hero: {
    status: 'FLUJO ACTIVO',
    role: 'Analista Programadora | Desarrolladora Full Stack',
    // Frase de disponibilidad redactada por el asistente: ajústala a tu situación real.
    availability: 'Disponible para nuevos proyectos y colaboraciones.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contacto',
    panelTitle: 'pipeline › estado',
    panelOnline: 'en línea',
    panelRows: ['SST / HSEC', 'FULL STACK', 'AUTOMATIZACIÓN'],
  },
  about: {
    lead: 'Analista programadora titulada y estudiante de Ingeniería en Informática, con mención en Automatización.',
    body: 'Soy desarrolladora full stack en m-risk, plataforma SaaS B2B de gestión HSEC para LATAM. Entrego funcionalidades de punta a punta con React, TypeScript, Node.js y PostgreSQL, bajo Scrum/Kanban, y automatizo procesos con RPA.',
    pillars: [
      { tag: '01', title: 'SST / HSEC', text: 'Desarrollo y mantengo la suite de Medioambiente y SST de m-risk, con cumplimiento normativo en Chile.' },
      { tag: '02', title: 'Full stack', text: 'Interfaces y endpoints REST con React, TypeScript, Node.js y PostgreSQL.' },
      { tag: '03', title: 'Automatización', text: 'RPA con Blue Prism y mención en Automatización en Ingeniería en Informática.' },
    ],
    photo: 'TODO · FOTO',
    metrics: [
      { value: 2, label: 'Proyectos' },
      { value: 2, label: 'Roles en m-risk' },
      { value: 4, label: 'Etapas del flujo Teletón' },
    ],
  },
  experience: {
    company: 'm-risk',
    companyLabel: 'EMPRESA',
    companyNote: 'Plataforma SaaS B2B de gestión HSEC para LATAM · Santiago, Chile (híbrido)',
    roles: [
      {
        title: 'Practicante Desarrollador Full Stack',
        type: '',
        period: 'Ene – Mar 2026',
        current: false,
        bullets: [
          'Desarrollé mejoras y funcionalidades de la plataforma desde el primer mes; la práctica terminó en contratación.',
        ],
      },
      {
        title: 'Analista Programador Junior (Full Stack)',
        type: 'Jornada parcial',
        period: 'Mar 2026 – presente',
        current: true,
        bullets: [
          'Desarrollo y mantengo la suite de Medioambiente y SST (cumplimiento normativo en Chile).',
          'Construyo interfaces y endpoints REST (creación y consulta) con React, TypeScript, Node.js y PostgreSQL; Git por ramas.',
          'Rediseñé la interfaz de usuario e implementé configuraciones por cliente y activaciones por operación.',
          'Integré herramientas de IA al flujo de desarrollo, reduciendo los tiempos de entrega de mejoras.',
        ],
      },
    ],
  },
  projects: {
    featured: 'PROYECTO DESTACADO',
    secondary: 'PROYECTO',
    teleton: {
      name: 'Automatización de planificación de atenciones para Teletón',
      kind: 'RPA con Blue Prism',
      period: '2026',
      team: 'Equipo de 4',
      summary:
        'Automaticé la planificación mensual de atenciones de los profesionales, que antes se hacía a mano en planillas.',
      bullets: [
        'El robot lee la dotación desde BUK, la valida y la carga en Supabase.',
        'Implementé un motor de cálculo de horas y metas, validado con datos reales.',
        'Desarrollé el dashboard en Streamlit (meta de gestión, % FOJA, planificado vs. realizado), con criterios de accesibilidad WCAG AA, pruebas automáticas y CI.',
      ],
      tags: ['Blue Prism', 'RPA', 'BUK', 'Supabase', 'Python', 'Streamlit', 'pytest'],
      metricsLabel: 'VALIDADO CON DATOS REALES',
      metrics: [
        { value: 3056, prefix: '', label: 'registros' },
        { value: 570000, prefix: '+', label: 'atenciones procesadas' },
        { value: 67, prefix: '', label: 'inconsistencias detectadas' },
      ],
      flowLabel: 'FLUJO',
      flow: [
        { name: 'BUK', sub: 'ORIGEN', tone: 'blue' as const },
        { name: 'VALIDACIÓN', sub: 'CONTROL', tone: 'amber' as const },
        { name: 'SUPABASE', sub: 'ALMACENAMIENTO', tone: 'violet' as const },
        { name: 'MOTOR DE CÁLCULO', sub: 'PROCESAMIENTO', tone: 'mint' as const },
      ],
      flowAria: 'Diagrama del flujo: BUK, validación, Supabase y motor de cálculo.',
    },
    flexibook: {
      name: 'Flexibook',
      kind: 'Plataforma de reservas para pymes · Portafolio de Título',
      period: 'Mar – May 2026',
      team: 'Equipo de 3',
      bullets: [
        'Arquitectura de microservicios y Scrum en 4 sprints. Frontend en React, Vite y Tailwind CSS.',
        'Implementé autenticación con correo y Google (OAuth/JWT), mapas y correos automáticos de confirmación.',
      ],
      tags: ['React', 'Vite', 'Tailwind CSS', 'Microservicios', 'OAuth / JWT', 'Scrum'],
      repo: 'Ver repositorio',
      repoMissing: 'Repositorio · TODO enlace',
    },
    own: {
      label: 'INICIATIVA PROPIA',
      title: 'Capturar en terreno, automatizar y reportar',
      intro:
        'Dos proyectos que armé por iniciativa propia para unir SST/HSEC, full stack y automatización. Funcionan con datos de ejemplo sintéticos.',
      items: [
        {
          key: 'inspect' as const,
          name: 'InspectaHSEC',
          kind: 'PWA · inspecciones en terreno',
          summary: 'Aplicación para registrar inspecciones HSEC desde el celular, también sin conexión.',
          bullets: [
            'Checklists por plantilla, hallazgos con severidad y foto, y autoguardado en el dispositivo.',
            'Funciona sin conexión con service worker e IndexedDB, y se instala en el teléfono.',
            'Panel con cumplimiento, hallazgos abiertos y tendencia semanal; tema claro para usar a pleno sol.',
            'Exporta JSON y CSV, que es la entrada del pipeline de automatización.',
          ],
          tags: ['React', 'TypeScript', 'Tailwind CSS', 'PWA', 'Service Worker', 'IndexedDB'],
          stages: [] as string[],
          repo: 'Ver repositorio',
          demo: 'Probar la app',
        },
        {
          key: 'automation' as const,
          name: 'hsec-automation',
          kind: 'Pipeline de automatización',
          summary: 'Toma las exportaciones de la app y automatiza la revisión de datos y el reporte semanal.',
          bullets: [
            'Valida con zod y reglas de negocio, y aparta los registros dudosos con su motivo en vez de descartarlos.',
            'Carga en SQLite de forma idempotente y calcula cumplimiento, hallazgos por severidad y alertas.',
            'Genera un reporte semanal en HTML; se ejecuta cada lunes con GitHub Actions y tiene 13 pruebas automáticas.',
          ],
          tags: ['Node.js', 'TypeScript', 'zod', 'SQLite', 'Vitest', 'GitHub Actions'],
          stages: ['Extraer', 'Validar', 'Cargar', 'Calcular', 'Reportar'],
          repo: 'Ver repositorio',
          demo: '',
        },
      ],
      repoMissing: 'Repositorio · TODO enlace',
      demoMissing: 'Demo · TODO enlace',
    },
    more: {
      label: 'MÁS PROYECTOS',
      title: 'Desarrollo web y trabajo en equipo',
      intro: 'Otros proyectos de mi trayectoria. Algunos viven en repositorios privados de organizaciones, por eso no todos tienen enlace.',
      items: [
        {
          key: 'altoke' as const,
          name: 'Web AlToke',
          kind: 'Páginas web para pymes · en construcción',
          summary: 'Sitio y proceso de trabajo para ofrecer páginas web a pequeños negocios, priorizando seguridad y velocidad.',
          bullets: [
            'Sitio principal con Astro y Tailwind CSS sobre Cloudflare Pages, con una función que crea pagos de Mercado Pago y pruebas end-to-end con Playwright.',
            'Controles automáticos en cada cambio (build y Dependabot) y un repositorio de gobernanza con normas de desarrollo seguro, plantillas y generador de cotizaciones.',
            'Demos para mostrar el servicio: una landing de cafetería ficticia en HTML, CSS y JavaScript sin frameworks, y una prueba de edición de contenido con Pages CMS.',
          ],
          tags: ['Astro', 'Tailwind CSS', 'Cloudflare Pages', 'Mercado Pago', 'Playwright', 'GitHub Actions'],
          repoLabel: '',
          privateNote: 'Repositorios privados',
        },
        {
          key: 'retail' as const,
          name: 'RetailMax',
          kind: 'MVP académico · inventario perpetuo · Duoc UC',
          summary: 'Producto mínimo viable de inventario perpetuo para un caso de estudio, trabajado en equipo de 3.',
          bullets: [
            'API REST y base de datos SQLite con Node.js, sin paquetes externos.',
            'Integraciones con SAP Retail y con el punto de venta simuladas, y datos de ejemplo generados al iniciar.',
            'Pruebas automáticas de la API.',
          ],
          tags: ['Node.js', 'SQLite', 'API REST', 'JavaScript'],
          repoLabel: 'Ver repositorio',
          privateNote: '',
        },
      ],
    },
  },
  skills: {
    groups: [
      { id: 'lenguajes', title: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
      { id: 'fullstack', title: 'Frontend / Backend', items: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Spring Boot', 'APIs REST', 'PWA / Service Workers', 'Astro', 'Streamlit'] },
      { id: 'datos', title: 'Datos y cloud', items: ['PostgreSQL', 'MySQL', 'SQLite', 'IndexedDB', 'Supabase', 'Docker', 'Render'] },
      { id: 'herramientas', title: 'Herramientas', items: ['Git y GitHub', 'DBeaver', 'Postman', 'Bruno', 'VS Code', 'Blue Prism (RPA)', 'Vitest', 'pytest', 'Playwright', 'GitHub Actions', 'Scrum y Kanban'] },
    ],
  },
  credentials: {
    certsTitle: 'Certificaciones',
    certsIssuer: 'CertiProf',
    certs: ['DevOps Essentials', 'Scrum Master', 'Artificial Intelligence', 'Design Thinking', 'Data Storytelling y Big Data'],
    eduTitle: 'Educación',
    eduSchool: 'Duoc UC',
    edu: [
      { program: 'Título técnico de nivel superior: Analista Programadora', period: 'Jul 2026' },
      { program: 'Ingeniería en Informática, mención Automatización', period: 'Mar 2024 – presente' },
    ],
    langTitle: 'Idiomas',
    langs: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio' },
    ],
  },
  contact: {
    lead: '¿Tienes un proyecto, una vacante o un proceso que valga la pena automatizar? Hablemos.',
    location: 'Santiago, Chile',
    channels: { email: 'Correo', linkedin: 'LinkedIn', github: 'GitHub' },
    missing: 'TODO: agregar enlace',
  },
};

export type Content = typeof es;

const en: Content = {
  meta: {
    title: 'Francisca Sanhueza · Programmer Analyst | Full Stack Developer',
    description:
      'Francisca Sanhueza Pulgar, programmer analyst and full stack developer. Environment and OHS (HSEC), React, TypeScript, Node.js, PostgreSQL and RPA automation (Blue Prism).',
  },
  ui: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language',
    proOn: 'Professional mode',
    proOff: 'Animated mode',
    introTitle: 'INITIALIZING FLOW',
    introSkip: 'Skip',
    introLines: ['loading modules', 'linking nodes', 'validating flow', 'flow online'],
    current: 'CURRENT',
    backToTop: 'Back to top',
    scroll: 'SCROLL',
    brand: 'F. SANHUEZA',
    footer: 'Designed like a pipeline.',
    external: 'opens in a new tab',
  },
  sections: {
    'sobre-mi': 'About',
    experiencia: 'Experience',
    proyectos: 'Projects',
    habilidades: 'Skills',
    formacion: 'Education',
    contacto: 'Contact',
  },
  hero: {
    status: 'FLOW ACTIVE',
    role: 'Programmer Analyst | Full Stack Developer',
    availability: 'Available for new projects and collaborations.',
    ctaProjects: 'View projects',
    ctaContact: 'Contact',
    panelTitle: 'pipeline › status',
    panelOnline: 'online',
    panelRows: ['OHS / HSEC', 'FULL STACK', 'AUTOMATION'],
  },
  about: {
    lead: 'Certified programmer analyst and Computer Science Engineering student, specializing in Automation.',
    body: 'I am a full stack developer at m-risk, a B2B SaaS platform for HSEC management across LATAM. I deliver features end to end with React, TypeScript, Node.js and PostgreSQL, under Scrum/Kanban, and automate processes with RPA.',
    pillars: [
      { tag: '01', title: 'OHS / HSEC', text: 'I build and maintain the Environment and OHS suite at m-risk, with regulatory compliance in Chile.' },
      { tag: '02', title: 'Full stack', text: 'Interfaces and REST endpoints with React, TypeScript, Node.js and PostgreSQL.' },
      { tag: '03', title: 'Automation', text: 'RPA with Blue Prism and an Automation specialization in my engineering degree.' },
    ],
    photo: 'TODO · PHOTO',
    metrics: [
      { value: 2, label: 'Projects' },
      { value: 2, label: 'Roles at m-risk' },
      { value: 4, label: 'Teletón flow stages' },
    ],
  },
  experience: {
    company: 'm-risk',
    companyLabel: 'COMPANY',
    companyNote: 'B2B SaaS platform for HSEC management across LATAM · Santiago, Chile (hybrid)',
    roles: [
      {
        title: 'Full Stack Developer Intern',
        type: '',
        period: 'Jan – Mar 2026',
        current: false,
        bullets: [
          'Built improvements and features for the platform from the first month; the internship ended in a job offer.',
        ],
      },
      {
        title: 'Junior Programmer Analyst (Full Stack)',
        type: 'Part-time',
        period: 'Mar 2026 – present',
        current: true,
        bullets: [
          'I build and maintain the Environment and OHS suite (regulatory compliance in Chile).',
          'I build interfaces and REST endpoints (create and query) with React, TypeScript, Node.js and PostgreSQL; Git branching.',
          'Redesigned the user interface and implemented per-client settings and per-operation activations.',
          'Integrated AI tools into the development workflow, shortening delivery times for improvements.',
        ],
      },
    ],
  },
  projects: {
    featured: 'FEATURED PROJECT',
    secondary: 'PROJECT',
    teleton: {
      name: 'Care scheduling automation for Teletón',
      kind: 'RPA with Blue Prism',
      period: '2026',
      team: 'Team of 4',
      summary:
        'I automated the monthly scheduling of professionals’ appointments, which used to be done by hand in spreadsheets.',
      bullets: [
        'The bot reads the staffing data from BUK, validates it and loads it into Supabase.',
        'I built a calculation engine for hours and targets, validated with real data.',
        'I developed the Streamlit dashboard (management target, FOJA %, planned vs. actual), with WCAG AA accessibility criteria, automated tests and CI.',
      ],
      tags: ['Blue Prism', 'RPA', 'BUK', 'Supabase', 'Python', 'Streamlit', 'pytest'],
      metricsLabel: 'VALIDATED WITH REAL DATA',
      metrics: [
        { value: 3056, prefix: '', label: 'records' },
        { value: 570000, prefix: '+', label: 'appointments processed' },
        { value: 67, prefix: '', label: 'inconsistencies detected' },
      ],
      flowLabel: 'FLOW',
      flow: [
        { name: 'BUK', sub: 'SOURCE', tone: 'blue' as const },
        { name: 'VALIDATION', sub: 'CHECKS', tone: 'amber' as const },
        { name: 'SUPABASE', sub: 'STORAGE', tone: 'violet' as const },
        { name: 'CALCULATION ENGINE', sub: 'PROCESSING', tone: 'mint' as const },
      ],
      flowAria: 'Flow diagram: BUK, validation, Supabase and calculation engine.',
    },
    flexibook: {
      name: 'Flexibook',
      kind: 'Booking platform for small businesses · Capstone project',
      period: 'Mar – May 2026',
      team: 'Team of 3',
      bullets: [
        'Microservices architecture and Scrum across 4 sprints. Frontend in React, Vite and Tailwind CSS.',
        'Implemented email and Google authentication (OAuth/JWT), maps and automatic confirmation emails.',
      ],
      tags: ['React', 'Vite', 'Tailwind CSS', 'Microservices', 'OAuth / JWT', 'Scrum'],
      repo: 'View repository',
      repoMissing: 'Repository · TODO link',
    },
    own: {
      label: 'SELF-INITIATED',
      title: 'Capture in the field, automate and report',
      intro:
        'Two projects I built on my own initiative to combine OHS/HSEC, full stack and automation. They run on synthetic sample data.',
      items: [
        {
          key: 'inspect' as const,
          name: 'InspectaHSEC',
          kind: 'PWA · field inspections',
          summary: 'App to record HSEC inspections from a phone, even without a connection.',
          bullets: [
            'Template checklists, findings with severity and photo, and autosave on the device.',
            'Works offline with a service worker and IndexedDB, and installs on the phone.',
            'Dashboard with compliance, open findings and weekly trend; light theme for use in direct sunlight.',
            'Exports JSON and CSV, which feed the automation pipeline.',
          ],
          tags: ['React', 'TypeScript', 'Tailwind CSS', 'PWA', 'Service Worker', 'IndexedDB'],
          stages: [] as string[],
          repo: 'View repository',
          demo: 'Try the app',
        },
        {
          key: 'automation' as const,
          name: 'hsec-automation',
          kind: 'Automation pipeline',
          summary: 'Takes the app exports and automates data review and the weekly report.',
          bullets: [
            'Validates with zod and business rules, and sets doubtful records aside with the reason instead of discarding them.',
            'Loads into SQLite idempotently and computes compliance, findings by severity and alerts.',
            'Builds a weekly HTML report; runs every Monday with GitHub Actions and has 13 automated tests.',
          ],
          tags: ['Node.js', 'TypeScript', 'zod', 'SQLite', 'Vitest', 'GitHub Actions'],
          stages: ['Extract', 'Validate', 'Load', 'Calculate', 'Report'],
          repo: 'View repository',
          demo: '',
        },
      ],
      repoMissing: 'Repository · TODO link',
      demoMissing: 'Demo · TODO link',
    },
    more: {
      label: 'MORE PROJECTS',
      title: 'Web development and teamwork',
      intro: 'Other projects from my background. Some live in private organization repositories, so not all of them have a link.',
      items: [
        {
          key: 'altoke' as const,
          name: 'Web AlToke',
          kind: 'Websites for small businesses · in progress',
          summary: 'Site and working process to offer websites to small businesses, prioritizing security and speed.',
          bullets: [
            'Main site with Astro and Tailwind CSS on Cloudflare Pages, with a function that creates Mercado Pago payments and end-to-end tests with Playwright.',
            'Automated checks on every change (build and Dependabot) and a governance repository with secure development standards, templates and a quote generator.',
            'Demos of the service: a fictional café landing page in plain HTML, CSS and JavaScript, and a content-editing trial with Pages CMS.',
          ],
          tags: ['Astro', 'Tailwind CSS', 'Cloudflare Pages', 'Mercado Pago', 'Playwright', 'GitHub Actions'],
          repoLabel: '',
          privateNote: 'Private repositories',
        },
        {
          key: 'retail' as const,
          name: 'RetailMax',
          kind: 'Academic MVP · perpetual inventory · Duoc UC',
          summary: 'Minimum viable product for perpetual inventory on a case study, built in a team of 3.',
          bullets: [
            'REST API and SQLite database with Node.js, no external packages.',
            'SAP Retail and point-of-sale integrations simulated, and sample data generated on startup.',
            'Automated API tests.',
          ],
          tags: ['Node.js', 'SQLite', 'REST API', 'JavaScript'],
          repoLabel: 'View repository',
          privateNote: '',
        },
      ],
    },
  },
  skills: {
    groups: [
      { id: 'lenguajes', title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
      { id: 'fullstack', title: 'Frontend / Backend', items: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'PWA / Service Workers', 'Astro', 'Streamlit'] },
      { id: 'datos', title: 'Data & cloud', items: ['PostgreSQL', 'MySQL', 'SQLite', 'IndexedDB', 'Supabase', 'Docker', 'Render'] },
      { id: 'herramientas', title: 'Tools', items: ['Git & GitHub', 'DBeaver', 'Postman', 'Bruno', 'VS Code', 'Blue Prism (RPA)', 'Vitest', 'GitHub Actions', 'Scrum & Kanban'] },
    ],
  },
  credentials: {
    certsTitle: 'Certifications',
    certsIssuer: 'CertiProf',
    certs: ['DevOps Essentials', 'Scrum Master', 'Artificial Intelligence', 'Design Thinking', 'Data Storytelling and Big Data'],
    eduTitle: 'Education',
    eduSchool: 'Duoc UC',
    edu: [
      { program: 'Higher-level technical degree: Programmer Analyst', period: 'Jul 2026' },
      { program: 'Computer Science Engineering, Automation specialization', period: 'Mar 2024 – present' },
    ],
    langTitle: 'Languages',
    langs: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Intermediate' },
    ],
  },
  contact: {
    lead: 'Have a project, an opening or a process worth automating? Let’s talk.',
    location: 'Santiago, Chile',
    channels: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
    missing: 'TODO: add link',
  },
};

export const content: Record<Lang, Content> = { es, en };
