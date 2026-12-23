import type { ArchitectureDiagramType } from '../../types/portfolio';

interface ProjectBlueprintProps {
  type: ArchitectureDiagramType;
  className?: string;
}

export function ProjectBlueprint({ type, className = '' }: ProjectBlueprintProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0B0C10] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle schematic grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {type === 'guitargods' && <GuitarGodsBlueprint />}
      {type === 'bendzone' && <BendZoneBlueprint />}
      {type === 'atompay' && <AtomPayBlueprint />}
      {type === 'iandental' && <IanDentalBlueprint />}
      {type === 'blackscalp' && <BlackScalpBlueprint />}
      {type === 'rotoblade' && <RotoBladeBlueprint />}
      {type === 'hinovera' && <HinoveraBlueprint />}
    </div>
  );
}

function GuitarGodsBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <defs>
        <radialGradient id="ggGlow" cx="50%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="380" fill="url(#ggGlow)" />

      {/* Top status bar — offset cleanly below card overlay badges */}
      <rect x="24" y="48" width="592" height="30" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="40" cy="63" r="3.5" fill="#10B981" />
      <text x="52" y="67" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        GUITARGODS // ASIO 48 kHz · 64 SAMPLES · 4x OVERSAMPLING
      </text>
      <text x="536" y="67" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono, monospace">
        C++17 /MT
      </text>

      {/* Signal chain nodes */}
      {[
        { x: 28, label: 'HI-Z IN', sub: 'DI Clean', accent: '#38BDF8' },
        { x: 146, label: 'GATE+COMP', sub: 'Dynamics', accent: '#A1A1AA' },
        { x: 264, label: 'AMP HEAD', sub: '4ch · 4x OS', accent: '#F59E0B' },
        { x: 382, label: 'CAB IR', sub: '.WAV Conv', accent: '#F59E0B' },
        { x: 500, label: 'FX+LOOPER', sub: '4-Track WAV', accent: '#10B981' },
      ].map((node, idx) => (
        <g key={node.label}>
          {idx > 0 && (
            <line
              x1={node.x - 16}
              y1="130"
              x2={node.x}
              y2="130"
              stroke="#52525B"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
          )}
          <rect
            x={node.x}
            y="96"
            width="102"
            height="68"
            rx="8"
            fill="#111216"
            stroke={node.accent}
            strokeOpacity="0.45"
          />
          <circle cx={node.x + 12} cy="112" r="3" fill={node.accent} />
          <text
            x={node.x + 21}
            y="116"
            fill="#F4F4F5"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
          <text
            x={node.x + 12}
            y="148"
            fill="#A1A1AA"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.sub}
          </text>
        </g>
      ))}

      {/* Live Oscilloscope panel */}
      <rect x="28" y="182" width="368" height="96" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="44" y="200" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LIVE OSCILLOSCOPE · DIRECT2D ENGINE
      </text>
      <line x1="44" y1="234" x2="380" y2="234" stroke="#27272A" strokeWidth="1" />
      <path
        d="M44 234 Q 64 200, 84 234 T 124 234 T 164 234 Q 178 192, 192 234 T 224 234 Q 240 272, 256 234 T 296 234 Q 312 204, 328 234 T 380 234"
        stroke="#F59E0B"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M44 234 Q 64 214, 84 234 T 124 234 T 164 234 Q 178 212, 192 234 T 224 234 Q 240 254, 256 234 T 296 234 Q 312 216, 328 234 T 380 234"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Offline AI Tone Generator box */}
      <rect x="412" y="182" width="200" height="96" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="426" y="200" fill="#F59E0B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        IA BANDA (OFFLINE + BYOK)
      </text>
      <text x="426" y="222" fill="#F4F4F5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        1,100+ Artists · 425 Albums
      </text>
      <text x="426" y="240" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        0 tokens local fuzzy index
      </text>
      <rect x="426" y="250" width="172" height="18" rx="4" fill="#18181B" stroke="#3F3F46" />
      <text x="434" y="262" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Gemini / OpenAI / Claude BYOK
      </text>

      {/* Bottom Bridge SDK bar */}
      <rect x="28" y="294" width="584" height="44" rx="8" fill="#111216" stroke="#38BDF8" strokeOpacity="0.35" />
      <text x="44" y="313" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        BRIDGE SDK · LOCK-FREE IPC → Local\GuitarGods_Bridge_v1
      </text>
      <text x="44" y="328" fill="#A1A1AA" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
        112 Presets · USB MIDI Learn · 15 Chainable DSP Modules · 0 Dependencies
      </text>
    </svg>
  );
}

function BendZoneBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <defs>
        <radialGradient id="bzGlow" cx="50%" cy="15%" r="70%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="380" fill="url(#bzGlow)" />

      {/* Header — safely below card overlay badges */}
      <rect x="24" y="48" width="592" height="30" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="40" cy="63" r="3.5" fill="#38BDF8" />
      <text x="52" y="67" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        BENDZONE // ZERO ASIO CONTENTION · IPC &lt; 1 MS · D3D11 144 FPS
      </text>

      {/* Left Process: GuitarGods */}
      <rect x="28" y="92" width="184" height="154" rx="10" fill="#111216" stroke="#F59E0B" strokeOpacity="0.45" />
      <text x="42" y="112" fill="#F59E0B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PROCESS A · AUDIO HOST
      </text>
      <text x="42" y="132" fill="#F4F4F5" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        GuitarGods.exe
      </text>
      <text x="42" y="154" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • ASIO Exclusive Driver
      </text>
      <text x="42" y="170" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • hostSampleClock + QPC
      </text>
      <text x="42" y="186" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • 48-Note Poly Spectrum
      </text>
      <text x="42" y="202" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Onset + Pitch (cents)
      </text>
      <text x="42" y="218" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Stereo Mix Return
      </text>

      {/* Center Lock-Free Bridge */}
      <rect x="234" y="112" width="172" height="114" rx="10" fill="#0C1722" stroke="#38BDF8" strokeOpacity="0.7" />
      <text x="248" y="133" fill="#38BDF8" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        SHARED MEMORY IPC
      </text>
      <text x="248" y="152" fill="#F4F4F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
        GuitarGods_Bridge_v1
      </text>
      <rect x="248" y="163" width="144" height="22" rx="4" fill="#09090B" stroke="#38BDF8" strokeOpacity="0.4" />
      <text x="275" y="178" fill="#38BDF8" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        LATENCY &lt; 1 ms
      </text>
      <text x="248" y="206" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Lock-free · Preset sync
      </text>

      {/* Arrows */}
      <line x1="212" y1="160" x2="234" y2="160" stroke="#38BDF8" strokeWidth="2" />
      <line x1="212" y1="178" x2="234" y2="178" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="406" y1="160" x2="428" y2="160" stroke="#38BDF8" strokeWidth="2" />
      <line x1="406" y1="178" x2="428" y2="178" stroke="#10B981" strokeWidth="2" strokeDasharray="3 2" />

      {/* Right Process: BendZone */}
      <rect x="428" y="92" width="184" height="154" rx="10" fill="#111216" stroke="#38BDF8" strokeOpacity="0.45" />
      <text x="442" y="112" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PROCESS B · 3D CLIENT
      </text>
      <text x="442" y="132" fill="#F4F4F5" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        BendZone.exe
      </text>
      <text x="442" y="154" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • D3D11 3D Highway
      </text>
      <text x="442" y="170" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Dual Tab + Neck Cam
      </text>
      <text x="442" y="186" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Live Bend/Vibrato Meter
      </text>
      <text x="442" y="202" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Riff Repeater 25-125%
      </text>
      <text x="442" y="218" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Drop Tune 1-Click
      </text>

      {/* Bottom Parsers & Sync strip — clear of bottom-right pill */}
      <rect x="28" y="262" width="284" height="74" rx="8" fill="#111216" stroke="#27272A" />
      <text x="42" y="283" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        NATIVE FORMAT PARSERS
      </text>
      <text x="42" y="303" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        .gp3 / .gp4 / .gp5 / .gpx / .gp
      </text>
      <text x="42" y="321" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
        MIDI · Open Chart XML · ASCII · .bzchart
      </text>

      <rect x="328" y="262" width="284" height="74" rx="8" fill="#111216" stroke="#27272A" />
      <text x="342" y="283" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        MULTI-SOURCE SYNC + PLL
      </text>
      <text x="342" y="303" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        WebView2 YouTube PLL · Spotify PKCE
      </text>
      <text x="342" y="321" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Sample-Locked Audio · 15s Wizard
      </text>
    </svg>
  );
}

function AtomPayBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <defs>
        <radialGradient id="apGlow" cx="50%" cy="15%" r="70%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="380" fill="url(#apGlow)" />

      {/* Header */}
      <rect x="24" y="48" width="592" height="30" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="40" cy="63" r="3.5" fill="#10B981" />
      <text x="52" y="67" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        ATOMPAY // INBOX-TO-INTELLIGENCE EXTRACTION PIPELINE
      </text>

      {/* 4 Pipeline stages */}
      {[
        {
          x: 24,
          step: '01 INGEST',
          title: 'Gmail OAuth 2.0',
          lines: ['Read-only scopes', 'Incremental sync', 'n8n daily cron'],
          accent: '#38BDF8',
        },
        {
          x: 176,
          step: '02 EXTRACT',
          title: 'Multi-Source',
          lines: ['1. PDF (unpdf)', '2. Tesseract OCR', '3. HTML + Body'],
          accent: '#A78BFA',
        },
        {
          x: 328,
          step: '03 CLASSIFY',
          title: 'Hybrid Engine',
          lines: ['Provider registry', 'Intent rules first', 'Ollama fallback'],
          accent: '#F59E0B',
        },
        {
          x: 480,
          step: '04 PERSIST',
          title: 'Neon Postgres',
          lines: ['20+ Prisma models', 'AES token crypto', 'REST /api v1'],
          accent: '#10B981',
        },
      ].map((stage, i) => (
        <g key={stage.step}>
          {i > 0 && (
            <line
              x1={stage.x - 16}
              y1="154"
              x2={stage.x}
              y2="154"
              stroke="#52525B"
              strokeWidth="1.5"
            />
          )}
          <rect
            x={stage.x}
            y="92"
            width="136"
            height="126"
            rx="9"
            fill="#111216"
            stroke={stage.accent}
            strokeOpacity="0.45"
          />
          <text x={stage.x + 12} y="112" fill={stage.accent} fontSize="9.2" fontFamily="JetBrains Mono, monospace">
            {stage.step}
          </text>
          <text x={stage.x + 12} y="133" fill="#F4F4F5" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {stage.title}
          </text>
          {stage.lines.map((line, li) => (
            <text
              key={line}
              x={stage.x + 12}
              y={156 + li * 17}
              fill="#A1A1AA"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {line}
            </text>
          ))}
        </g>
      ))}

      {/* Bottom Product Intelligence Cards */}
      <rect x="24" y="234" width="188" height="102" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="38" y="255" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        ATOMSCORE ENGINE
      </text>
      <text x="38" y="286" fill="#F4F4F5" fontSize="26" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        88<tspan fontSize="12" fill="#71717A">/100</tspan>
      </text>
      <text x="38" y="308" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Anomalies · Concentration
      </text>
      <text x="38" y="324" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Proactive price-hike alerts
      </text>

      <rect x="226" y="234" width="188" height="102" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="240" y="255" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        SCENARIO SIMULATOR
      </text>
      <rect x="240" y="270" width="160" height="8" rx="4" fill="#18181B" />
      <rect x="240" y="270" width="112" height="8" rx="4" fill="#10B981" />
      <rect x="240" y="287" width="160" height="8" rx="4" fill="#18181B" />
      <rect x="240" y="287" width="76" height="8" rx="4" fill="#38BDF8" />
      <text x="240" y="312" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Cancel / modify projections
      </text>
      <text x="240" y="326" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PDFKit monthly reports
      </text>

      <rect x="428" y="234" width="188" height="102" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="442" y="255" fill="#F59E0B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        ATOMCITO AI CHAT
      </text>
      <text x="442" y="278" fill="#F4F4F5" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Natural-Language QA
      </text>
      <text x="442" y="298" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        n8n workflow orchestration
      </text>
      <text x="442" y="316" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        React 19 + Recharts + Docker
      </text>
    </svg>
  );
}

function IanDentalBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <defs>
        <radialGradient id="ianGlow" cx="50%" cy="15%" r="70%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="380" fill="url(#ianGlow)" />

      {/* Header */}
      <rect x="24" y="48" width="592" height="30" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="40" cy="63" r="3.5" fill="#10B981" />
      <text x="52" y="67" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        IANDENTAL // HYBRID PDF CATALOG IMPORTER &amp; B2B QUOTE ENGINE
      </text>

      {/* Main flow */}
      <rect x="24" y="92" width="174" height="148" rx="10" fill="#111216" stroke="#27272A" />
      <text x="38" y="112" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        SUPPLIER CATALOG
      </text>
      <text x="38" y="132" fill="#F4F4F5" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Raw PDF Ingestion
      </text>
      <text x="38" y="156" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • PDF.js coord parser
      </text>
      <text x="38" y="174" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Table reconstruction
      </text>
      <text x="38" y="192" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Embedded image rip
      </text>
      <text x="38" y="210" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Pluggable OCR layer
      </text>

      <line x1="198" y1="166" x2="230" y2="166" stroke="#10B981" strokeWidth="2" />

      <rect x="230" y="92" width="180" height="148" rx="10" fill="#0D1714" stroke="#10B981" strokeOpacity="0.6" />
      <text x="244" y="112" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        HUMAN-IN-THE-LOOP
      </text>
      <text x="244" y="132" fill="#F4F4F5" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Diff &amp; Confidence UI
      </text>
      <text x="244" y="156" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Zero-hallucination norm
      </text>
      <text x="244" y="174" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Confidence score 0-100
      </text>
      <text x="244" y="192" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Duplicate / SKU diffs
      </text>
      <text x="244" y="210" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Batch Cron (no Redis)
      </text>

      <line x1="410" y1="166" x2="442" y2="166" stroke="#10B981" strokeWidth="2" />

      <rect x="442" y="92" width="174" height="148" rx="10" fill="#111216" stroke="#27272A" />
      <text x="456" y="112" fill="#F59E0B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        B2B / B2C PORTAL
      </text>
      <text x="456" y="132" fill="#F4F4F5" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Quote Cart + MySQL
      </text>
      <text x="456" y="156" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Guest → Auth cart sync
      </text>
      <text x="456" y="174" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Historical SKU snapshot
      </text>
      <text x="456" y="192" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Idempotent SMTP retry
      </text>
      <text x="456" y="210" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        • Prisma ORM + MySQL
      </text>

      {/* Security & Quality Footer */}
      <rect x="24" y="256" width="592" height="80" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="40" y="278" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        PRODUCTION SECURITY &amp; VERIFICATION
      </text>
      <text x="40" y="300" fill="#10B981" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
        HttpOnly JWT · Double-Submit CSRF · bcrypt(12) · Helmet CSP · Magic-Bytes
      </text>
      <text x="40" y="320" fill="#A1A1AA" fontSize="9.2" fontFamily="JetBrains Mono, monospace">
        React 18 + Vite + Express + Prisma · Vitest + Supertest · Node 22 LTS
      </text>
    </svg>
  );
}

function BlackScalpBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <rect x="24" y="20" width="592" height="32" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="42" cy="36" r="4" fill="#10B981" />
      <text x="54" y="40" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
        BLACKSCALP // REAL-TIME MARKET DATA → RISK GUARD → EXCHANGE EXECUTION
      </text>
      <rect x="24" y="76" width="180" height="148" rx="8" fill="#111216" stroke="#38BDF8" strokeOpacity="0.4" />
      <text x="38" y="98" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">LIVE FEEDS (WSS/HTTPS)</text>
      <text x="38" y="126" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• Binance depth20@100ms</text>
      <text x="38" y="148" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Yahoo Equities / FX</text>
      <text x="38" y="170" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Dólar ARS Monitor</text>
      <text x="38" y="192" fill="#10B981" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Stale Guard (&gt;4.5s)</text>

      <rect x="230" y="76" width="180" height="148" rx="8" fill="#111216" stroke="#10B981" strokeOpacity="0.5" />
      <text x="244" y="98" fill="#10B981" fontSize="10" fontFamily="JetBrains Mono, monospace">C++20 CORE &amp; AI QUANT</text>
      <text x="244" y="126" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• Direct2D 60-120 FPS</text>
      <text x="244" y="148" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Layer 1 Quant (0 ms)</text>
      <text x="244" y="170" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Layer 2 BYOK Explainer</text>
      <text x="244" y="192" fill="#F59E0B" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Daily Loss Guard</text>

      <rect x="436" y="76" width="180" height="148" rx="8" fill="#111216" stroke="#F59E0B" strokeOpacity="0.4" />
      <text x="450" y="98" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono, monospace">DPAPI VAULT &amp; BROKERS</text>
      <text x="450" y="126" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• Binance Spot/Futures</text>
      <text x="450" y="148" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Bybit V5 &amp; Alpaca</text>
      <text x="450" y="170" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Native OCO / Bracket</text>
      <text x="450" y="192" fill="#38BDF8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• FLATTEN ALL Panic</text>

      <rect x="24" y="248" width="592" height="104" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="40" y="274" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">LOCAL PERSISTENCE · ZERO TELEMETRY</text>
      <text x="40" y="302" fill="#10B981" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        SQLite WAL Trading Journal · Direct2D Equity Curve · Bar Replay 1x–20x · Private PNG Capture
      </text>
      <text x="40" y="328" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Static CRT (/MT) · No Electron · No Chromium · No External Redistributables
      </text>
    </svg>
  );
}

function RotoBladeBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <rect x="24" y="20" width="592" height="32" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="42" cy="36" r="4" fill="#A78BFA" />
      <text x="54" y="40" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
        ROTOBLADE // 5-LAYER GPU COMPOSITOR &amp; DUAL SEGMENTATION
      </text>
      {[
        { y: 72, tag: 'L5', title: 'Foreground Subtitles & 2D Tracked Callouts', meta: '.SRT / .ASS · DirectWrite', color: '#38BDF8' },
        { y: 126, tag: 'L4', title: 'Rotoscoped Subject Matte (Feather / Choke / Torn Paper)', meta: 'GrabCut + Chroma + ONNX', color: '#A78BFA' },
        { y: 180, tag: 'L3', title: 'Occluded Kinetic Typography BEHIND Subject', meta: 'Auto mask occlusion · 2.5D', color: '#F59E0B' },
        { y: 234, tag: 'L2', title: 'Independent Background FX (.cube LUTs 1D/3D, Bokeh, Ken Burns)', meta: 'Direct3D 11 Shaders', color: '#10B981' },
        { y: 288, tag: 'L1', title: 'Source Video / Photo / Alpha Checkerboard + Export Pipeline', meta: 'MP4 GPU · RGBA 32-bit · ProRes', color: '#A1A1AA' },
      ].map((layer) => (
        <g key={layer.tag}>
          <rect x="24" y={layer.y} width="592" height="44" rx="7" fill="#111216" stroke={layer.color} strokeOpacity="0.4" />
          <rect x="34" y={layer.y + 10} width="34" height="24" rx="4" fill="#18181B" />
          <text x="43" y={layer.y + 26} fill={layer.color} fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {layer.tag}
          </text>
          <text x="82" y={layer.y + 26} fill="#F4F4F5" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            {layer.title}
          </text>
          <text x="430" y={layer.y + 26} fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {layer.meta}
          </text>
        </g>
      ))}
    </svg>
  );
}

function HinoveraBlueprint() {
  return (
    <svg viewBox="0 0 640 380" className="relative h-full w-full" fill="none">
      <rect x="24" y="20" width="592" height="32" rx="6" fill="#121318" stroke="#27272A" />
      <circle cx="42" cy="36" r="4" fill="#F59E0B" />
      <text x="54" y="40" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
        HINOVERA STUDIO // STOREFRONT + PAYMENTS + NATIVE C++ LICENSING
      </text>
      <rect x="24" y="76" width="180" height="152" rx="8" fill="#111216" stroke="#F59E0B" strokeOpacity="0.45" />
      <text x="38" y="98" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono, monospace">NEXT.JS 15 STORE</text>
      <text x="38" y="124" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• React 19 + Radix UI</text>
      <text x="38" y="146" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Verified Reviews</text>
      <text x="38" y="168" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Customer Library</text>
      <text x="38" y="190" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• RBAC Admin Panel</text>

      <rect x="230" y="76" width="180" height="152" rx="8" fill="#111216" stroke="#38BDF8" strokeOpacity="0.5" />
      <text x="244" y="98" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace">COMMERCE &amp; AUTH</text>
      <text x="244" y="124" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• Mercado Pago Pro</text>
      <text x="244" y="146" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Signed Webhooks</text>
      <text x="244" y="168" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• JWT (jose) HttpOnly</text>
      <text x="244" y="190" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• Prisma + MySQL</text>

      <rect x="436" y="76" width="180" height="152" rx="8" fill="#111216" stroke="#10B981" strokeOpacity="0.5" />
      <text x="450" y="98" fill="#10B981" fontSize="10" fontFamily="JetBrains Mono, monospace">PRIVATE DELIVERY</text>
      <text x="450" y="124" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">• /api/downloads stream</text>
      <text x="450" y="146" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• SHA-256 checksums</text>
      <text x="450" y="168" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• C++ Auto-Updater API</text>
      <text x="450" y="190" fill="#A1A1AA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">• 7-Day Offline Window</text>

      <rect x="24" y="252" width="592" height="100" rx="8" fill="#0E1015" stroke="#27272A" />
      <text x="40" y="278" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace">
        PRODUCTION INFRASTRUCTURE · hinoverastudio.com
      </text>
      <text x="40" y="306" fill="#F59E0B" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Serves GuitarGods · BlackScalp · RotoBlade · BendZone · /api/health Diagnostics
      </text>
      <text x="40" y="330" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Dual DB_MODE (Local Dev / MySQL Prod) · Persistent Upload Storage · Automated Packaging Scripts
      </text>
    </svg>
  );
}
