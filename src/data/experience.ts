import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'iandental',
    period: {
      es: '2026 · Proyecto Reciente',
      en: '2026 · Latest Delivery',
    },
    role: {
      es: 'Full-Stack Engineer (End-to-End)',
      en: 'Full-Stack Engineer (End-to-End)',
    },
    organization: 'IANDENTAL',
    organizationUrl: 'https://iandental.com',
    type: {
      es: 'Cliente comercial · B2B/B2C',
      en: 'Client Engagement · B2B/B2C',
    },
    summary: {
      es: 'Diseño y desarrollo completo de la plataforma web odontológica, panel administrativo, flujo de cotizaciones persistentes y motor híbrido de importación masiva de catálogos PDF.',
      en: 'End-to-end architecture and delivery of the commercial dental platform, admin panel, persistent quote-cart flow, and hybrid bulk PDF catalog importer.',
    },
    highlights: [
      {
        es: 'Construcción de importador inteligente PDF.js (reconstrucción de tablas por coordenadas + imágenes embebidas + OCR configurable) con scoring de confianza y pantalla admin de aprobación/diff.',
        en: 'Built a coordinate-based PDF.js + OCR catalog importer extracting embedded images with confidence scoring and a visual admin diff/approval workflow.',
      },
      {
        es: 'Carrito de cotización sincronizado entre navegador y MySQL con snapshots históricos y envío de correos comerciales tolerante a fallos SMTP con reintento idempotente.',
        en: 'Engineered a browser-to-MySQL quote cart with historical SKU snapshots and idempotent SMTP retry resilience.',
      },
      {
        es: 'Endurecimiento completo (JWT HttpOnly, CSRF double-submit, magic-bytes en uploads, Helmet CSP) y suite de pruebas automatizadas con Vitest + Supertest.',
        en: 'Hardened production security (HttpOnly JWT, double-submit CSRF, upload magic-byte checks, Helmet CSP) backed by a Vitest + Supertest suite.',
      },
    ],
    stack: ['React 18', 'TypeScript', 'Express', 'Prisma', 'MySQL', 'PDF.js', 'Tesseract OCR', 'Vitest'],
  },
  {
    id: 'hinovera-studio',
    period: {
      es: '2025 — Presente',
      en: '2025 — Present',
    },
    role: {
      es: 'Fundador & Principal Software Engineer',
      en: 'Founder & Principal Software Engineer',
    },
    organization: 'Hinovera Studio',
    organizationUrl: 'https://www.hinoverastudio.com',
    type: {
      es: 'Estudio propio de software',
      en: 'Independent Software Studio',
    },
    summary: {
      es: 'Creación y publicación de una suite de 4 aplicaciones nativas de alto rendimiento en C++17/20 para Windows x64 junto con su plataforma web e-commerce y servidor de licencias en Next.js + MySQL.',
      en: 'Created and shipped a suite of 4 high-performance native C++17/20 Windows x64 applications alongside their Next.js + MySQL storefront and licensing platform.',
    },
    highlights: [
      {
        es: 'Lanzamiento de GuitarGods (DSP audio ASIO), BendZone (IPC lock-free < 1 ms + Direct3D 11), BlackScalp (terminal de trading GPU 120 FPS) y RotoBlade (rotoscopía y compositor de 5 capas).',
        en: 'Shipped GuitarGods (ASIO audio DSP), BendZone (< 1 ms lock-free IPC + Direct3D 11), BlackScalp (120 FPS GPU trading terminal), and RotoBlade (5-layer rotoscoping compositor).',
      },
      {
        es: 'Desarrollo de hinoverastudio.com con Mercado Pago Checkout Pro + Webhooks, streaming privado de instaladores con SHA-256, panel admin y renovaciones silenciosas cifradas con DPAPI.',
        en: 'Built hinoverastudio.com featuring Mercado Pago Checkout Pro + webhooks, SHA-256 verified private binary streaming, admin dashboard, and DPAPI-encrypted desktop licensing.',
      },
    ],
    stack: ['C++17 / C++20', 'Direct3D 11 / Direct2D', 'ASIO DSP', 'Next.js 15', 'Prisma', 'MySQL', 'Mercado Pago'],
  },
  {
    id: 'atompay',
    period: {
      es: '2025 — 2026',
      en: '2025 — 2026',
    },
    role: {
      es: 'Full-Stack & AI Pipeline Engineer',
      en: 'Full-Stack & AI Pipeline Engineer',
    },
    organization: 'AtomPay',
    type: {
      es: 'Producto Fintech · SaaS',
      en: 'Fintech Product · SaaS',
    },
    summary: {
      es: 'Arquitectura completa de una plataforma de finanzas personales que ingesta facturas automáticamente desde Gmail, clasifica gastos recurrentes y ofrece simulación de escenarios + asistente IA.',
      en: 'Full architecture of a personal finance platform ingesting recurring bills automatically from Gmail, scoring spending health, and powering budget simulations + AI chat.',
    },
    highlights: [
      {
        es: 'Pipeline multi-etapa (PDF → OCR Tesseract → HTML → reglas → Ollama fallback) respaldado por 20+ modelos Prisma en PostgreSQL serverless (Neon) y escaneos programados vía n8n.',
        en: 'Built a multi-stage extraction cascade (PDF → Tesseract OCR → HTML → deterministic rules → Ollama fallback) over 20+ Neon PostgreSQL models with scheduled n8n scans.',
      },
      {
        es: 'Dashboard analítico bilingüe (React 19 + Recharts) con índice AtomScore, detección automática de aumentos anómalos y reportes PDF descargables.',
        en: 'Delivered a bilingual analytics dashboard (React 19 + Recharts) with AtomScore health scoring, anomaly detection, and downloadable PDF reports.',
      },
    ],
    stack: ['React 19', 'Express 5', 'PostgreSQL (Neon)', 'Gmail API', 'OAuth 2.0', 'Tesseract', 'Ollama', 'n8n', 'Docker'],
  },
];
