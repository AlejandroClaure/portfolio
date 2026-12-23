# Alejandro Claure — Portfolio

Portfolio profesional bilingüe (**ES / EN**) de **Alejandro Claure** — Full-Stack & Native Systems Engineer y fundador de [Hinovera Studio](https://www.hinoverastudio.com).

Diseñado bajo una estética **Precision Dark Engineering** con foco en claridad, rendimiento, accesibilidad y casos de estudio técnicos reales (sin plantillas genéricas ni métricas ficticias).

## Proyectos destacados incluidos

### Sistemas Nativos & Tiempo Real (C++17 / C++20 · GPU · Audio DSP)
1. **BlackScalp** — Terminal nativa de trading y scalping en C++20 + Direct2D (60–120 FPS), WebSockets en vivo, bóveda Windows DPAPI y Copiloto IA Quant local (0 ms) + BYOK.
2. **GuitarGods** — Estudio de guitarra nativo ASIO/WASAPI en C++17 con 15 módulos DSP, carga de IRs `.wav`, 4x Oversampling, looper multipista e IA offline (1.100+ bandas).
3. **RotoBlade** — Compositor visual nativo de 5 capas (Direct3D 11 / Media Foundation), rotoscopía dual (GrabCut + backend ONNX opcional), tipografía cinética y exportación RGBA Alpha.
4. **BendZone** — Plataforma rítmica 3D para guitarra y bajo real acoplada en `< 1 ms` a GuitarGods mediante memoria compartida lock-free (*Zero ASIO Contention*).

### Plataformas Web Full-Stack, Fintech & IA
5. **AtomPay** — Detección automática de facturas y suscripciones desde Gmail (OAuth 2.0), cascada PDF → Tesseract OCR → reglas → Ollama fallback, AtomScore y asistente IA con n8n sobre React 19 + Express 5 + PostgreSQL (Neon).
6. **Hinovera Studio Platform** (`hinoverastudio.com`) — Storefront y backend de licencias en Next.js 15 + React 19 + Prisma + MySQL + Mercado Pago Checkout Pro + descargas privadas con verificación SHA-256.
7. **IANDENTAL** (`iandental.com`) — Portal comercial B2B/B2C odontológico con carrito de cotización resiliente e importador inteligente de catálogos PDF (PDF.js por coordenadas + OCR + pantalla de aprobación/diff).

## Stack del portfolio

- **Framework:** React 19 + Vite 6 + TypeScript (strict)
- **Estilos:** Tailwind CSS v4 + fuentes self-hosted (`Plus Jakarta Sans` & `JetBrains Mono` vía `@fontsource`)
- **Iconografía:** `lucide-react`
- **Media:** Capturas reales optimizadas a WebP + diagramas de arquitectura SVG a medida
- **Accesibilidad & Calidad:** Navegación por teclado (`Esc`, `←`, `→` en modales), ARIA, contraste WCAG AA/AAA y soporte de `prefers-reduced-motion`

## Estructura

```text
src/
├── context/LocaleContext.tsx       # Selector bilingüe ES/EN con persistencia
├── data/
│   ├── profile.ts                  # Identidad, propuesta de valor y principios
│   ├── projects.ts                 # Casos de estudio centralizados (ES/EN)
│   ├── skills.ts                   # Stack agrupado por dominio
│   ├── experience.ts               # Trayectoria (IANDENTAL, Hinovera Studio, AtomPay)
│   └── ui.ts                       # Textos de interfaz bilingües
├── components/
│   ├── layout/                     # Navbar y Footer
│   ├── sections/                   # Hero, Projects, CaseStudyModal, About, Stack, Experience, Contact
│   └── ui/ProjectBlueprint.tsx     # Esquemas técnicos SVG por sistema
└── public/projects/                # Capturas optimizadas en WebP
```

## Scripts locales

```bash
npm install
npm run dev      # Servidor de desarrollo en http://localhost:5173
npm run build    # Typecheck (tsc -b) + build de producción en dist/
npm run preview  # Previsualizar build de producción
```

## Contacto

- **Email:** alejandroclaure01@gmail.com
- **GitHub:** https://github.com/AlejandroClaure/
- **LinkedIn:** https://www.linkedin.com/in/alejandro-claure/
- **Estudio:** https://www.hinoverastudio.com
