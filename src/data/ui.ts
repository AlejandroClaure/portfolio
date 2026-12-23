import type { Locale } from '../types/portfolio';

export const UI_COPY = {
  es: {
    skipToContent: 'Ir al contenido principal',
    nav: {
      projects: 'Proyectos',
      about: 'Enfoque',
      stack: 'Stack',
      experience: 'Experiencia',
      contact: 'Contacto',
    },
    hero: {
      ctaPrimary: 'Explorar casos de estudio',
      ctaSecondary: 'Hablemos',
      scrollHint: 'Deslizá para ver arquitectura y proyectos',
    },
    projects: {
      eyebrow: 'Casos de estudio',
      title: 'Ingeniería aplicada a productos reales',
      subtitle:
        'Cada proyecto resuelve un problema concreto: desde baja latencia en C++ y GPU hasta plataformas full-stack con pagos, OCR e inteligencia artificial.',
      filterAll: 'Todos',
      filterNative: 'Sistemas Nativos C++',
      filterFullstack: 'Full-Stack Web & IA',
      viewCaseStudy: 'Ver caso de estudio',
      liveDemo: 'Sitio',
      screenshotsBadge: 'capturas reales',
      architectureBadge: 'arquitectura interactiva',
    },
    modal: {
      close: 'Cerrar caso de estudio',
      problem: 'El problema',
      role: 'Mi rol',
      challenge: 'Desafío técnico destacado',
      architecture: 'Decisiones clave de arquitectura',
      impact: 'Resultado e impacto',
      gallery: 'Capturas reales del producto',
      architectureView: 'Esquema técnico del sistema',
      stackTitle: 'Stack técnico',
      clickToZoom: 'Clic para ampliar',
      nextProject: 'Siguiente caso',
      prevProject: 'Caso anterior',
    },
    about: {
      eyebrow: 'Enfoque técnico',
      title: 'Cómo pienso y construyo software',
      studioCta: 'Conocer Hinovera Studio',
    },
    stack: {
      eyebrow: 'Stack técnico',
      title: 'Herramientas elegidas según el problema',
      subtitle:
        'Sin barras de porcentaje arbitrarias: tecnologías que uso hoy en producción a lo largo de mis 7 proyectos.',
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia y entregas recientes',
      subtitle:
        'Proyectos comerciales, ingeniería de sistemas propios y trabajo full-stack orientado a negocio.',
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Construimos algo sólido juntos?',
      subtitle:
        'Estoy disponible para sumarme a equipos de ingeniería remotos de alto impacto o diseñar y desarrollar tu próximo producto a medida.',
      copyEmail: 'Copiar email',
      copied: 'Email copiado',
      sendEmail: 'Escribir un email',
      responseNote: 'Respuesta habitual en menos de 24 hs · Remoto (GMT-3)',
      hybridTags: ['Roles Full-Stack / Systems Remotos', 'Proyectos Freelance a Medida', 'Consultoría de Arquitectura'],
    },
    footer: {
      builtWith: 'Diseñado y desarrollado por Alejandro Claure · React, TypeScript & Tailwind CSS.',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Projects',
      about: 'Approach',
      stack: 'Stack',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      ctaPrimary: 'Explore case studies',
      ctaSecondary: "Let's talk",
      scrollHint: 'Scroll to inspect architecture & shipped work',
    },
    projects: {
      eyebrow: 'Case Studies',
      title: 'Engineering applied to real products',
      subtitle:
        'Every project solves a concrete technical problem—from low-latency C++ & GPU engines to full-stack platforms with payments, OCR, and AI.',
      filterAll: 'All',
      filterNative: 'Native C++ Systems',
      filterFullstack: 'Full-Stack Web & AI',
      viewCaseStudy: 'Read case study',
      liveDemo: 'Live',
      screenshotsBadge: 'real screenshots',
      architectureBadge: 'system blueprint',
    },
    modal: {
      close: 'Close case study',
      problem: 'The problem',
      role: 'My role',
      challenge: 'Core technical challenge',
      architecture: 'Key architectural decisions',
      impact: 'Outcome & impact',
      gallery: 'Real product screenshots',
      architectureView: 'System architecture blueprint',
      stackTitle: 'Tech stack',
      clickToZoom: 'Click to expand',
      nextProject: 'Next case',
      prevProject: 'Previous case',
    },
    about: {
      eyebrow: 'Engineering Approach',
      title: 'How I think about and build software',
      studioCta: 'Explore Hinovera Studio',
    },
    stack: {
      eyebrow: 'Tech Stack',
      title: 'Tools chosen for the problem at hand',
      subtitle:
        'No arbitrary percentage bars—just the technologies actively shipping across my 7 production projects.',
    },
    experience: {
      eyebrow: 'Background',
      title: 'Experience & recent deliveries',
      subtitle:
        'Commercial client deliveries, self-published native software, and business-driven full-stack work.',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something solid together",
      subtitle:
        'Available for high-impact remote engineering teams as well as bespoke full-stack or native product builds.',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      sendEmail: 'Send an email',
      responseNote: 'Typically replies within 24h · Remote (GMT-3)',
      hybridTags: ['Remote Full-Stack / Systems Roles', 'Bespoke Freelance Builds', 'Architecture Consulting'],
    },
    footer: {
      builtWith: 'Designed & engineered by Alejandro Claure · React, TypeScript & Tailwind CSS.',
      rights: 'All rights reserved.',
    },
  },
} as const satisfies Record<Locale, unknown>;
