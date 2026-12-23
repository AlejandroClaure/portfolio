import type { EngineeringPrinciple, LocalizedText } from '../types/portfolio';

export const PROFILE = {
  name: 'Alejandro Claure',
  initials: 'AC',
  studio: 'Hinovera Studio',
  email: 'alejandroclaure01@gmail.com',
  github: 'https://github.com/AlejandroClaure/',
  linkedin: 'https://www.linkedin.com/in/alejandro-claure/',
  website: 'https://www.hinoverastudio.com',
  location: {
    es: 'Argentina · Disponible Remoto Global',
    en: 'Argentina · Available Worldwide Remote',
  } satisfies LocalizedText,
  availability: {
    es: 'Disponible para roles tech remotos y proyectos a medida',
    en: 'Open to remote engineering roles & bespoke product builds',
  } satisfies LocalizedText,
  role: {
    es: 'Full-Stack & Native Systems Engineer · Fundador de Hinovera Studio',
    en: 'Full-Stack & Native Systems Engineer · Founder of Hinovera Studio',
  } satisfies LocalizedText,
  heroHeadline: {
    es: 'Construyo software de alto rendimiento: de motores nativos en C++ a plataformas web en producción.',
    en: 'I build high-performance software: from native C++ engines to production full-stack platforms.',
  } satisfies LocalizedText,
  heroSubtitle: {
    es: 'Diseño y desarrollo productos digitales completos —audio DSP en tiempo real, terminales GPU de trading, herramientas de video y ecosistemas web con IA— priorizando baja latencia, arquitectura mantenible y foco en producto.',
    en: 'I design and ship end-to-end software products —real-time audio DSP, GPU trading terminals, desktop video tools, and AI-assisted web platforms— focused on low latency, clean architecture, and product clarity.',
  } satisfies LocalizedText,
  heroMetrics: [
    {
      value: '7',
      label: {
        es: 'Productos completos en producción',
        en: 'End-to-end shipped products',
      },
    },
    {
      value: '< 1 ms',
      label: {
        es: 'IPC lock-free en audio nativo',
        en: 'Lock-free IPC in native audio',
      },
    },
    {
      value: '0 deps',
      label: {
        es: 'Ejecutables C++ autocontenidos',
        en: 'Self-contained C++ binaries',
      },
    },
    {
      value: 'Full-Stack',
      label: {
        es: 'C++17/20 · React · Next.js · SQL',
        en: 'C++17/20 · React · Next.js · SQL',
      },
    },
  ],
  aboutIntro: {
    es: 'Me muevo con naturalidad entre el bajo nivel y el producto web. Cuando un problema exige control total del hardware y cero latencia, construyo ejecutables nativos en C++ con Direct2D/Direct3D y DSP propio. Cuando el valor está en la distribución, la automatización o el negocio B2B/B2C, diseño plataformas full-stack con TypeScript, React, Next.js, Node y bases relacionales.',
    en: 'I operate comfortably across low-level systems and modern web products. When a problem demands direct hardware control and minimal latency, I build native C++ binaries with Direct2D/Direct3D and custom DSP. When value lives in distribution, automation, or B2B/B2C operations, I architect full-stack platforms with TypeScript, React, Next.js, Node, and relational databases.',
  } satisfies LocalizedText,
  aboutSecondary: {
    es: 'A través de Hinovera Studio y proyectos para clientes como IANDENTAL, me encargo del ciclo completo: entendimiento del problema, arquitectura, interfaz, seguridad, testing y despliegue listo para producción.',
    en: 'Through Hinovera Studio and client engagements like IANDENTAL, I own the full lifecycle: problem framing, architecture, UX/UI, security hardening, automated testing, and production deployment.',
  } satisfies LocalizedText,
};

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: '01',
    title: {
      es: 'Rendimiento medible, cero bloatware',
      en: 'Measurable performance, zero bloat',
    },
    description: {
      es: 'Desde binarios C++ con CRT estático (/MT) y 0 dependencias hasta interfaces web livianas con carga bajo demanda. Cada milisegundo y cada megabyte justifican su existencia.',
      en: 'From static-CRT (/MT) C++ binaries with zero runtime dependencies to lean web apps with fast TTI. Every millisecond and megabyte must earn its place.',
    },
  },
  {
    number: '02',
    title: {
      es: 'Arquitectura honesta y resiliente',
      en: 'Resilient, honest architecture',
    },
    description: {
      es: 'Fallbacks deterministas antes que magia frágil: IA híbrida local + BYOK, cifrado Windows DPAPI, protección CSRF/RBAC, idempotencia en pagos y correos, y privacidad por defecto.',
      en: 'Deterministic fallbacks over fragile magic: local-first AI with optional BYOK, Windows DPAPI key vaults, strict CSRF/RBAC, idempotent payment/SMTP flows, and privacy by default.',
    },
  },
  {
    number: '03',
    title: {
      es: 'Diseño de producto pensado para usuarios reales',
      en: 'Product design built for real workflows',
    },
    description: {
      es: 'Atajos de teclado, visitas guiadas interactivas, flujos sin fricción y pantallas que reducen carga cognitiva tanto en una mesa de trading como en un catálogo B2B.',
      en: 'Keyboard-first ergonomics, guided interactive onboarding, frictionless flows, and interfaces that cut cognitive load—whether in a trading terminal or a B2B catalog.',
    },
  },
];
