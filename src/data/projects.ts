import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'blackscalp',
    number: '01',
    name: 'BlackScalp',
    category: 'native',
    featured: true,
    year: '2026',
    status: {
      es: 'Producto comercial · Hinovera Studio',
      en: 'Commercial Product · Hinovera Studio',
    },
    tagline: {
      es: 'Terminal nativa de trading y scalping GPU a 60–120 FPS con copiloto IA cuantitativo.',
      en: 'Native GPU trading & scalping terminal at 60–120 FPS with a local quantitative AI copilot.',
    },
    summary: {
      es: 'Aplicación de escritorio Windows x64 escrita en C++20 + Direct2D sin Electron ni dependencias externas. Unifica gráficos multi-mercado en vivo, ejecución 1-clic con SL/TP arrastrables, brokers cifrados con DPAPI y análisis cuantitativo local de 0 ms.',
      en: 'Windows x64 native desktop app built in C++20 + Direct2D with no Electron or external runtimes. Combines live multi-market charting, 1-click execution with draggable SL/TP, DPAPI-encrypted broker vaults, and a 0 ms local quant engine.',
    },
    problem: {
      es: 'Las plataformas web de trading consumen gigabytes de RAM, sufren latencia visual en mercados rápidos y exponen al trader a errores operativos o pérdida de disciplina durante sesiones de alta volatilidad.',
      en: 'Browser-based trading platforms consume gigabytes of RAM, lag under rapid market ticks, and lack strict operational guardrails during volatile sessions.',
    },
    role: {
      es: 'Arquitectura C++20 end-to-end, motor gráfico Direct2D, integración de brokers, motor cuantitativo local y diseño de interfaz.',
      en: 'End-to-end C++20 architecture, Direct2D rendering engine, broker integrations, local quant engine, and product UI.',
    },
    technicalChallenge: {
      es: 'Renderizar gráficos multi-temporalidad (vistas 2x/4x), DOM + Tape y líneas SL/TP arrastrables a 60–120 FPS sobre streams WebSocket en milisegundos, protegiendo las órdenes mediante Stale Data Guard (>4.5 s sin ticks), FLATTEN ALL instantáneo y órdenes OCO/Bracket nativas en el servidor del broker.',
      en: 'Rendering multi-timeframe charts (2x/4x views), DOM + Tape, and draggable SL/TP lines at 60–120 FPS over millisecond WebSocket feeds while enforcing Stale Data Guard (>4.5 s heartbeat timeout), instant FLATTEN ALL, and server-side OCO/Bracket protection.',
    },
    architectureDecisions: [
      {
        es: 'Ejecutable único autocontenido en C++20 + Win32 + Direct2D/DirectWrite con CRT estático (/MT): 0% telemetría y arranque instantáneo.',
        en: 'Single self-contained C++20 + Win32 + Direct2D/DirectWrite executable with static CRT (/MT): 0% telemetry and instant cold start.',
      },
      {
        es: 'Copiloto IA de 2 capas: motor cuantitativo local en C++ (0 ms, offline) que calcula régimen ADX, niveles S/R y ATR; y capa explicadora opcional BYOK (Gemini/OpenAI/Claude) que solo interpreta el JSON exacto de la Capa 1 sin inventar precios.',
        en: 'Two-layer AI copilot: local C++ quant engine (0 ms, offline) computing ADX regimes, S/R levels, and ATR; plus optional BYOK explainer (Gemini/OpenAI/Claude) strictly grounded on Layer 1 JSON.',
      },
      {
        es: 'Bóveda de API Keys cifrada con Windows DPAPI (CryptProtectData) vinculada al usuario local + Diario de Trading en SQLite WAL con curva de Equity y Bar Replay 1x–20x.',
        en: 'Windows DPAPI-encrypted API key vault (CryptProtectData) bound to the OS user + SQLite WAL trading journal with Direct2D equity curve and 1x–20x Bar Replay.',
      },
    ],
    impact: {
      es: 'Terminal profesional bilingüe (ES/EN) lista para producción con feeds reales de Binance, Yahoo Finance y Monitor Dólar Argentina, conectividad real a Binance Spot/Futuros, Bybit V5 y Alpaca Markets.',
      en: 'Production bilingual (ES/EN) desktop terminal streaming live Binance, Yahoo Finance, and Argentina FX markets with direct execution on Binance Spot/Futures, Bybit V5, and Alpaca Markets.',
    },
    metrics: [
      { value: '60–120 FPS', label: { es: 'Motor gráfico Direct2D', en: 'Direct2D chart engine' } },
      { value: '0 ms', label: { es: 'Motor Quant IA local', en: 'Local C++ Quant AI' } },
      { value: 'DPAPI', label: { es: 'Bóveda local cifrada', en: 'OS-bound key vault' } },
    ],
    stack: ['C++20', 'Win32', 'Direct2D', 'WebSockets', 'SQLite WAL', 'Windows DPAPI', 'Binance / Bybit / Alpaca', 'BYOK AI'],
    accentColor: 'emerald',
    diagramType: 'blackscalp',
    coverImage: './projects/blackscalp-01.webp',
    screenshots: [
      {
        src: './projects/blackscalp-01.webp',
        alt: {
          es: 'Terminal principal de BlackScalp con velas Direct2D, DOM y panel 1-Clic',
          en: 'BlackScalp main terminal with Direct2D candlesticks, DOM, and 1-Click panel',
        },
        caption: {
          es: 'Terminal principal a 60–120 FPS con velas GPU, libro de órdenes y ejecución 1-Clic.',
          en: 'Main 60–120 FPS terminal with GPU candlesticks, order book, and 1-Click execution.',
        },
      },
      {
        src: './projects/blackscalp-02.webp',
        alt: {
          es: 'Copiloto IA Quant previsualizando plan SL/TP sobre el gráfico',
          en: 'Quant AI Copilot previewing SL/TP trade plan directly on the chart',
        },
        caption: {
          es: 'Copiloto IA Quant (Capa 1 C++ + Capa 2 BYOK) con previsualización arrastrable en gráfico.',
          en: 'Quant AI Copilot (Layer 1 C++ + Layer 2 BYOK) with draggable on-chart plan preview.',
        },
      },
      {
        src: './projects/blackscalp-05.webp',
        alt: {
          es: 'Vista 4x multi-temporalidad simultánea en BlackScalp',
          en: '4x synchronized multi-timeframe workspace in BlackScalp',
        },
        caption: {
          es: 'Workspace 4x multi-temporalidad con indicadores acelerados por GPU.',
          en: '4x multi-timeframe workspace with GPU-accelerated indicators.',
        },
      },
      {
        src: './projects/blackscalp-07.webp',
        alt: {
          es: 'Diario de Trading en SQLite WAL con curva de Equity y analítica',
          en: 'SQLite WAL Trading Journal with Equity curve and performance analytics',
        },
        caption: {
          es: 'Diario de Trading local (SQLite WAL): Winrate, Profit Factor, Expectancy y curva de Equity.',
          en: 'Local Trading Journal (SQLite WAL): Winrate, Profit Factor, Expectancy, and Equity curve.',
        },
      },
    ],
    links: {
      live: 'https://www.hinoverastudio.com/products/blackscalp',
      liveLabel: { es: 'Ver en Hinovera Studio', en: 'View on Hinovera Studio' },
    },
  },
  {
    id: 'guitargods',
    number: '02',
    name: 'GuitarGods',
    category: 'native',
    featured: true,
    year: '2026',
    status: {
      es: 'Producto estrella · Hinovera Studio',
      en: 'Flagship Product · Hinovera Studio',
    },
    tagline: {
      es: 'Estudio de guitarra nativo de baja latencia (ASIO/WASAPI) con 15 módulos DSP e IA offline.',
      en: 'Low-latency native guitar studio (ASIO/WASAPI) with 15 DSP modules and offline AI tone generation.',
    },
    summary: {
      es: 'Motor de audio en tiempo real escrito en C++17 + Direct2D con 112 presets de fábrica, carga de Impulse Responses (.wav), HQ 4x Oversampling, panel STUDIO (looper de 4 pistas, grabador WAV + DI limpio), soporte USB MIDI y generador de tonos con IA para más de 1.100 bandas.',
      en: 'Real-time audio engine built in C++17 + Direct2D featuring 112 factory presets, custom .wav Impulse Responses, HQ 4x Oversampling, integrated STUDIO panel (4-track looper, dual WET+DI WAV recorder), USB MIDI, and an offline AI tone generator covering 1,100+ bands.',
    },
    problem: {
      es: 'Los guitarristas suelen necesitar DAWs pesados, múltiples plugins pagos y drivers complejos solo para ensayar, grabar o recrear un tono específico sin latencia perceptible.',
      en: 'Guitarists typically juggle heavy DAWs, fragmented paid plugins, and fragile audio routing just to practice, record, or dial in a specific artist tone without noticeable latency.',
    },
    role: {
      es: 'Diseño e ingeniería completa: motor DSP en tiempo real, drivers ASIO/WASAPI, UI Direct2D, motor IA offline y sistema de licencias/actualizaciones.',
      en: 'Full design & engineering: real-time DSP engine, ASIO/WASAPI audio drivers, Direct2D interface, offline AI engine, and licensing/update system.',
    },
    technicalChallenge: {
      es: 'Procesar en tiempo real una cadena reordenable de 15 módulos DSP (incluyendo convolución de gabinetes IR y 4x Oversampling) con buffers de 64–128 samples a 48 kHz sin glitches, mientras se alimenta el osciloscopio en vivo, el afinador cromático y el looper multipista.',
      en: 'Processing a reorderable 15-module DSP chain (including IR cabinet convolution and 4x Oversampling) at 64–128 sample buffers (48 kHz) without audio dropouts, while driving a live oscilloscope, chromatic tuner, and 4-track looper.',
    },
    architectureDecisions: [
      {
        es: 'Compilación endurecida en C++17 (/MT, /guard:cf, ASLR, DEP, HighEntropyVA): binario único sin Visual C++ Redistributable ni runtimes externos.',
        en: 'Hardened C++17 build (/MT, /guard:cf, ASLR, DEP, HighEntropyVA): single executable requiring zero Visual C++ Redistributables or external runtimes.',
      },
      {
        es: 'Generador de tonos híbrido ("IA Banda"): motor local offline con >1.100 artistas y 425 álbumes con búsqueda tolerante a errores (0 tokens), extensible vía BYOK con Gemini, OpenAI o Claude.',
        en: 'Hybrid tone generator ("IA Banda"): offline local engine indexing 1,100+ artists and 425 albums with fuzzy matching (0 tokens), optionally extended via BYOK Gemini, OpenAI, or Claude.',
      },
      {
        es: 'Arquitectura Bridge SDK sobre memoria compartida para acoplar apps satélite (como BendZone) sin disputar el driver exclusivo ASIO.',
        en: 'Shared-memory Bridge SDK enabling companion apps (such as BendZone) to tap real-time DSP audio without ASIO driver contention.',
      },
    ],
    impact: {
      es: 'Producto insignia comercializado en Hinovera Studio con modo instalado y portable, actualización en 1 clic verificada por SHA-256 y visita guiada interactiva integrada (F1).',
      en: 'Flagship commercial release on Hinovera Studio shipping both installed and portable modes, 1-click SHA-256 verified updates, and built-in interactive onboarding (F1).',
    },
    metrics: [
      { value: '15 DSP', label: { es: 'Módulos encadenables + IR', en: 'Chainable modules + IRs' } },
      { value: '1.100+', label: { es: 'Bandas en IA offline', en: 'Bands in offline AI' } },
      { value: '64 smp', label: { es: 'Buffer ASIO a 48 kHz', en: 'ASIO buffer at 48 kHz' } },
    ],
    stack: ['C++17', 'ASIO / WASAPI', 'DSP & Convolución IR', 'Direct2D', 'USB MIDI', 'Windows DPAPI', 'SHA-256 Updater', 'BYOK AI'],
    accentColor: 'amber',
    diagramType: 'guitargods',
    links: {
      live: 'https://www.hinoverastudio.com',
      liveLabel: { es: 'Ver en Hinovera Studio', en: 'View on Hinovera Studio' },
    },
  },
  {
    id: 'rotoblade',
    number: '03',
    name: 'RotoBlade',
    category: 'native',
    featured: true,
    year: '2026',
    status: {
      es: 'Producto comercial · Hinovera Studio',
      en: 'Commercial Product · Hinovera Studio',
    },
    tagline: {
      es: 'Rotoscopía nativa, compositor visual de 5 capas y tipografía cinética en un solo ejecutable.',
      en: 'Native desktop rotoscoping, 5-layer visual compositor, and kinetic typography in one executable.',
    },
    summary: {
      es: 'Software nativo Windows x64 en C++20 + Direct3D 11 / Direct2D / Media Foundation diseñado para resolver en minutos lo que hoy exige alternar entre After Effects, Premiere, CapCut Pro y herramientas cloud de recorte.',
      en: 'Native Windows x64 software built in C++20 + Direct3D 11 / Direct2D / Media Foundation that replaces jumping across After Effects, Premiere, CapCut Pro, and cloud cutout tools.',
    },
    problem: {
      es: 'Crear videos con texto detrás del sujeto, rotoscopía limpia, freeze-frames documentales y subtítulos virales suele requerir suites pesadas por suscripción, subida a la nube o marcas de agua.',
      en: 'Producing text-behind-subject edits, clean rotoscoping, documentary freeze-frames, and dynamic subtitles usually forces creators into heavy subscription suites, cloud uploads, or watermarked apps.',
    },
    role: {
      es: 'Ingeniería completa del compositor GPU de 5 capas, motor de segmentación dual, pipeline de video/audio DSP y UX orientada a creadores.',
      en: 'Full engineering of the 5-layer GPU compositor, dual segmentation engine, video/audio DSP pipeline, and creator-centric UX.',
    },
    technicalChallenge: {
      es: 'Integrar en tiempo real segmentación interactiva por trazos (GrabCut rápido + propagación cuadro a cuadro con seguimiento de movimiento), oclusión automática de tipografía detrás del sujeto y exportación con canal Alpha real (PNG RGBA 32-bit, MP4 H.264/HEVC GPU y puente ProRes 4444).',
      en: 'Combining real-time interactive stroke segmentation (fast GrabCut + frame-to-frame motion propagation), automatic text occlusion behind moving subjects, and true Alpha exports (32-bit RGBA PNG, GPU H.264/HEVC MP4, and ProRes 4444 bridge).',
    },
    architectureDecisions: [
      {
        es: 'Compositor de 5 capas determinista: Fondo → FX de Fondo (LUTs .cube 1D/3D, Bokeh, Ken Burns) → Texto detrás del sujeto → Sujeto rotoscopeado (borde neón/papel rasgado) → Subtítulos frontales.',
        en: 'Deterministic 5-layer compositor: Background → Background FX (1D/3D .cube LUTs, Bokeh, Ken Burns) → Text behind subject → Rotoscoped subject (neon/torn-paper edge) → Foreground captions.',
      },
      {
        es: 'Interfaz modular ISegmentationBackend: núcleo nativo 0 MB integrado + detección opcional de onnxruntime.dll (MODNet/RMBG/U2Net) y whisper.cpp local sin enviar archivos a servidores.',
        en: 'Modular ISegmentationBackend interface: built-in 0 MB native engine plus optional local onnxruntime.dll (MODNet/RMBG/U2Net) and whisper.cpp transcription with zero cloud uploads.',
      },
      {
        es: 'Motor tipográfico DirectWrite con fuentes del sistema + carpeta portable, animación en 3 estados (IN/HOLD/OUT), importación/exportación .SRT/.ASS y Safe Zones para TikTok/Reels/Shorts.',
        en: 'DirectWrite typography engine supporting all system + portable fonts, 3-state animations (IN/HOLD/OUT), .SRT/.ASS import/export, and TikTok/Reels/Shorts Safe Zones.',
      },
    ],
    impact: {
      es: 'Herramienta 100% offline, bilingüe (ES/EN), sin suscripciones ni marcas de agua, con tutorial interactivo de 8 pasos y Batch Cutout de fotos en 1 clic.',
      en: '100% offline, bilingual (ES/EN) creative tool with no subscriptions or watermarks, featuring an 8-step interactive tutorial and 1-click photo Batch Cutout.',
    },
    metrics: [
      { value: '5 capas', label: { es: 'Compositor GPU en vivo', en: 'Live GPU compositor' } },
      { value: '100% local', label: { es: 'ONNX + Whisper opcional', en: 'Optional ONNX + Whisper' } },
      { value: '32-bit', label: { es: 'Exportación RGBA Alpha', en: 'RGBA Alpha export' } },
    ],
    stack: ['C++20', 'Direct3D 11', 'Direct2D / DirectWrite', 'Media Foundation', 'WIC', 'GrabCut / CV', 'ONNX Runtime', 'Whisper.cpp'],
    accentColor: 'violet',
    diagramType: 'rotoblade',
    coverImage: './projects/rotoblade-01.webp',
    screenshots: [
      {
        src: './projects/rotoblade-01.webp',
        alt: {
          es: 'Compositor de RotoBlade con tipografía cinética detrás del sujeto',
          en: 'RotoBlade compositor showing kinetic typography occluded behind subject',
        },
        caption: {
          es: 'Compositor de 5 capas: tipografía cinética automáticamente ocluida detrás del sujeto.',
          en: '5-layer compositor: kinetic typography automatically occluded behind the subject.',
        },
      },
      {
        src: './projects/rotoblade-02.webp',
        alt: {
          es: 'Motor de rotoscopía con vista de máscara Rubylith en RotoBlade',
          en: 'Rotoscoping engine with Rubylith mask preview in RotoBlade',
        },
        caption: {
          es: 'Segmentación interactiva con trazos +/−, refinado de bordes y vista Rubylith.',
          en: 'Interactive +/− stroke segmentation, edge refinement, and Rubylith mask view.',
        },
      },
      {
        src: './projects/rotoblade-03.webp',
        alt: {
          es: 'Reencuadre vertical 9:16 con Safe Zones y subtítulos dinámicos',
          en: 'Vertical 9:16 reframe with Safe Zones and dynamic subtitle presets',
        },
        caption: {
          es: 'Reencuadre 9:16 para Reels/Shorts/TikTok con Safe Zones y 16 presets de subtítulos.',
          en: '9:16 reframe for Reels/Shorts/TikTok with Safe Zones and 16 subtitle presets.',
        },
      },
      {
        src: './projects/rotoblade-04.webp',
        alt: {
          es: 'Efecto Freeze-Frame documental con borde papel rasgado en 1 clic',
          en: '1-click documentary Freeze-Frame with torn-paper border effect',
        },
        caption: {
          es: 'Freeze-Frame documental en 1 clic: recorte con borde papel rasgado, halftone y título.',
          en: '1-click documentary Freeze-Frame: torn-paper cutout, halftone backdrop, and title.',
        },
      },
    ],
    links: {
      live: 'https://www.hinoverastudio.com',
      liveLabel: { es: 'Ver en Hinovera Studio', en: 'View on Hinovera Studio' },
    },
  },
  {
    id: 'bendzone',
    number: '04',
    name: 'BendZone',
    category: 'native',
    year: '2026',
    status: {
      es: 'Producto comercial · Hinovera Studio',
      en: 'Commercial Product · Hinovera Studio',
    },
    tagline: {
      es: 'Plataforma rítmica 3D para guitarra y bajo real acoplada en < 1 ms con GuitarGods.',
      en: '3D rhythm & practice platform for real guitar and bass coupled at < 1 ms with GuitarGods.',
    },
    summary: {
      es: 'Juego rítmico y estudio de práctica interactivo en C++17 + Direct3D 11 que se enlaza con GuitarGods mediante memoria compartida lock-free para evaluar ataque de púa, pitch continuo, bends exactos y acordes polifónicos sin disputar el driver ASIO.',
      en: 'Interactive rhythm game and practice studio in C++17 + Direct3D 11 linked to GuitarGods over lock-free shared memory to score pick attacks, continuous pitch, micro-bends, and polyphonic chords with Zero ASIO Contention.',
    },
    problem: {
      es: 'En Windows, los drivers ASIO son exclusivos por proceso: ejecutar un simulador de amplificador y una app de práctica rítmica al mismo tiempo suele ser imposible o introduce latencia inutilizable.',
      en: 'On Windows, ASIO drivers are process-exclusive—running an amp simulator alongside an interactive guitar learning app simultaneously usually fails or adds unusable latency.',
    },
    role: {
      es: 'Diseño del protocolo IPC lock-free, motor de render 3D Direct3D 11 (60–144 FPS), parsers de formatos musicales y sincronización multi-fuente.',
      en: 'Lock-free IPC protocol design, Direct3D 11 3D rendering engine (60–144 FPS), music format parsers, and multi-source sync.',
    },
    technicalChallenge: {
      es: 'Sincronizar un reloj maestro sub-milisegundo (hostSampleClock + QPC) entre dos procesos nativos independientes, inyectar audio estéreo de vuelta a la salida ASIO de GuitarGods y medir bends de 1/4 a 1.5 tonos + vibrato en tiempo real.',
      en: 'Synchronizing a sub-millisecond master clock (hostSampleClock + QPC) across two separate native processes, injecting stereo playback back into GuitarGods ASIO output, and tracking 1/4 to 1.5-step bends + vibrato live.',
    },
    architectureDecisions: [
      {
        es: 'Bridge lock-free Local\\GuitarGods_Bridge_v1 (< 1 ms): transmite onsetCounter, pitch en cents, espectro polifónico de 48 notas (C2–B5), señal DI limpia y cambio automático de presets por sección.',
        en: 'Lock-free Local\\GuitarGods_Bridge_v1 (< 1 ms): streams onsetCounter, continuous pitch in cents, 48-note polyphonic spectrum (C2–B5), clean DI audio, and automated preset switching per song section.',
      },
      {
        es: 'Parsers nativos de formatos estándar de la industria: Guitar Pro (.gp3/.gp4/.gp5/.gpx/.gp), MIDI (.mid), Tab ASCII (.txt), Open Chart XML y formato propio .bzchart.',
        en: 'Native parsers for industry music formats: Guitar Pro (.gp3/.gp4/.gp5/.gpx/.gp), MIDI (.mid), ASCII Tabs (.txt), Open Chart XML, and custom .bzchart.',
      },
      {
        es: 'Sincronización multi-fuente con Latency Wizard (15 s): audio local sample-locked, YouTube embebido vía WebView2 + PLL y Spotify Companion Sync vía OAuth PKCE.',
        en: 'Multi-source sync with 15 s Latency Wizard: sample-locked local audio, embedded YouTube via WebView2 + PLL, and Spotify Companion Sync over OAuth PKCE.',
      },
    ],
    impact: {
      es: 'Plataforma de práctica completa con Autopista 3D + Tablatura dual (6/7 cuerdas y bajo 4/5), Riff Repeater Pro (25%–125%, Wait Mode, aceleración progresiva) y modo daltonismo.',
      en: 'Complete practice platform delivering 3D Highway + Tab dual view (6/7-string guitar & 4/5-string bass), Riff Repeater Pro (25%–125%, Wait Mode, progressive speed-up), and colorblind accessibility.',
    },
    metrics: [
      { value: '< 1 ms', label: { es: 'IPC lock-free (Zero ASIO)', en: 'Lock-free IPC latency' } },
      { value: '144 FPS', label: { es: 'Autopista 3D Direct3D 11', en: 'Direct3D 11 3D highway' } },
      { value: '5 fmt', label: { es: 'GP3–GP, MIDI, XML, Tab', en: 'GP3–GP, MIDI, XML, Tab' } },
    ],
    stack: ['C++17', 'Direct3D 11', 'Direct2D', 'Lock-Free IPC', 'WebView2 + PLL', 'Spotify OAuth PKCE', 'Guitar Pro Parser', 'CMake'],
    accentColor: 'sky',
    diagramType: 'bendzone',
    links: {
      live: 'https://www.hinoverastudio.com',
      liveLabel: { es: 'Ver en Hinovera Studio', en: 'View on Hinovera Studio' },
    },
  },
  {
    id: 'atompay',
    number: '05',
    name: 'AtomPay',
    category: 'fullstack',
    featured: true,
    year: '2026',
    status: {
      es: 'Producto Full-Stack · Fintech & IA',
      en: 'Full-Stack Product · Fintech & AI',
    },
    tagline: {
      es: 'Detección automática de facturas y suscripciones desde Gmail con AtomScore, simulador e IA.',
      en: 'Automatic bill & subscription tracking from Gmail with AtomScore, scenario simulation, and AI chat.',
    },
    summary: {
      es: 'Plataforma web full-stack (React 19 + Express 5 + Prisma + PostgreSQL en Neon) que conecta con Gmail vía OAuth 2.0 de mínimo privilegio, extrae facturas de PDFs, fotos y correos, calcula salud financiera (AtomScore) y proyecta escenarios de ahorro.',
      en: 'Full-stack web platform (React 19 + Express 5 + Prisma + Neon PostgreSQL) connecting to Gmail via least-privilege OAuth 2.0 to extract bills from PDFs, images, and emails, compute financial health (AtomScore), and simulate savings scenarios.',
    },
    problem: {
      es: 'Cargar gastos fijos y suscripciones manualmente falla por fricción: las facturas llegan dispersas por email en PDFs, imágenes o texto HTML con formatos inconsistentes, ocultando aumentos silenciosos.',
      en: 'Manual expense tracking breaks down from friction: recurring bills arrive scattered across Gmail as PDFs, images, and inconsistent HTML emails, hiding silent price hikes.',
    },
    role: {
      es: 'Desarrollo full-stack end-to-end: frontend React/TypeScript, API REST Express, pipeline de extracción OCR/LLM, modelado PostgreSQL y automatización n8n.',
      en: 'End-to-end full-stack engineering: React/TypeScript SPA, Express REST API, OCR/LLM extraction pipeline, PostgreSQL modeling, and n8n automation.',
    },
    technicalChallenge: {
      es: 'Diseñar un pipeline de extracción fiable y económico que normalice montos, monedas, vencimientos y períodos desde correos heterogéneos sin depender de llamadas costosas a LLMs en cada email.',
      en: 'Designing a reliable, cost-efficient ingestion pipeline that normalizes amounts, currencies, due dates, and billing periods from heterogeneous emails without paying LLM costs on every message.',
    },
    architectureDecisions: [
      {
        es: 'Cascada determinista priorizada: PDF adjunto (unpdf) → imagen adjunta (Tesseract OCR local spa+eng) → imágenes HTML → cuerpo del mail; y clasificación por registro de proveedores + reglas antes de usar Ollama solo como fallback.',
        en: 'Prioritized deterministic cascade: attached PDF (unpdf) → attached image (local Tesseract spa+eng OCR) → inline HTML images → email body; provider registry & rules run first, invoking Ollama only as fallback.',
      },
      {
        es: 'Privacidad estricta: OAuth 2.0 read-only, cifrado simétrico de tokens en PostgreSQL (Neon), exportación/borrado completo de datos y sin acceso a contraseñas.',
        en: 'Privacy-first design: read-only OAuth 2.0, encrypted token storage in Neon PostgreSQL, full user data export/deletion, and zero password handling.',
      },
      {
        es: 'Ecosistema analítico completo: AtomScore, detección proactiva de anomalías, simulador de escenarios de ahorro, reportes PDF (PDFKit) y asistente conversacional "Atomcito" orquestado con n8n.',
        en: 'Complete analytics suite: AtomScore health index, proactive anomaly alerts, budget scenario simulator, PDF reports (PDFKit), and "Atomcito" AI assistant powered by n8n.',
      },
    ],
    impact: {
      es: 'Arquitectura containerizada con Docker (Nginx + Node 22) y 20+ modelos Prisma cubriendo ingesta, facturación, analítica, simulaciones y chat bilingüe ES/EN.',
      en: 'Dockerized multi-stage deployment (Nginx + Node 22) with 20+ Prisma models spanning email ingestion, billing, analytics, scenario simulation, and bilingual ES/EN UI.',
    },
    metrics: [
      { value: '4 etapas', label: { es: 'Cascada PDF/OCR/Ollama', en: 'PDF/OCR/Ollama cascade' } },
      { value: '20+', label: { es: 'Entidades Prisma + Neon', en: 'Prisma models on Neon' } },
      { value: 'OAuth 2.0', label: { es: 'Gmail read-only cifrado', en: 'Encrypted read-only Gmail' } },
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Express 5', 'Prisma', 'PostgreSQL (Neon)', 'Gmail API', 'Tesseract OCR', 'Ollama', 'n8n', 'Docker'],
    accentColor: 'sky',
    diagramType: 'atompay',
    links: {
      repo: 'https://github.com/AlejandroClaure/',
    },
  },
  {
    id: 'hinovera-studio',
    number: '06',
    name: 'Hinovera Studio Platform',
    category: 'fullstack',
    year: '2026',
    status: {
      es: 'En producción · hinoverastudio.com',
      en: 'Live in Production · hinoverastudio.com',
    },
    tagline: {
      es: 'Plataforma web full-stack, tienda digital y backend de licencias para mis productos nativos.',
      en: 'Full-stack digital storefront and licensing backend distributing my native desktop software.',
    },
    summary: {
      es: 'Aplicación Next.js 15 + React 19 + Prisma + MySQL en producción que gestiona el catálogo comercial, checkout con Mercado Pago y Webhooks, biblioteca del cliente con descargas protegidas en streaming y API de activación/updates para las apps C++.',
      en: 'Production Next.js 15 + React 19 + Prisma + MySQL platform powering product storefront, Mercado Pago Checkout Pro & webhooks, customer download library with protected streaming, and licensing/update APIs for the C++ desktop apps.',
    },
    problem: {
      es: 'Distribuir software nativo propio requiere cobrar localmente e internacionalmente, verificar compras por webhook, proteger binarios grandes fuera de carpetas públicas y servir actualizaciones seguras verificables desde C++.',
      en: 'Distributing self-published native software requires reliable payment webhooks, protecting large installers outside public directories, and serving verifiable updates directly to C++ clients.',
    },
    role: {
      es: 'Diseño visual, arquitectura full-stack Next.js, modelado MySQL, integración de pagos, seguridad de descargas y despliegue productivo en Hostinger.',
      en: 'Visual design, Next.js full-stack architecture, MySQL schema design, payment integration, secure download streaming, and Hostinger production deployment.',
    },
    technicalChallenge: {
      es: 'Servir instaladores privados de cientos de megabytes mediante streaming autenticado con verificación SHA-256, conciliación idempotente de webhooks de Mercado Pago y dualidad DB_MODE (MySQL productivo + modo local instantáneo para desarrollo).',
      en: 'Serving large private installers via authenticated streaming with SHA-256 integrity verification, idempotent Mercado Pago webhook reconciliation, and a dual DB_MODE architecture (production MySQL + zero-setup local mode).',
    },
    architectureDecisions: [
      {
        es: 'Autenticación stateless con JWT (jose) en cookies HttpOnly + bcryptjs + RBAC (USER/ADMIN) protegido desde middleware de Next.js.',
        en: 'Stateless JWT (jose) authentication in HttpOnly cookies + bcryptjs + RBAC (USER/ADMIN) enforced at Next.js middleware level.',
      },
      {
        es: 'Validación estricta con Zod y sanitización anti-XSS/links en foro de reseñas verificadas solo para compradores reales.',
        en: 'Strict Zod validation and anti-XSS/link sanitization across a verified-buyer review system.',
      },
      {
        es: 'Scripts automatizados de empaquetado productivo (generación SQL directa para phpMyAdmin, healthchecks /api/health y almacenamiento persistente desacoplado del deploy).',
        en: 'Automated production packaging scripts (SQL generation for phpMyAdmin, /api/health diagnostics, and deploy-safe persistent upload storage).',
      },
    ],
    impact: {
      es: 'Plataforma viva en hinoverastudio.com que cierra el círculo comercial y técnico de GuitarGods, BlackScalp, RotoBlade y BendZone.',
      en: 'Live production hub at hinoverastudio.com closing the commercial and technical loop for GuitarGods, BlackScalp, RotoBlade, and BendZone.',
    },
    metrics: [
      { value: 'Next 15', label: { es: 'App Router + React 19', en: 'App Router + React 19' } },
      { value: 'SHA-256', label: { es: 'Streaming de instaladores', en: 'Verified binary streaming' } },
      { value: 'MP Pro', label: { es: 'Webhooks + Licencias API', en: 'Webhooks + Licensing API' } },
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Radix UI', 'Prisma', 'MySQL', 'Mercado Pago', 'JWT / RBAC', 'Zod'],
    accentColor: 'amber',
    diagramType: 'hinovera',
    coverImage: './projects/hinovera-og.webp',
    screenshots: [
      {
        src: './projects/hinovera-og.webp',
        alt: {
          es: 'Portada oficial de la plataforma Hinovera Studio',
          en: 'Official storefront cover of Hinovera Studio platform',
        },
        caption: {
          es: 'Identidad y storefront oficial de Hinovera Studio en producción (hinoverastudio.com).',
          en: 'Official Hinovera Studio identity and production storefront (hinoverastudio.com).',
        },
      },
    ],
    links: {
      live: 'https://www.hinoverastudio.com',
      liveLabel: { es: 'Visitar hinoverastudio.com', en: 'Visit hinoverastudio.com' },
    },
  },
  {
    id: 'iandental',
    number: '07',
    name: 'IANDENTAL',
    category: 'fullstack',
    year: '2026',
    status: {
      es: 'Última experiencia comercial · iandental.com',
      en: 'Latest Client Delivery · iandental.com',
    },
    tagline: {
      es: 'Portal B2B/B2C de insumos odontológicos con importador inteligente de catálogos PDF y OCR.',
      en: 'B2B/B2C dental supplies platform featuring an intelligent PDF catalog importer and OCR pipeline.',
    },
    summary: {
      es: 'Plataforma web comercial y panel administrativo para distribuidora odontológica: catálogo buscable con carrito de cotización persistente, notificaciones SMTP resilientes y un motor híbrido que ingesta catálogos de proveedores en PDF con vista de aprobación.',
      en: 'Commercial web portal and admin panel for a dental supply business: searchable catalog with persistent quote cart, fault-tolerant SMTP workflows, and a hybrid engine ingesting supplier PDF catalogs with an admin diff & approval UI.',
    },
    problem: {
      es: 'Actualizar cientos o miles de productos odontológicos desde catálogos PDF de proveedores (tablas complejas, códigos SKU e imágenes embebidas) implicaba carga manual lenta y propensa a errores.',
      en: 'Updating hundreds to thousands of dental SKUs from supplier PDF catalogs (complex tables, part codes, embedded product images) required slow, error-prone manual entry.',
    },
    role: {
      es: 'Desarrollo full-stack integral del monorepo (React + Express + Prisma/MySQL), arquitectura del importador PDF/OCR, seguridad productiva y suite de tests automatizados.',
      en: 'Full-stack ownership of the monorepo (React + Express + Prisma/MySQL), PDF/OCR importer architecture, production hardening, and automated test suite.',
    },
    technicalChallenge: {
      es: 'Reconstruir tablas de precios y fichas técnicas desde PDFs heterogéneos sin inventar datos, extrayendo imágenes embebidas sin dependencias nativas pesadas y procesando lotes de forma compatible con Hosting Node.js + Cron sin Redis ni workers permanentes.',
      en: 'Reconstructing structured product tables from heterogeneous PDFs without hallucinating data, extracting embedded images without heavy native binaries, and running batch jobs cleanly on Node.js shared hosting + Cron without Redis.',
    },
    architectureDecisions: [
      {
        es: 'Importador híbrido PDF.js por coordenadas + extractor de imágenes embebidas + OCR configurable (Tesseract / OCR.space / HTTP) con scoring de confianza y detección de duplicados, ambigüedades y productos ausentes.',
        en: 'Hybrid coordinate-based PDF.js table reconstructor + embedded image extractor + pluggable OCR (Tesseract / OCR.space / custom HTTP) with confidence scoring and duplicate/missing item detection.',
      },
      {
        es: 'Carrito de cotización sincronizable (visitante → usuario autenticado) con snapshots históricos en MySQL y reintento idempotente de correos comerciales.',
        en: 'Guest-to-authenticated quote cart syncing with historical MySQL product snapshots and idempotent SMTP retry handling.',
      },
      {
        es: 'Seguridad de producción completa: cookies HttpOnly + SameSite=Lax + Secure, CSRF double-submit, bcrypt cost 12, Helmet CSP, validación de magic-bytes en uploads y tests Vitest + Supertest.',
        en: 'Production-grade security: HttpOnly/SameSite/Secure cookies, double-submit CSRF, bcrypt cost 12, Helmet CSP, upload magic-byte verification, and Vitest + Supertest coverage.',
      },
    ],
    impact: {
      es: 'Redujo drásticamente el tiempo de alta y actualización masiva de catálogos odontológicos manteniendo control humano total mediante revisión visual antes de publicar.',
      en: 'Dramatically cut bulk catalog onboarding and update time while preserving full human-in-the-loop oversight through visual diff approval before publishing.',
    },
    metrics: [
      { value: 'PDF + OCR', label: { es: 'Reconstrucción por coords', en: 'Coordinate table parser' } },
      { value: 'B2B / B2C', label: { es: 'Carrito de cotización SQL', en: 'MySQL quote cart flow' } },
      { value: 'Vitest', label: { es: 'Tests API + Seguridad', en: 'API & security test suite' } },
    ],
    stack: ['React 18', 'Vite', 'TypeScript', 'Tailwind CSS', 'Express', 'Prisma', 'MySQL', 'PDF.js', 'Tesseract OCR', 'Vitest / Supertest'],
    accentColor: 'emerald',
    diagramType: 'iandental',
    links: {
      live: 'https://iandental.com',
      liveLabel: { es: 'Visitar iandental.com', en: 'Visit iandental.com' },
    },
  },
];
