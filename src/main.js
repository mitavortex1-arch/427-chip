
/* ============================================================
   427 CHIP — COMPLETE SILICON EXPERIENCE
   MASTER APPLICATION JS
   VENOM SILICON FOUNDRY
   THE COBRA WAY | 427 PROTOCOL

   SIX IMMERSIVE CHAPTERS
   01. THE REVEAL
   02. THE SILICON
   03. THE INTELLIGENCE
   04. THE MEMORY
   05. THE MACHINE
   06. THE MISSION

   ENGINEERING SIZING STUDY — GEN 1

   IMPORTANT:
   This is a conceptual processor architecture and sizing study.
   It is not a validated manufactured chip or final specification.
============================================================ */

import './style.css';

const app = document.querySelector('#app');

if (!app) {
  throw new Error('427 CHIP: Missing #app in index.html');
}

/* ============================================================
   01 — PRODUCT IDENTITY AND ENGINEERING DATA
============================================================ */

const DATA = {
  product: '427 CHIP',
  processor: '427 CORE',
  generation: 'GENERATION 01',
  manufacturer: 'VENOM SILICON FOUNDRY',
  protocol: 'THE 427 PROTOCOL',
  slogan: 'ENGINEERED FOR THE INTELLIGENCE ERA',

  model: {
    parameters: 70.55,
    layers: 80,
    queryHeads: 64,
    kvHeads: 8,
    headDimension: 128,
    context: 32768,
    contextLabel: '32K',
    precision: 'BF16',
    concurrency: 16,
  },

  memory: {
    weightDecimalGB: 141.1,
    weightGiB: 131.41,
    kvPerTokenKiB: 320,
    kvPerSequenceGiB: 10,
    kvTotalGiB: 160,
    rawTotalGiB: 291.41,
    reserveLowGiB: 364,
    reserveHighGiB: 389,
    fourLowGiB: 91,
    fourHighGiB: 97,
    eightLowGiB: 45.5,
    eightHighGiB: 48.6,
  },

  performance: {
    flopsPerToken: 141.1,
    decodeLowTokens: 320,
    decodeHighTokens: 640,
    bandwidthLow: 5.69,
    bandwidthHigh: 11.38,
    bandwidthTargetLow: 7.4,
    bandwidthTargetHigh: 14.8,
    prefillTokens: 524288,
    prefillPetaflops: 73.98,
  },

  configurations: [
    {
      id: 'four',
      name: 'FOUR ACCELERATORS',
      count: 4,
      capacity: '91–97 GiB',
      low: 91,
      high: 97,
      description: 'Higher memory capacity planning per accelerator.',
    },
    {
      id: 'eight',
      name: 'EIGHT ACCELERATORS',
      count: 8,
      capacity: '45.5–48.6 GiB',
      low: 45.5,
      high: 48.6,
      description: 'More distributed accelerator configuration.',
    },
  ],

  powerScenarios: [
    { watts: 500, label: '500 W' },
    { watts: 700, label: '700 W' },
    { watts: 900, label: '900 W' },
  ],
};

const CHAPTERS = [
  { id: 'reveal', number: '01', name: 'THE REVEAL' },
  { id: 'silicon', number: '02', name: 'THE SILICON' },
  { id: 'intelligence', number: '03', name: 'INTELLIGENCE' },
  { id: 'memory', number: '04', name: 'MEMORY' },
  { id: 'machine', number: '05', name: 'THE MACHINE' },
  { id: 'mission', number: '06', name: 'THE MISSION' },
];

let activeChapter = 'reveal';
let selectedArchitecture = 'compute';
let selectedConfiguration = 'four';
let selectedMemory = 'weights';

let scrollObserver = null;
let progressFrame = null;

/* ============================================================
   02 — ENGINEERING STATUS LABELS
============================================================ */

const STATUS = {
  estimate: 'CALCULATED ESTIMATE',
  target: 'PROPOSED TARGET',
  concept: 'CONCEPTUAL',
  unvalidated: 'NOT VALIDATED',
};

function statusTag(type = 'concept') {
  const labels = {
    estimate: STATUS.estimate,
    target: STATUS.target,
    concept: STATUS.concept,
    unvalidated: STATUS.unvalidated,
  };

  return `
    <span class="engineering-status status-${type}">
      ${labels[type] || STATUS.concept}
    </span>
  `;
}

function statusLegend() {
  return `
    <div class="status-legend">
      <div>${statusTag('estimate')}<span>Derived from stated assumptions</span></div>
      <div>${statusTag('target')}<span>Planning objective, not a measured result</span></div>
      <div>${statusTag('concept')}<span>Proposed architecture or system arrangement</span></div>
      <div>${statusTag('unvalidated')}<span>Requires engineering proof</span></div>
    </div>
  `;
}

/* ============================================================
   03 — FORMATTING AND VISUAL HELPERS
============================================================ */

const icon = {
  arrow: '↗',
  down: '↓',
  close: '×',
  plus: '+',
  chip: '▦',
  core: '◈',
  memory: '▤',
  system: '⌘',
  signal: '⌁',
  bolt: 'ϟ',
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function eyebrow(number, label) {
  return `
    <div class="eyebrow">
      <span>${number}</span>
      <i></i>
      <span>${label}</span>
    </div>
  `;
}

function statBlock(value, label, detail = '') {
  return `
    <div class="stat-block">
      <strong>${value}</strong>
      <span>${label}</span>
      ${detail ? `<small>${detail}</small>` : ''}
    </div>
  `;
}

function actionButton(label, target, type = 'primary') {
  return `
    <button class="action-button ${type}" data-go="${target}" type="button">
      ${label} <span>${icon.arrow}</span>
    </button>
  `;
}

function formatNumber(value, decimals = 2) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function chapterLink(chapter) {
  return `
    <button
      class="chapter-link ${activeChapter === chapter.id ? 'is-active' : ''}"
      data-go="${chapter.id}"
      type="button"
    >
      <span>${chapter.number}</span>
      ${chapter.name}
    </button>
  `;
}

function infoCard(label, value, description, type = 'estimate') {
  return `
    <article class="engineering-card">
      <span class="mini-label">${label}</span>
      <strong>${value}</strong>
      <p>${description}</p>
      ${statusTag(type)}
    </article>
  `;
}

/* ============================================================
   04 — CHIP VISUAL
============================================================ */

function chipSVG() {
  return `
    <svg
      class="chip-svg"
      viewBox="0 0 700 700"
      role="img"
      aria-label="Conceptual 427 processor illustration"
    >
      <defs>
        <linearGradient id="chipMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f0f0f8"/>
          <stop offset="20%" stop-color="#555568"/>
          <stop offset="50%" stop-color="#171722"/>
          <stop offset="80%" stop-color="#73738b"/>
          <stop offset="100%" stop-color="#20202c"/>
        </linearGradient>

        <linearGradient id="chipFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#20202d"/>
          <stop offset="50%" stop-color="#090a12"/>
          <stop offset="100%" stop-color="#282039"/>
        </linearGradient>

        <linearGradient id="chipEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b4a4ff"/>
          <stop offset="50%" stop-color="#5e49d9"/>
          <stop offset="100%" stop-color="#20d9ee"/>
        </linearGradient>

        <filter id="chipGlow">
          <feGaussianBlur stdDeviation="12" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <pattern id="chipGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none"
            stroke="#8d7bff" stroke-opacity=".15" stroke-width="1"/>
        </pattern>
      </defs>

      <circle cx="350" cy="350" r="300" fill="none"
        stroke="#7861ff" stroke-opacity=".16"/>
      <circle cx="350" cy="350" r="260" fill="none"
        stroke="#19d9f0" stroke-opacity=".25" stroke-dasharray="4 12"/>

      <rect x="105" y="115" width="490" height="490" rx="48"
        fill="#080810" stroke="#6956d9" stroke-width="3"
        transform="translate(0 15)"/>

      <rect x="105" y="105" width="490" height="490" rx="42"
        fill="url(#chipMetal)" stroke="#b4a4ff" stroke-width="2"/>

      <rect x="128" y="128" width="444" height="444" rx="28"
        fill="url(#chipFace)" stroke="#6f65ac" stroke-width="2"/>

      <rect x="145" y="145" width="410" height="410" rx="18"
        fill="url(#chipGrid)"/>

      <g fill="none" stroke="#a08bff" stroke-width="2" opacity=".8">
        <path d="M160 205 H205 V250 H240"/>
        <path d="M540 205 H495 V250 H460"/>
        <path d="M160 495 H205 V450 H240"/>
        <path d="M540 495 H495 V450 H460"/>
        <path d="M350 145 V185"/>
        <path d="M350 515 V555"/>
        <path d="M145 350 H185"/>
        <path d="M515 350 H555"/>
      </g>

      <g stroke="url(#chipEdge)" stroke-width="5" stroke-linecap="round">
        ${Array.from({ length: 11 }, (_, i) => {
          const p = 175 + i * 35;
          return `
            <path d="M${p} 105 V80"/>
            <path d="M${p} 595 V620"/>
            <path d="M105 ${p} H80"/>
            <path d="M595 ${p} H620"/>
          `;
        }).join('')}
      </g>

      <rect x="220" y="220" width="260" height="260" rx="18"
        fill="#10101b" stroke="#8c73ff" stroke-width="3"
        filter="url(#chipGlow)"/>

      <rect x="234" y="234" width="232" height="232" rx="12"
        fill="url(#chipGrid)" stroke="#29d9ef" stroke-opacity=".55"/>

      <g class="chip-core-graphics">
        <rect x="255" y="255" width="190" height="190" rx="10"
          fill="#171526" stroke="#8c73ff" stroke-width="2"/>
        <path d="M255 305 H445 M255 395 H445 M305 255 V445 M395 255 V445"
          stroke="#8c73ff" stroke-opacity=".45"/>
        <rect x="278" y="278" width="144" height="144" rx="6"
          fill="#0c0d16" stroke="#22d9ec" stroke-opacity=".65"/>
      </g>

      <text x="350" y="343" text-anchor="middle"
        fill="#b6a7ff" font-size="18" font-weight="700"
        letter-spacing="5">VENOM</text>

      <text x="350" y="397" text-anchor="middle"
        fill="#ffffff" font-size="66" font-weight="900"
        letter-spacing="-4">427</text>

      <text x="350" y="420" text-anchor="middle"
        fill="#32d9ef" font-size="10" letter-spacing="4">CORE</text>

      <g fill="#28d9ed" filter="url(#chipGlow)">
        <circle cx="250" cy="180" r="4"/>
        <circle cx="450" cy="180" r="4"/>
        <circle cx="250" cy="520" r="4"/>
        <circle cx="450" cy="520" r="4"/>
      </g>
    </svg>
  `;
}

function chipScene() {
  return `
    <div class="chip-scene">
      <div class="scene-aura"></div>
      <div class="scene-orbit orbit-a"></div>
      <div class="scene-orbit orbit-b"></div>
      <div class="scene-chip">${chipSVG()}</div>

      <div class="scene-label scene-label-top">
        <span>PROCESSOR ID</span>
        <strong>427-CORE-G1</strong>
      </div>

      <div class="scene-label scene-label-left">
        <span>ARCHITECTURE</span>
        <strong>CONCEPTUAL</strong>
      </div>

      <div class="scene-label scene-label-right">
        <span>DESIGN STUDY</span>
        <strong>GEN 01</strong>
      </div>

      <div class="scene-label scene-label-bottom">
        <span>VENOM SILICON FOUNDRY</span>
        <span>THE COBRA WAY</span>
      </div>
    </div>
  `;
}

/* ============================================================
   05 — GLOBAL HEADER
============================================================ */

function header() {
  return `
    <header class="experience-header">
      <a class="experience-brand" href="#reveal" data-go="reveal">
        <span class="brand-symbol">427</span>
        <span class="brand-words">
          <strong>427 CHIP</strong>
          <small>VENOM SILICON FOUNDRY</small>
        </span>
      </a>

      <nav class="chapter-navigation">
        ${CHAPTERS.map(chapterLink).join('')}
      </nav>

      <div class="header-right">
        <span class="header-indicator"></span>
        <span>GEN 1 CONCEPT</span>
        <button class="menu-toggle" data-action="menu"
          aria-label="Toggle navigation" type="button">☰</button>
      </div>
    </header>

    <div class="reading-progress">
      <div class="reading-progress-bar"></div>
    </div>
  `;
}

/* ============================================================
   06 — CHAPTER 01: THE REVEAL
============================================================ */

function revealChapter() {
  return `
    <section class="chapter chapter-reveal" id="reveal">
      <div class="reveal-background">
        <div class="background-grid"></div>
        <div class="background-glow"></div>
      </div>

      <div class="reveal-layout">
        <div class="reveal-copy">
          ${eyebrow('01', 'THE NEXT GENERATION OF COMPUTE')}

          <p class="reveal-pretitle">INTRODUCING</p>

          <h1>
            427<span class="title-dot">.</span><br/>
            <span class="title-outline">CORE</span>
          </h1>

          <div class="reveal-divider"></div>

          <p class="reveal-description">
            A new silicon vision from VENOM SILICON FOUNDRY.
            Designed around the demands of large-scale artificial intelligence.
          </p>

          <div class="reveal-actions">
            <button class="action-button primary" data-go="silicon" type="button">
              EXPLORE THE SILICON <span>↗</span>
            </button>
            <button class="action-button text-only"
              data-action="open-presentation" type="button">
              VIEW CHIP PRESENTATION <span>▷</span>
            </button>
          </div>

          <div class="reveal-spec-line">
            <span>70.55B PARAMETERS</span>
            <span>32K CONTEXT</span>
            <span>BF16</span>
          </div>

          <div class="reveal-product-description">
            <span>PRODUCT IDENTITY</span>
            <h3>427 CHIP / 427 CORE / GENERATION 01</h3>
            <p>
              The 427 CHIP is the product concept. 427 CORE is its proposed
              compute processor. The complete accelerator platform includes
              memory, connectivity, packaging, power, cooling and software.
            </p>
            ${statusTag('concept')}
          </div>
        </div>

        <div class="reveal-visual">
          ${chipScene()}
        </div>
      </div>

      <div class="reveal-bottom">
        <span>01 / 06</span>
        <span>SCROLL TO EXPLORE</span>
        <span class="scroll-symbol">↓</span>
      </div>
    </section>
  `;
}

/* ============================================================
   07 — CHAPTER 02: THE SILICON
============================================================ */

const architectureZones = [
  {
    id: 'compute',
    number: '01',
    title: 'COMPUTE ENGINE',
    short: 'Processing domain',
    description: 'The proposed compute domain handles tensor operations, matrix processing and model execution. The final compute-unit design, instruction set and numerical formats remain open engineering decisions.',
    status: 'PROPOSED DOMAIN',
    components: ['Matrix / tensor compute', 'Vector processing', 'Control and scheduling', 'On-chip data movement'],
  },
  {
    id: 'memory',
    number: '02',
    title: 'MEMORY SUBSYSTEM',
    short: 'Data capacity',
    description: 'The memory domain supports model weights and key-value cache storage. HBM generation, stack count, packaging, memory controllers and cache hierarchy remain open.',
    status: 'PROPOSED DOMAIN',
    components: ['HBM interface concept', 'Memory controllers', 'On-chip cache hierarchy', 'Memory protection and telemetry'],
  },
  {
    id: 'interconnect',
    number: '03',
    title: 'INTERCONNECT',
    short: 'Data movement',
    description: 'The interconnect domain connects processing, memory and the broader accelerator platform. The final fabric, bandwidth, topology and scale-up/scale-out approach require engineering validation.',
    status: 'PROPOSED DOMAIN',
    components: ['On-chip fabric', 'Chip-to-memory links', 'Accelerator communication', 'Host data paths'],
  },
  {
    id: 'control',
    number: '04',
    title: 'CONTROL AND I/O',
    short: 'System interface',
    description: 'The control domain represents the proposed host interface, system control, telemetry, security functions and software-facing connections.',
    status: 'PROPOSED DOMAIN',
    components: ['Host interface concept', 'Boot and management', 'Telemetry and diagnostics', 'Security and access controls'],
  },
];

function architectureChapter() {
  const selected = architectureZones.find((zone) => zone.id === selectedArchitecture);

  return `
    <section class="chapter chapter-silicon" id="silicon">
      <div class="chapter-heading">
        ${eyebrow('02', 'INSIDE THE PROCESSOR')}
        <h2>LOOK CLOSER.<br/><span>THINK BIGGER.</span></h2>
        <p>
          Explore the proposed functional domains of the 427 CORE concept.
          Select a domain to learn what it is intended to do.
        </p>
        ${statusTag('concept')}
      </div>

      <div class="silicon-explorer">
        <div class="silicon-interactive">
          <div class="silicon-orbit"></div>
          <div class="silicon-board">
            <div class="board-label">427 CORE / CONCEPTUAL DIE</div>
            <div class="board-chip">
              <div class="board-chip-top">VENOM SILICON</div>
              <div class="board-chip-number">427</div>
              <div class="board-chip-bottom">CORE PROCESSOR</div>
            </div>

            <button class="hotspot hotspot-compute ${selectedArchitecture === 'compute' ? 'selected' : ''}"
              data-zone="compute" aria-label="Explore compute engine" type="button">
              <span>01</span>
            </button>
            <button class="hotspot hotspot-memory ${selectedArchitecture === 'memory' ? 'selected' : ''}"
              data-zone="memory" aria-label="Explore memory subsystem" type="button">
              <span>02</span>
            </button>
            <button class="hotspot hotspot-interconnect ${selectedArchitecture === 'interconnect' ? 'selected' : ''}"
              data-zone="interconnect" aria-label="Explore interconnect" type="button">
              <span>03</span>
            </button>
            <button class="hotspot hotspot-control ${selectedArchitecture === 'control' ? 'selected' : ''}"
              data-zone="control" aria-label="Explore control and I/O" type="button">
              <span>04</span>
            </button>
          </div>
          <div class="board-caption">SELECT A FUNCTIONAL DOMAIN</div>
        </div>

        <div class="silicon-information">
          <span class="info-number">${selected.number} / FUNCTIONAL DOMAIN</span>
          <h3>${selected.title}</h3>
          <p class="info-short">${selected.short}</p>
          <p class="info-description">${selected.description}</p>
          <span class="info-status">${selected.status}</span>

          <div class="architecture-component-list">
            ${selected.components.map((component) => `
              <div><span>+</span>${component}</div>
            `).join('')}
          </div>

          <div class="architecture-selector">
            ${architectureZones.map((zone) => `
              <button
                class="architecture-tab ${zone.id === selectedArchitecture ? 'selected' : ''}"
                data-zone="${zone.id}" type="button"
              >
                <span>${zone.number}</span>
                ${zone.title}
                <span>↗</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="silicon-footnote">
        <span>CONCEPTUAL FUNCTIONAL MAP</span>
        <span>NOT A PHYSICAL DIE FLOORPLAN</span>
      </div>

      <div class="architecture-stack">
        <div>
          <span>PROCESSOR</span>
          <strong>427 CORE</strong>
          <p>Proposed compute silicon.</p>
        </div>
        <div>
          <span>MEMORY</span>
          <strong>427 HBM</strong>
          <p>Memory subsystem and capacity planning.</p>
        </div>
        <div>
          <span>CONNECTIVITY</span>
          <strong>427 PCIe</strong>
          <p>Proposed host and accelerator interface layer.</p>
        </div>
        <div>
          <span>PLATFORM</span>
          <strong>427 SYSTEM</strong>
          <p>Complete server and accelerator platform.</p>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================
   08 — CHAPTER 03: INTELLIGENCE
============================================================ */

function intelligenceChapter() {
  return `
    <section class="chapter chapter-intelligence" id="intelligence">
      <div class="chapter-heading">
        ${eyebrow('03', 'THE WORKLOAD')}
        <h2>BUILT AROUND<br/><span>THE INTELLIGENCE.</span></h2>
        <p>
          The first sizing exercise starts with a representative 70.55B
          parameter AI model and a defined concurrent workload.
        </p>
        ${statusTag('estimate')}
      </div>

      <div class="intelligence-hero">
        <div class="intelligence-number">
          <span>MODEL SIZE</span>
          <strong>70.55<span>B</span></strong>
          <small>PARAMETERS</small>
        </div>

        <div class="intelligence-orbit">
          <div class="orbit-ring ring-one"></div>
          <div class="orbit-ring ring-two"></div>
          <div class="orbit-ring ring-three"></div>
          <div class="orbit-center">
            <span>427</span>
            <small>CORE</small>
          </div>
        </div>

        <div class="intelligence-specs">
          ${statBlock('32K', 'CONTEXT WINDOW', 'Tokens per sequence')}
          ${statBlock('BF16', 'PRECISION', 'Weights and KV assumption')}
          ${statBlock('16', 'CONCURRENT', 'Sequences in sizing case')}
        </div>
      </div>

      <div class="intelligence-details">
        <div class="intelligence-detail">
          <span>MODEL STRUCTURE</span>
          <strong>80</strong>
          <small>Transformer layers</small>
        </div>
        <div class="intelligence-detail">
          <span>QUERY HEADS</span>
          <strong>64</strong>
          <small>Attention heads</small>
        </div>
        <div class="intelligence-detail">
          <span>KEY / VALUE HEADS</span>
          <strong>8</strong>
          <small>KV heads</small>
        </div>
        <div class="intelligence-detail">
          <span>HEAD DIMENSION</span>
          <strong>128</strong>
          <small>Per head</small>
        </div>
      </div>

      <div class="model-explanation">
        <div>
          <span class="mini-label">WHY THIS WORKLOAD?</span>
          <h3>SIZE THE SYSTEM<br/>AROUND A REAL USE CASE.</h3>
        </div>
        <p>
          The sizing case asks what it would take to serve sixteen concurrent
          sequences at a 32K context length using a 70.55B parameter model
          with BF16 weights and BF16 key-value cache assumptions. It is a
          representative planning workload, not a claim that the chip has
          already executed this workload.
        </p>
      </div>

      <div class="workload-demo">
        <div class="workload-demo-copy">
          <span class="mini-label">WORKLOAD EXPLORER</span>
          <h3>16 USERS.<br/>ONE COMPUTE SYSTEM.</h3>
          <p>
            Change the assumed output rate per user and see how the simplified
            compute estimate changes.
          </p>
        </div>

        <div class="workload-control">
          <label for="token-rate">TOKENS PER SECOND / USER</label>
          <div class="token-rate-display">
            <strong id="token-rate-value">20</strong>
            <span>TOKENS / SECOND</span>
          </div>
          <input id="token-rate" type="range" min="5" max="80" step="5" value="20"/>
          <div class="range-labels"><span>5 TOK/S</span><span>80 TOK/S</span></div>

          <div class="workload-result">
            <span>AGGREGATE TOKEN RATE</span>
            <strong id="aggregate-rate">320</strong>
            <small>TOKENS / SECOND</small>
          </div>

          <div class="workload-result">
            <span>SIMPLIFIED COMPUTE ESTIMATE</span>
            <strong id="compute-estimate">45.15</strong>
            <small>TFLOP/S</small>
          </div>
          <p class="calculation-note">
            Assumption: approximately 2 FLOPs per parameter per generated
            token. This excludes additional attention and system overhead.
            Not measured chip performance.
          </p>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================
   09 — CHAPTER 04: MEMORY
============================================================ */

function memoryChapter() {
  const memoryModes = [
    {
      id: 'weights',
      label: 'MODEL WEIGHTS',
      amount: DATA.memory.weightGiB,
      detail: '70.55 billion parameters stored in BF16. The decimal storage calculation is approximately 141.1 GB, equivalent to approximately 131.41 GiB.',
    },
    {
      id: 'kv',
      label: 'KV CACHE',
      amount: DATA.memory.kvTotalGiB,
      detail: 'At the stated model dimensions, the estimated BF16 KV cache is approximately 320 KiB per token, 10 GiB per 32K sequence and 160 GiB across 16 sequences.',
    },
    {
      id: 'total',
      label: 'RAW TOTAL',
      amount: DATA.memory.rawTotalGiB,
      detail: 'Combined model weights and KV cache before additional memory reserve, runtime allocations, fragmentation or implementation overhead.',
    },
  ];

  const selected = memoryModes.find((mode) => mode.id === selectedMemory);

  return `
    <section class="chapter chapter-memory" id="memory">
      <div class="chapter-heading">
        ${eyebrow('04', 'THE MEMORY SYSTEM')}
        <h2>CAPACITY IS<br/><span>ONLY THE BEGINNING.</span></h2>
        <p>
          AI accelerator design is a memory challenge as much as it is
          a compute challenge. The 427 sizing study breaks down the memory footprint.
        </p>
      </div>

      <div class="memory-experience">
        <div class="memory-visual">
          <div class="memory-total">
            <small>RAW MEMORY REQUIREMENT</small>
            <strong>291.41</strong>
            <span>GiB</span>
          </div>

          <div class="memory-stack">
            <div class="memory-segment weights-segment" style="--segment:45.1%">
              <span>MODEL WEIGHTS</span>
              <strong>131.41 GiB</strong>
            </div>
            <div class="memory-segment kv-segment" style="--segment:54.9%">
              <span>KV CACHE</span>
              <strong>160 GiB</strong>
            </div>
          </div>

          <div class="memory-total-note">
            20–25% capacity reserve: approximately 364–389 GiB aggregate.
          </div>
        </div>

        <div class="memory-details">
          <span class="mini-label">EXPLORE THE MEMORY MODEL</span>
          <h3>WHERE DOES<br/>THE MEMORY GO?</h3>

          <div class="memory-tabs">
            ${memoryModes.map((mode) => `
              <button class="memory-tab ${mode.id === selectedMemory ? 'selected' : ''}"
                data-memory="${mode.id}" type="button">
                ${mode.label}
              </button>
            `).join('')}
          </div>

          <div class="memory-detail-display">
            <span>${selected.label}</span>
            <strong>${selected.amount.toFixed(2)} <small>GiB</small></strong>
            <p>${selected.detail}</p>
            ${statusTag('estimate')}
          </div>

          <div class="memory-facts">
            <div><span>KV / TOKEN</span><strong>320 KiB</strong></div>
            <div><span>KV / SEQUENCE</span><strong>10 GiB</strong></div>
            <div><span>SEQUENCES</span><strong>16</strong></div>
          </div>
        </div>
      </div>

      <div class="memory-reserve-panel">
        <div>
          <span class="mini-label">CAPACITY PLANNING</span>
          <h3>PLAN BEYOND<br/>THE RAW REQUIREMENT.</h3>
          <p>
            The sizing study adds a 20–25% reserve to account for capacity
            beyond the raw weights and KV cache calculation.
          </p>
        </div>
        <div class="reserve-number">
          <strong>364–389</strong>
          <span>GiB AGGREGATE USABLE CAPACITY TARGET</span>
          ${statusTag('target')}
        </div>
      </div>

      <div class="bandwidth-experience">
        <div>
          <span class="mini-label">DATA MOVEMENT STUDY</span>
          <h3>MEMORY BANDWIDTH.</h3>
          <p>
            A simplified decode traffic model estimates a preliminary
            effective bandwidth planning range.
          </p>
          ${statusTag('estimate')}
        </div>
        <div class="bandwidth-number">
          <strong>7.4–14.8</strong>
          <span>TiB/s</span>
          <small>ILLUSTRATIVE TARGET RANGE</small>
        </div>
      </div>

      <div class="memory-math">
        <h3>HOW THE MEMORY ESTIMATE IS BUILT</h3>
        <div class="math-row">
          <span>BF16 model weights</span>
          <strong>131.41 GiB</strong>
        </div>
        <div class="math-row">
          <span>KV cache for 16 sequences</span>
          <strong>160.00 GiB</strong>
        </div>
        <div class="math-row total">
          <span>Raw combined requirement</span>
          <strong>291.41 GiB</strong>
        </div>
        <div class="math-row">
          <span>Capacity reserve planning</span>
          <strong>20–25%</strong>
        </div>
        <div class="math-row total">
          <span>Aggregate planning range</span>
          <strong>364–389 GiB</strong>
        </div>
      </div>

      <p class="technical-disclaimer">
        The memory model is a sizing estimate. Actual capacity depends on
        runtime allocations, cache policy, fragmentation, memory partitioning,
        redundancy and implementation details. No HBM generation, stack count,
        package design or final memory bandwidth has been selected.
      </p>
    </section>
  `;
}

/* ============================================================
   10 — CHAPTER 05: THE MACHINE
============================================================ */

function configurationCards() {
  return DATA.configurations.map((item) => `
    <button class="configuration-option ${item.id === selectedConfiguration ? 'selected' : ''}"
      data-config="${item.id}" type="button">
      <span>${item.count}</span>
      <div>
        <strong>${item.name}</strong>
        <small>${item.description}</small>
      </div>
      <b>↗</b>
    </button>
  `).join('');
}

function acceleratorUnits(count) {
  return Array.from({ length: count }, (_, i) => `
    <div class="accelerator-unit">
      <span>427</span>
      <small>${String(i + 1).padStart(2, '0')}</small>
    </div>
  `).join('');
}

function machineChapter() {
  const selected = DATA.configurations.find(
    (item) => item.id === selectedConfiguration
  );

  const totalPowerLow = selected.count * 500;
  const totalPowerMid = selected.count * 700;
  const totalPowerHigh = selected.count * 900;

  return `
    <section class="chapter chapter-machine" id="machine">
      <div class="chapter-heading">
        ${eyebrow('05', 'THE COMPLETE PLATFORM')}
        <h2>THE CHIP IS<br/><span>PART OF THE MACHINE.</span></h2>
        <p>
          A processor does not operate alone. Memory, connectivity,
          power delivery, thermal engineering and software complete the system.
        </p>
      </div>

      <div class="machine-visual">
        <div class="machine-stack">
          <div class="machine-layer software-layer">
            <span>05</span>
            <div><strong>GENTEK SOFTWARE</strong><small>Runtime · orchestration · system intelligence</small></div>
            <b>SOFTWARE</b>
          </div>
          <div class="machine-layer system-layer">
            <span>04</span>
            <div><strong>427 SYSTEM</strong><small>Server · cooling · power · integration</small></div>
            <b>SYSTEM</b>
          </div>
          <div class="machine-layer pcie-layer">
            <span>03</span>
            <div><strong>427 PCIe</strong><small>Host interface · accelerator connectivity</small></div>
            <b>INTERFACE</b>
          </div>
          <div class="machine-layer hbm-layer">
            <span>02</span>
            <div><strong>427 HBM</strong><small>High-bandwidth memory subsystem concept</small></div>
            <b>MEMORY</b>
          </div>
          <div class="machine-layer core-layer">
            <span>01</span>
            <div><strong>427 CORE</strong><small>Proposed compute processor architecture</small></div>
            <b>SILICON</b>
          </div>
        </div>
        <div class="machine-caption">
          <span>427 PLATFORM ARCHITECTURE</span>
          <span>PROPOSED SYSTEM STACK</span>
        </div>
      </div>

      <div class="configuration-explorer">
        <div class="configuration-copy">
          <span class="mini-label">ACCELERATOR CONFIGURATION</span>
          <h3>CHOOSE THE<br/>SYSTEM CONCEPT.</h3>
          <p>
            The sizing study retains two possible accelerator counts.
            These are capacity planning scenarios, not finalized board designs.
          </p>

          <div class="configuration-options">
            ${configurationCards()}
          </div>
        </div>

        <div class="configuration-display">
          <span>SELECTED SYSTEM</span>
          <strong>${selected.count}</strong>
          <small>ACCELERATORS</small>
          <div class="accelerator-units">
            ${acceleratorUnits(selected.count)}
          </div>
          <div class="configuration-capacity">
            <span>CAPACITY PLANNING / ACCELERATOR</span>
            <strong>${selected.capacity}</strong>
          </div>
        </div>
      </div>

      <div class="configuration-comparison">
        <h3>FOUR VS EIGHT ACCELERATORS</h3>
        <div class="comparison-table">
          <div class="comparison-row comparison-head">
            <span>PLANNING METRIC</span>
            <span>4 ACCELERATORS</span>
            <span>8 ACCELERATORS</span>
          </div>
          <div class="comparison-row">
            <span>Aggregate capacity range</span>
            <strong>364–389 GiB</strong>
            <strong>364–389 GiB</strong>
          </div>
          <div class="comparison-row">
            <span>Capacity per accelerator</span>
            <strong>91–97 GiB</strong>
            <strong>45.5–48.6 GiB</strong>
          </div>
          <div class="comparison-row">
            <span>Accelerator count</span>
            <strong>4</strong>
            <strong>8</strong>
          </div>
        </div>
        <p class="technical-disclaimer">
          These figures divide the same aggregate capacity planning range
          across different accelerator counts. They do not establish actual
          memory stack capacity, bandwidth, scaling efficiency or performance.
        </p>
      </div>

      <div class="performance-study">
        <div class="chapter-heading compact-heading">
          <span class="mini-label">PERFORMANCE SIZING</span>
          <h3>THE COMPUTE<br/><span>AND DATA MOVEMENT.</span></h3>
          <p>Calculated scenarios based on the representative workload.</p>
        </div>

        <div class="performance-grid">
          <article class="performance-card">
            <span>DECODE / 320 TOKENS PER SECOND</span>
            <strong>5.69 <small>TiB/s</small></strong>
            <p>Idealized model-weight plus full KV-cache traffic estimate.</p>
            ${statusTag('estimate')}
          </article>
          <article class="performance-card">
            <span>DECODE / 640 TOKENS PER SECOND</span>
            <strong>11.38 <small>TiB/s</small></strong>
            <p>Idealized model-weight plus full KV-cache traffic estimate.</p>
            ${statusTag('estimate')}
          </article>
          <article class="performance-card">
            <span>WITH APPROX. 30% MARGIN</span>
            <strong>7.4–14.8 <small>TiB/s</small></strong>
            <p>Illustrative effective bandwidth planning range.</p>
            ${statusTag('target')}
          </article>
        </div>

        <div class="calculation-explanation">
          <h3>DECODE BANDWIDTH ASSUMPTION</h3>
          <p>
            The simplified estimate assumes approximately 291.41 GiB of
            model weights plus KV cache traffic per decode step. At 320
            aggregate output tokens per second, this gives approximately
            5.69 TiB/s. At 640 tokens per second, it gives approximately
            11.38 TiB/s. Applying an approximate 30% margin produces a
            planning range of about 7.4–14.8 TiB/s.
          </p>
          <p>
            This is a deliberately simplified traffic model. Real systems
            may reuse weights, batch requests, cache data and move data
            differently. It is not a final HBM bandwidth specification.
          </p>
        </div>
      </div>

      <div class="compute-study">
        <div>
          <span class="mini-label">DENSE MODEL COMPUTE ESTIMATE</span>
          <h3>HOW MUCH COMPUTE<br/>DOES THE WORKLOAD IMPLY?</h3>
          <p>
            A simplified estimate uses approximately 141.1 GFLOPs per
            generated token for the stated model.
          </p>
        </div>
        <div class="compute-study-grid">
          <div><span>320 TOKENS / SECOND</span><strong>45.15 TFLOP/s</strong></div>
          <div><span>640 TOKENS / SECOND</span><strong>90.30 TFLOP/s</strong></div>
        </div>
        <p class="technical-disclaimer">
          These figures are simplified arithmetic estimates, not measured
          throughput. They exclude additional attention overhead, system
          overhead and implementation-specific effects.
        </p>
      </div>

      <div class="prefill-study">
        <span class="mini-label">PROMPT PREFILL SIZING</span>
        <h3>THE INITIAL CONTEXT LOAD.</h3>
        <div class="prefill-summary">
          <div><span>16 SEQUENCES × 32K</span><strong>524,288</strong><small>INPUT TOKENS</small></div>
          <div><span>SIMPLIFIED COMPUTE</span><strong>73.98 PFLOPs</strong><small>ESTIMATED TOTAL</small></div>
        </div>
        <div class="prefill-times">
          <div><span>60 SECOND TARGET</span><strong>1.23 PFLOP/s</strong></div>
          <div><span>30 SECOND TARGET</span><strong>2.47 PFLOP/s</strong></div>
          <div><span>10 SECOND TARGET</span><strong>7.40 PFLOP/s</strong></div>
        </div>
        <p class="technical-disclaimer">
          Prefill calculations are simplified estimates. Actual attention
          complexity, sequence batching, kernels, precision and utilization
          can materially change the required compute.
        </p>
      </div>

      <div class="machine-engineering">
        <div>
          <span>POWER SCENARIOS</span>
          <strong>500 / 700 / 900 W</strong>
          <small>Hypothetical per-accelerator values only</small>
        </div>
        <div>
          <span>COOLING</span>
          <strong>OPEN DESIGN</strong>
          <small>Thermal solution not selected</small>
        </div>
        <div>
          <span>INTERCONNECT</span>
          <strong>OPEN DESIGN</strong>
          <small>Topology requires validation</small>
        </div>
      </div>

      <div class="power-scenario-panel">
        <h3>ILLUSTRATIVE POWER ENVELOPE</h3>
        <p>Selected accelerator count: ${selected.count}</p>
        <div class="power-scenario-grid">
          <div><span>500 W EACH</span><strong>${totalPowerLow.toLocaleString()} W</strong></div>
          <div><span>700 W EACH</span><strong>${totalPowerMid.toLocaleString()} W</strong></div>
          <div><span>900 W EACH</span><strong>${totalPowerHigh.toLocaleString()} W</strong></div>
        </div>
        <p class="technical-disclaimer">
          Arithmetic scenarios only. These are not chip power specifications
          or complete system power estimates. Host CPUs, memory, fans, power
          conversion and other components are excluded.
        </p>
      </div>
    </section>
  `;
}

/* ============================================================
   11 — CHAPTER 06: THE MISSION
============================================================ */

const ROADMAP = [
  {
    number: '01',
    title: 'WORKLOAD DEFINITION',
    description: 'Confirm model size, context, precision, concurrency, performance objectives and workload requirements.',
    status: 'SIZING STUDY',
  },
  {
    number: '02',
    title: 'ARCHITECTURE DEFINITION',
    description: 'Develop compute, memory, interconnect, control and complete platform architecture.',
    status: 'NEXT ENGINEERING PHASE',
  },
  {
    number: '03',
    title: 'RTL AND VERIFICATION',
    description: 'Develop hardware logic, simulation, verification environments and performance models.',
    status: 'FUTURE PHASE',
  },
  {
    number: '04',
    title: 'PHYSICAL DESIGN',
    description: 'Evaluate implementation, floorplanning, power delivery, packaging and thermal requirements.',
    status: 'FUTURE PHASE',
  },
  {
    number: '05',
    title: 'SILICON VALIDATION',
    description: 'Prototype, fabrication, bring-up, testing and measured performance.',
    status: 'FUTURE PHASE',
  },
  {
    number: '06',
    title: 'PRODUCTION READINESS',
    description: 'Reliability, qualification, software readiness and manufacturing preparation.',
    status: 'FUTURE PHASE',
  },
];

const VALIDATION_ITEMS = [
  'Confirm model architecture and exact parameter count',
  'Validate BF16 weight storage calculation',
  'Validate KV cache formula and model dimensions',
  'Confirm runtime and memory reserve assumptions',
  'Select accelerator memory capacity',
  'Determine HBM generation and stack configuration',
  'Develop memory bandwidth model',
  'Define compute architecture and instruction set',
  'Build cycle-accurate performance model',
  'Define host interface and accelerator topology',
  'Complete power and thermal modeling',
  'Develop RTL verification strategy',
  'Evaluate packaging and manufacturing options',
  'Establish silicon test and validation plan',
];

const OPEN_DECISIONS = [
  {
    title: 'PROCESS NODE',
    description: 'Manufacturing process selection has not been made.',
  },
  {
    title: 'COMPUTE ARCHITECTURE',
    description: 'Compute units, instruction set, tensor operations and execution design remain open.',
  },
  {
    title: 'HBM GENERATION',
    description: 'Memory generation, stack count, package layout and controllers are not selected.',
  },
  {
    title: 'DIE SIZE AND TRANSISTORS',
    description: 'No validated die dimensions, transistor count or physical floorplan exists.',
  },
  {
    title: 'CLOCK AND POWER',
    description: 'Operating frequencies, voltage, thermal envelope and final power are not established.',
  },
  {
    title: 'PACKAGING',
    description: 'Interposer, advanced packaging, substrate and memory integration remain open.',
  },
  {
    title: 'INTERCONNECT',
    description: 'Host connectivity, chip-to-chip fabric and accelerator topology require design.',
  },
  {
    title: 'SOFTWARE RUNTIME',
    description: 'Compiler, kernel, runtime, driver and framework support require implementation.',
  },
];

function missionChapter() {
  return `
    <section class="chapter chapter-mission" id="mission">
      <div class="chapter-heading">
        ${eyebrow('06', 'THE ROAD AHEAD')}
        <h2>FROM VISION.<br/><span>TO VALIDATED SILICON.</span></h2>
        <p>
          427 is a hardware development program. The journey from a sizing
          study to a manufactured processor requires engineering, validation
          and manufacturing partners.
        </p>
      </div>

      <div class="mission-roadmap">
        ${ROADMAP.map((stage, index) => `
          <article class="roadmap-stage">
            <div class="roadmap-marker">
              <span>${stage.number}</span>
              ${index < ROADMAP.length - 1 ? '<i></i>' : ''}
            </div>
            <div class="roadmap-content">
              <span class="roadmap-status">${stage.status}</span>
              <h3>${stage.title}</h3>
              <p>${stage.description}</p>
            </div>
          </article>
        `).join('')}
      </div>

      <div class="engineering-truth">
        <div class="truth-heading">
          <span class="mini-label">ENGINEERING TRANSPARENCY</span>
          <h3>WHAT WE KNOW.<br/>WHAT WE STILL NEED TO PROVE.</h3>
        </div>

        <div class="truth-columns">
          <div class="truth-column defined">
            <span>DEFINED IN THE STUDY</span>
            <ul>
              <li>70.55B parameter workload</li>
              <li>32K context assumption</li>
              <li>BF16 memory model</li>
              <li>16 concurrent sequences</li>
              <li>Preliminary memory calculations</li>
              <li>Four- and eight-accelerator scenarios</li>
              <li>Illustrative compute and bandwidth estimates</li>
            </ul>
          </div>

          <div class="truth-column pending">
            <span>NOT YET VALIDATED</span>
            <ul>
              <li>Manufacturing process node</li>
              <li>Final compute architecture</li>
              <li>HBM selection and package</li>
              <li>Clock speeds and power</li>
              <li>Measured performance</li>
              <li>Physical die layout</li>
              <li>Fabricated silicon</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="validation-panel">
        <div class="validation-heading">
          <span class="mini-label">ENGINEERING VALIDATION CHECKLIST</span>
          <h3>THE WORK THAT<br/>TURNS CONCEPT INTO HARDWARE.</h3>
          <p>
            Use this checklist to track the major engineering questions.
            Checking an item records a local visual selection in this session;
            it does not mean the work has been completed or validated.
          </p>
        </div>
        <div class="validation-list">
          ${VALIDATION_ITEMS.map((item, index) => `
            <label class="validation-item">
              <input type="checkbox" data-validation="${index}"/>
              <span>${item}</span>
            </label>
          `).join('')}
        </div>
        <div class="validation-count">
          <span>CHECKLIST SELECTIONS</span>
          <strong id="validation-count">0 / ${VALIDATION_ITEMS.length}</strong>
        </div>
      </div>

      <div class="open-decisions">
        <span class="mini-label">DESIGN DECISIONS STILL OPEN</span>
        <h3>NO GUESSES.<br/>NO INVENTED SPECIFICATIONS.</h3>
        <div class="open-decision-grid">
          ${OPEN_DECISIONS.map((decision) => `
            <article>
              <span>${STATUS.unvalidated}</span>
              <h4>${decision.title}</h4>
              <p>${decision.description}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="platform-ecosystem">
        <span class="mini-label">THE DEVELOPMENT ECOSYSTEM</span>
        <h3>HARDWARE. SOFTWARE.<br/>SYSTEM INTELLIGENCE.</h3>
        <div class="ecosystem-grid">
          <article>
            <span>01 / HARDWARE</span>
            <strong>VENOM SILICON FOUNDRY</strong>
            <p>Develops the 427 processor concept, memory architecture and accelerator platform.</p>
          </article>
          <article>
            <span>02 / ORCHESTRATION</span>
            <strong>GENTEK</strong>
            <p>Connects engineering tools, software services, system operations and orchestration.</p>
          </article>
          <article>
            <span>03 / ENTERPRISE</span>
            <strong>SHELBY PREDATOR</strong>
            <p>Provides the wider enterprise architecture and product ecosystem context.</p>
          </article>
        </div>
      </div>

      <div class="mission-finale">
        <div class="finale-chip">${chipSVG()}</div>
        <div class="finale-copy">
          <span>VENOM SILICON FOUNDRY</span>
          <h2>427 IS THE<br/><strong>BEGINNING.</strong></h2>
          <p>Define the workload. Engineer the architecture. Validate the silicon.</p>
          <button class="action-button primary" data-go="reveal" type="button">
            RETURN TO 427 CORE <span>↗</span>
          </button>
        </div>
      </div>
    </section>
  `;
}

/* ============================================================
   12 — FOOTER AND PRESENTATION MODAL
============================================================ */

function footer() {
  return `
    <footer class="experience-footer">
      <div class="footer-top">
        <div class="footer-logo">
          <strong>427</strong>
          <span>CORE</span>
        </div>
        <div class="footer-identity">
          <strong>VENOM SILICON FOUNDRY</strong>
          <span>THE COBRA WAY / 427 PROTOCOL</span>
        </div>
        <button class="back-top" data-go="reveal" type="button">BACK TO TOP ↑</button>
      </div>
      <div class="footer-bottom">
        <span>427 CHIP / GENERATION 01</span>
        <span>CONCEPTUAL HARDWARE EXPERIENCE</span>
        <span>© VENOM SILICON FOUNDRY</span>
      </div>
      <p class="footer-legal">
        This experience describes a proposed processor concept and preliminary
        engineering sizing study. It does not represent a manufactured product,
        validated silicon, selected manufacturing process or guaranteed performance.
      </p>
    </footer>
  `;
}

function presentationModal() {
  return `
    <div class="presentation-modal" id="presentation-modal" aria-hidden="true">
      <div class="presentation-backdrop" data-action="close-presentation"></div>
      <div class="presentation-window">
        <button class="presentation-close" data-action="close-presentation"
          type="button" aria-label="Close presentation">×</button>
        <span class="mini-label">VENOM SILICON FOUNDRY / GENERATION 01</span>
        <div class="presentation-chip">${chipSVG()}</div>
        <h2>427 <span>CORE</span></h2>
        <p>ENGINEERED FOR THE INTELLIGENCE ERA.</p>
        <div class="presentation-specs">
          <span>70.55B MODEL</span>
          <span>32K CONTEXT</span>
          <span>BF16</span>
          <span>16 SEQUENCES</span>
        </div>
        <button class="action-button primary" data-action="close-presentation"
          type="button">
          ENTER THE EXPERIENCE <span>↗</span>
        </button>
      </div>
    </div>
  `;
}

/* ============================================================
   13 — APPLICATION RENDERER
============================================================ */

function render() {
  const chapters = [
    revealChapter(),
    architectureChapter(),
    intelligenceChapter(),
    memoryChapter(),
    machineChapter(),
    missionChapter(),
  ];

  app.innerHTML = `
    ${header()}
    <main class="experience-main">
      ${chapters.join('')}
    </main>
    ${footer()}
    ${presentationModal()}
  `;

  updateNavigation();
  initializeProgress();
  updateWorkload(20);
  initializeValidationChecklist();
}

/* ============================================================
   14 — NAVIGATION
============================================================ */

function updateNavigation() {
  document.querySelectorAll('[data-go]').forEach((button) => {
    const target = button.dataset.go;
    button.classList.toggle('is-active', target === activeChapter);
  });
}

function navigateTo(id) {
  const target = document.getElementById(id);
  if (!target) return;

  activeChapter = id;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });

  updateNavigation();
  closeMobileMenu();
}

function closeMobileMenu() {
  document.body.classList.remove('navigation-open');
}

/* ============================================================
   15 — SCROLL PROGRESS AND CHAPTER TRACKING
============================================================ */

function initializeProgress() {
  if (scrollObserver) scrollObserver.disconnect();

  const sections = document.querySelectorAll('.chapter');

  if (!('IntersectionObserver' in window)) return;

  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activeChapter = entry.target.id;
        updateNavigation();
      }
    });
  }, {
    rootMargin: '-35% 0px -45% 0px',
    threshold: 0,
  });

  sections.forEach((section) => scrollObserver.observe(section));
  updateProgressBar();
}

function updateProgressBar() {
  const progress = document.querySelector('.reading-progress-bar');
  if (!progress) return;

  const total = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = total > 0
    ? (window.scrollY / total) * 100
    : 0;

  progress.style.width = `${Math.max(0, Math.min(100, percentage))}%`;
}

window.addEventListener('scroll', () => {
  if (progressFrame !== null) return;

  progressFrame = window.requestAnimationFrame(() => {
    updateProgressBar();
    progressFrame = null;
  });
}, { passive: true });

/* ============================================================
   16 — TARGETED CHAPTER REFRESH
============================================================ */

function refreshChapter(id, renderFunction) {
  const oldChapter = document.getElementById(id);
  if (!oldChapter) return;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = renderFunction();

  const newChapter = wrapper.firstElementChild;
  if (!newChapter) return;

  oldChapter.replaceWith(newChapter);

  if (scrollObserver) {
    scrollObserver.observe(newChapter);
  }

  updateNavigation();
}

/* ============================================================
   17 — INTERACTIVE ARCHITECTURE
============================================================ */

function selectArchitecture(id) {
  if (!architectureZones.some((zone) => zone.id === id)) return;

  selectedArchitecture = id;
  refreshChapter('silicon', architectureChapter);
}

/* ============================================================
   18 — WORKLOAD CALCULATOR
============================================================ */

function calculateWorkload(tokensPerSecondPerUser) {
  const users = DATA.model.concurrency;
  const rate = Number(tokensPerSecondPerUser);
  const aggregateTokens = users * rate;

  // Simplified dense-model estimate:
  // 70.55B parameters × approximately 2 FLOPs per parameter/token.
  const gflopsPerToken = DATA.performance.flopsPerToken;
  const tflops = (aggregateTokens * gflopsPerToken) / 1000;

  return {
    rate,
    users,
    aggregateTokens,
    tflops,
  };
}

function updateWorkload(value) {
  const result = calculateWorkload(value);

  const rateValue = document.querySelector('#token-rate-value');
  const aggregate = document.querySelector('#aggregate-rate');
  const compute = document.querySelector('#compute-estimate');

  if (rateValue) rateValue.textContent = result.rate;
  if (aggregate) aggregate.textContent = result.aggregateTokens.toLocaleString();
  if (compute) compute.textContent = result.tflops.toFixed(2);
}

/* ============================================================
   19 — MEMORY SELECTOR
============================================================ */

function selectMemory(id) {
  const allowed = ['weights', 'kv', 'total'];
  if (!allowed.includes(id)) return;

  selectedMemory = id;
  refreshChapter('memory', memoryChapter);
}

/* ============================================================
   20 — CONFIGURATION SELECTOR
============================================================ */

function selectConfiguration(id) {
  if (!DATA.configurations.some((item) => item.id === id)) return;

  selectedConfiguration = id;
  refreshChapter('machine', machineChapter);
}

/* ============================================================
   21 — VALIDATION CHECKLIST
============================================================ */

function initializeValidationChecklist() {
  const checkboxes = document.querySelectorAll('[data-validation]');
  const counter = document.querySelector('#validation-count');

  function updateCount() {
    const checked = [...checkboxes].filter((item) => item.checked).length;

    if (counter) {
      counter.textContent = `${checked} / ${VALIDATION_ITEMS.length}`;
    }
  }

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', updateCount);
  });

  updateCount();
}

/* ============================================================
   22 — CHIP PRESENTATION
============================================================ */

function openPresentation() {
  const modal = document.querySelector('#presentation-modal');
  if (!modal) return;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closePresentation() {
  const modal = document.querySelector('#presentation-modal');
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

/* ============================================================
   23 — EVENT SYSTEM
============================================================ */

app.addEventListener('click', (event) => {
  const navigation = event.target.closest('[data-go]');

  if (navigation) {
    event.preventDefault();
    navigateTo(navigation.dataset.go);
    return;
  }

  const zone = event.target.closest('[data-zone]');
  if (zone) {
    selectArchitecture(zone.dataset.zone);
    return;
  }

  const memory = event.target.closest('[data-memory]');
  if (memory) {
    selectMemory(memory.dataset.memory);
    return;
  }

  const configuration = event.target.closest('[data-config]');
  if (configuration) {
    selectConfiguration(configuration.dataset.config);
    return;
  }

  const action = event.target.closest('[data-action]');
  if (!action) return;

  switch (action.dataset.action) {
    case 'open-presentation':
      openPresentation();
      break;

    case 'close-presentation':
      closePresentation();
      break;

    case 'menu':
      document.body.classList.toggle('navigation-open');
      break;
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'token-rate') {
    updateWorkload(event.target.value);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePresentation();
    closeMobileMenu();
  }
});

/* ============================================================
   24 — INITIALIZE
============================================================ */

render();

console.info(`
  ----------------------------------------
  427 CHIP — SILICON EXPERIENCE
  VENOM SILICON FOUNDRY
  ----------------------------------------
  Six chapters initialized.
  Product identity loaded.
  Architecture explorer ready.
  AI workload calculator ready.
  HBM memory sizing loaded.
  Four/eight accelerator comparison ready.
  Decode bandwidth study loaded.
  Compute and prefill estimates loaded.
  Engineering roadmap loaded.
  Validation checklist ready.
  Open design decisions listed.
  ----------------------------------------
  STATUS:
  CONCEPTUAL ENGINEERING STUDY
  NOT VALIDATED SILICON
  ----------------------------------------
`);





