import type { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'systems',
    title: {
      es: 'Sistemas Nativos & Tiempo Real',
      en: 'Native Systems & Real-Time',
    },
    subtitle: {
      es: 'Motores de baja latencia, gráficos GPU y audio DSP sin dependencias externas.',
      en: 'Low-latency engines, GPU rendering, and audio DSP with zero external runtimes.',
    },
    items: [
      'C++17 / C++20',
      'Win32 API',
      'Direct3D 11',
      'Direct2D & DirectWrite',
      'ASIO / WASAPI Audio',
      'DSP & Convolución IR',
      'Lock-Free IPC',
      'Windows Media Foundation',
      'Windows DPAPI',
      'CMake / MSVC (/MT)',
    ],
  },
  {
    id: 'frontend',
    title: {
      es: 'Frontend & Producto UI',
      en: 'Frontend & Product UI',
    },
    subtitle: {
      es: 'Interfaces nítidas, accesibles y enfocadas en velocidad y claridad visual.',
      en: 'Crisp, accessible interfaces built for speed, ergonomics, and visual clarity.',
    },
    items: [
      'TypeScript',
      'React 18 / 19',
      'Next.js 15 (App Router)',
      'Vite',
      'Tailwind CSS v4',
      'Radix UI',
      'React Hook Form',
      'Recharts',
      'HTML Semántico & ARIA',
      'Responsive Mobile-First',
    ],
  },
  {
    id: 'backend',
    title: {
      es: 'Backend, APIs & Bases de Datos',
      en: 'Backend, APIs & Databases',
    },
    subtitle: {
      es: 'Arquitecturas REST seguras, pagos, autenticación y persistencia relacional.',
      en: 'Secure REST architectures, payment flows, auth systems, and relational storage.',
    },
    items: [
      'Node.js',
      'Express 4 / 5',
      'Prisma ORM',
      'PostgreSQL (Neon)',
      'MySQL / MariaDB',
      'SQLite (WAL)',
      'JWT / OAuth 2.0 / RBAC',
      'Mercado Pago & Webhooks',
      'WebSockets',
      'Zod Validation',
    ],
  },
  {
    id: 'ai-data',
    title: {
      es: 'IA Aplicada, OCR & Automatización',
      en: 'Applied AI, OCR & Automation',
    },
    subtitle: {
      es: 'Pipelines híbridos local-first combinando determinismo con modelos neuronales.',
      en: 'Hybrid local-first pipelines combining deterministic engines with neural models.',
    },
    items: [
      'PDF.js & Extracción de Tablas',
      'Tesseract OCR',
      'ONNX Runtime',
      'Whisper.cpp Offline',
      'Ollama (LLM Local)',
      'BYOK (Gemini / OpenAI / Claude)',
      'n8n Workflows',
      'Gmail API',
    ],
  },
  {
    id: 'quality',
    title: {
      es: 'Seguridad, Testing & Despliegue',
      en: 'Security, Testing & Delivery',
    },
    subtitle: {
      es: 'Hardening de producción, pruebas automatizadas y empaquetado reproducible.',
      en: 'Production hardening, automated verification, and reproducible packaging.',
    },
    items: [
      'Vitest & Supertest',
      'Helmet / CSP / CSRF',
      'SHA-256 Verification',
      'Docker & Nginx',
      'Hostinger Node.js / Cron',
      'Git & GitHub',
      'Installers Windows x64',
    ],
  },
];
