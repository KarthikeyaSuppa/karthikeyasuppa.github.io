export interface ArcNode {
  id: 'cts' | 'local-ai' | 'java' | 'rag' | 'writing';
  title: string;
  shortTitle: string;
  meta: string;
  fullTitle: string;
  badge: string;
  summary: string;
  decision: string;
  links: { label: string; meta: string; href?: string; targetSection?: string }[];
  stack: string[];
  jumpLabel: string;
  jumpTarget: string;
  /** Position on 840x440 SVG drafting stage */
  x: number;
  y: number;
  w: number;
  h: number;
  connectedTo: ArcNode['id'][];
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  tech: string;
  role: string;
  detail: string;
  highlight?: boolean;
}

export interface GringottsScene {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  facts: { label: string; value: string }[];
}

export type FiniScene = GringottsScene;
export type LwmsScene = GringottsScene;

export interface RepoItem {
  id: string;
  title: string;
  repoName: string;
  url: string;
  category: 'ai' | 'java' | 'data';
  spotlight?: boolean;
  kindLabel: string;
  summary: string;
  stack: string[];
  license: string;
}

export interface ArticleItem {
  title: string;
  date: string;
  url: string;
  series: 'vibe' | 'gcp';
}

export const PROFILE = {
  name: 'Karthikeya Suppa',
  roleLine:
    'Software Engineer at Cognizant in Bengaluru. Building enterprise observability, governance pipelines, and local-first AI on the path to Forward Deployed Engineering.',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Open to SWE / FDE roles',
  email: 'karthikeyasuppa01@gmail.com',
  github: 'https://github.com/KarthikeyaSuppa',
  linkedin: 'https://www.linkedin.com/in/karthikeyasuppa/',
  medium: 'https://medium.com/@karthikeyasuppa01',
  resumeMailto:
    'mailto:karthikeyasuppa01@gmail.com?subject=Resume%20Request%20%E2%80%94%20SWE%20%2F%20FDE&body=Hi%20Karthikeya%2C%0A%0APlease%20share%20your%20latest%20resume.%0A',
  proofAnchors: [
    { value: '1.5 YOE', detail: 'Cognizant (CTS) · Banking & Payments' },
    { value: '150+', detail: 'Splunk to Grafana Dashboards Migrated' },
    { value: 'CRC Press', detail: '2025 First-Author Book Chapter' },
  ],
};

export const ARCS: ArcNode[] = [
  {
    id: 'cts',
    title: 'CTS Observability',
    shortTitle: 'CTS Ops',
    meta: '150+ Dashboards · Governance',
    fullTitle: 'Production Observability & LLM Governance',
    badge: 'Enterprise · Cognizant (CTS)',
    summary:
      'Translating legacy Splunk monitoring into cost-tuned Grafana dashboards and building schema-only LLM metadata labeling for sensitive fields without exposing raw records.',
    decision:
      'Zero raw record values leave the boundary—Claude Sonnet 4.5 classifies PHI, PCI, and NPI strictly from schema context before human reviewer export.',
    links: [
      { label: 'Splunk → Grafana Migration', meta: '150+ dashboards, alerts & reports', targetSection: 'experience' },
      { label: '6-Format Metadata Platform', meta: 'JSON · XML · XLSX · Parquet · CSV · HTML', targetSection: 'experience' },
    ],
    stack: ['Splunk SPL', 'Grafana', 'SQL', 'Claude Sonnet 4.5', 'REST APIs', 'UAT'],
    jumpLabel: 'View Production Experience',
    jumpTarget: 'experience',
    x: 24,
    y: 52,
    w: 230,
    h: 92,
    connectedTo: ['local-ai', 'java'],
  },
  {
    id: 'local-ai',
    title: 'Local-First AI',
    shortTitle: 'Local-First AI',
    meta: 'Quillnight · MilkyShell',
    fullTitle: 'Local-First AI Workspaces',
    badge: 'Active Arc · 3 Projects',
    summary:
      'Offline-capable tools where data stays on the user machine, pairing hybrid FTS5/vector search, encrypted bundles, and explicit human diff review before AI edits apply.',
    decision:
      'Treat the model as a proposal engine with reversible diffs and tiered guardrails—never silent mutation of user files or OS state.',
    links: [
      { label: 'Quillnight (viewquill)', meta: 'Public flagship', targetSection: 'quillnight' },
      { label: 'MilkyShell (v3.1.1)', meta: 'Private · sanitized architecture preview', targetSection: 'milkyshell' },
      { label: 'Fini (Product Prototype)', meta: 'AI-assisted concept · 5 blurred scenes', targetSection: 'fini' },
    ],
    stack: ['React 19', 'TypeScript', 'FastAPI', 'SQLite FTS5', 'Tauri v2', 'Rust', 'Ollama'],
    jumpLabel: 'Jump to Quillnight Cut',
    jumpTarget: 'quillnight',
    x: 305,
    y: 174,
    w: 230,
    h: 92,
    connectedTo: ['cts', 'java', 'rag', 'writing'],
  },
  {
    id: 'java',
    title: 'Enterprise Java',
    shortTitle: 'Enterprise Java',
    meta: 'Gringotts · LWMS (SwiftStore)',
    fullTitle: 'Enterprise Java & Transactional Systems',
    badge: 'Backend · Spring Boot & MySQL',
    summary:
      'Multi-role RBAC platforms, stateless HS256 JWT APIs, multi-account card lifecycles, and atomic fund-transfer services backed by clean layered Spring Boot architectures.',
    decision:
      'Separate DTOs, transactional service boundaries, and repository contracts so authentication and ledger logic stay testable with JUnit & Mockito.',
    links: [
      { label: 'Gringotts Digital Banking', meta: 'Private · 4 sanitized UI scenes', targetSection: 'gringotts' },
      { label: 'LWMS (SwiftStore)', meta: 'Public · 8 live UI scenes & 23 in repo', targetSection: 'lwms' },
    ],
    stack: ['Java 21', 'Spring Boot 4', 'Spring Security', 'HS256 JWT', 'JPA / MySQL', 'JUnit & Mockito'],
    jumpLabel: 'Jump to Gringotts Cut',
    jumpTarget: 'gringotts',
    x: 24,
    y: 296,
    w: 230,
    h: 92,
    connectedTo: ['cts', 'local-ai'],
  },
  {
    id: 'rag',
    title: 'RAG & Agents',
    shortTitle: 'RAG & Agents',
    meta: 'VIBE · Math_agent · ATLAS',
    fullTitle: 'Retrieval, Routing & Structured LLM Evaluation',
    badge: 'Applied AI · 3 Public Repos',
    summary:
      'Hybrid retrieval pipelines combining ColBERT-XM embeddings, Pinecone vector routing, Tavily web fallback guardrails, and structured JSON candidate evaluation.',
    decision:
      'Route queries by measured similarity thresholds rather than blindly dumping web search or ungrounded prompts into an LLM context window.',
    links: [
      { label: 'VIBE — RAG Storytelling', meta: 'Basis of CRC Press 2025 chapter', targetSection: 'archive' },
      { label: 'Math_agent & ATLAS', meta: 'Routing & Groq JSON evaluation', targetSection: 'archive' },
    ],
    stack: ['Python', 'FastAPI', 'ColBERT-XM', 'Pinecone', 'MongoDB', 'NetworkX', 'Groq'],
    jumpLabel: 'Jump to Systems Archive',
    jumpTarget: 'archive',
    x: 586,
    y: 52,
    w: 230,
    h: 92,
    connectedTo: ['local-ai', 'writing'],
  },
  {
    id: 'writing',
    title: 'Research & Writing',
    shortTitle: 'Writing',
    meta: 'CRC Press · 11 Articles',
    fullTitle: 'Published Research & Technical Writing',
    badge: 'Communication · FDE Discipline',
    summary:
      'Turning complex architectures into clear decisions stakeholders and developers can read—spanning a peer-reviewed CRC Press chapter and 11 published Medium walkthroughs.',
    decision:
      'Document architecture trade-offs as you build (BERT vs. ColBERT, schema design, multimodal RAG) so every project explains why, not just what.',
    links: [
      { label: 'CRC Press / Taylor & Francis', meta: 'First author · 2025', targetSection: 'credentials' },
      { label: 'Medium @karthikeyasuppa01', meta: '6 VIBE + 5 Vertex AI articles', targetSection: 'credentials' },
    ],
    stack: ['Technical Docs', 'System Design', 'RAG Architecture', 'Vertex AI', 'Prompt Design'],
    jumpLabel: 'Browse Publication & Articles',
    jumpTarget: 'credentials',
    x: 586,
    y: 296,
    w: 230,
    h: 92,
    connectedTo: ['local-ai', 'rag'],
  },
];

export const EXPERIENCE = [
  {
    id: 'observability',
    title: 'Observability Migration: 150+ Splunk Dashboards to Grafana',
    body: 'Contributed to migrating and rebuilding 150+ dashboards, alerts, and reports from Splunk to Grafana for a payments-technology engagement. Analyzed legacy SPL queries, adapted query logic to satisfy query-cost standards, configured dashboard variables, thresholds, and conditional formatting, and validated outputs with UAT stakeholders.',
    tags: ['Splunk SPL', 'Grafana', 'SQL', 'Query-Cost Tuning', 'UAT Validation'],
  },
  {
    id: 'governance',
    title: 'Schema-Only LLM Metadata Governance Across 6 File Formats',
    body: 'Built backend and frontend components extracting column-level metadata across JSON, XML, XLSX, Parquet, CSV, and HTML. Integrated Claude Sonnet 4.5 using schema and column context only—zero raw record values sent to the model—to generate column/dataset descriptions and label PHI, PCI, and NPI fields for human review and export.',
    tags: ['Claude Sonnet 4.5', 'Data Governance', 'PHI / PCI / NPI', 'REST APIs', 'Full-Stack'],
  },
];

export const QUILLNIGHT_LAYERS: ArchitectureLayer[] = [
  {
    id: 'canvas',
    title: 'React Flow Canvas + Diff Review UI',
    tech: 'React 19 · TypeScript · Zustand',
    role: 'Human-in-the-loop surface',
    detail: 'Node-based story canvas and character relationship graph designed for dyslexic writers. AI suggestions render as explicit line-by-line diffs writers approve or reject before touching saved text.',
  },
  {
    id: 'api',
    title: 'FastAPI Orchestrator + SSE Streaming',
    tech: 'Python · Pydantic · LiteLLM',
    role: 'Local & cloud provider bridge',
    detail: 'Streams scene continuations and continuity checks over Server-Sent Events across local Ollama models and cloud Groq endpoints behind a unified LiteLLM interface.',
  },
  {
    id: 'retrieval',
    title: 'Hybrid Retrieval Engine',
    tech: 'SQLite FTS5 + sqlite-vec',
    role: 'Sub-second local recall',
    detail: 'Combines exact keyword ranking (FTS5) with local vector similarity (sqlite-vec) so character facts, lore notes, and earlier scenes ground every LLM prompt without external vector databases.',
    highlight: true,
  },
  {
    id: 'storage',
    title: '29-Table Local Store + Sync',
    tech: 'SQLAlchemy · Alembic · LAN / Firebase',
    role: 'Versioned schema & sync',
    detail: 'Migration-managed relational schema separating scenes, beats, timelines, revisions, and metadata—paired with optional LAN and Firebase Notes synchronization.',
  },
  {
    id: 'bundle',
    title: 'Portable Encrypted Archive',
    tech: '.quillproj (AES-256-GCM + Argon2id)',
    role: 'Zero-trust portability',
    detail: 'Packages entire writing projects with authenticated encryption and memory-hard key derivation plus multi-format exports (PDF, DOCX, Markdown, Fountain).',
  },
];

export const GRINGOTTS_SCENES: GringottsScene[] = [
  {
    id: 'dashboard',
    label: 'Account Summary',
    title: 'Welcome, Harry — Dashboard Overview',
    caption: 'Real UI capture using synthetic Harry Potter demo data. Masked card status, account overview, and floating navigation dock synced with MySQL.',
    image: '/images/gringotts-dashboard.png',
    alt: 'Gringotts digital banking account summary screen showing synthetic demo account details in a warm frosted glass card',
    facts: [
      { label: 'Demo Account', value: '8451 3505 6688' },
      { label: 'Auth', value: 'Stateless HS256 JWT' },
      { label: 'Verification', value: '28 REST checks passed' },
    ],
  },
  {
    id: 'transfer',
    label: 'Fund Transfers',
    title: 'Transactional Money Transfer',
    caption: 'Atomic debit/credit fund transfers between accounts with beneficiary limit checks and instant balance updates.',
    image: '/images/gringotts-transfer.png',
    alt: 'Gringotts money transfer screen showing available synthetic demo balance and recipient account input',
    facts: [
      { label: 'Demo Balance', value: '$42,250.00' },
      { label: 'Guards', value: 'Beneficiary limits' },
      { label: 'Unit Tests', value: 'JUnit + Mockito' },
    ],
  },
  {
    id: 'cards',
    label: 'Debit & Credit Cards',
    title: 'Card Lifecycle & Daily Limits',
    caption: 'Interactive debit/credit card switcher with PIN reset controls, daily spending limit updates, and instant settings persistence.',
    image: '/images/gringotts-cards.png',
    alt: 'Gringotts debit card settings screen displaying a dark card preview and daily transaction limit control',
    facts: [
      { label: 'Card Modes', value: 'DEBIT / CREDIT' },
      { label: 'Controls', value: 'PIN & Daily Limit' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 4' },
    ],
  },
  {
    id: 'transactions',
    label: 'Transactions & CSV',
    title: 'Filterable Ledger & Statement Export',
    caption: 'Paginated transaction history with date-range, flow, and type filters alongside one-click CSV statement export.',
    image: '/images/gringotts-transactions.png',
    alt: 'Gringotts transaction history table showing date filters, transaction tags, and CSV export button',
    facts: [
      { label: 'Filtering', value: 'Date · Flow · Type' },
      { label: 'Export', value: 'CSV Statements' },
      { label: 'Database', value: 'JPA / Hibernate · MySQL' },
    ],
  },
];

export const FINI_SCENES: FiniScene[] = [
  {
    id: 'hub',
    label: 'Game Hub',
    title: 'Walkable 2D Finance Hub',
    caption: 'Turns everyday money tracking into a tactile station room—walk to Add, Fini AI, History, Vault, or Settings with a virtual joystick and quick bottom dock.',
    image: '/images/fini-home.jpg',
    alt: 'Fini app walkable 2D hub screen with Stations for Add, Fini AI, History, Vault, and Settings, with net balance blurred',
    facts: [
      { label: 'Concept', value: 'Game-like station navigation' },
      { label: 'Privacy', value: 'Net balance redacted' },
      { label: 'Role', value: 'Product direction & AI prototype' },
    ],
  },
  {
    id: 'chat',
    label: 'AI Assistant',
    title: 'Local-Only Conversational UX',
    caption: 'Natural-language chat prompt interface for spending questions, budgets, subscriptions, and incomplete-transaction review with zero cloud inference.',
    image: '/images/fini-chat.jpg',
    alt: 'Fini AI on-device chat screen with quick prompt pills for monthly spending, budgets, and subscriptions',
    facts: [
      { label: 'Mode', value: 'On-device · no cloud API' },
      { label: 'Quick Actions', value: 'Budgets · Subscriptions · Review' },
      { label: 'Data Boundary', value: 'Stays on phone' },
    ],
  },
  {
    id: 'transactions',
    label: 'SMS Queue',
    title: 'Auto-Parsed Review Queue',
    caption: 'Filterable transaction ledger surfacing incomplete entries so users verify categories and descriptions before trusting analytics.',
    image: '/images/fini-transactions.jpg',
    alt: 'Fini transactions review queue with All, Debits, Credits, and Unverified filters and redacted bank details and amounts',
    facts: [
      { label: 'Filters', value: 'All · Debits · Credits · Unverified' },
      { label: 'Workflow', value: 'Human-in-the-loop review' },
      { label: 'Privacy', value: 'Bank IDs & amounts blurred' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Monthly Snapshot & Insights',
    caption: 'Surfaces net position, weekly pacing, savings streaks, and plain-language insight cards across Today, Week, Month, and 3-Month windows.',
    image: '/images/fini-analytics.jpg',
    alt: 'Fini analytics overview screen with redacted net capital, income, expenses, and weekly spend values',
    facts: [
      { label: 'Views', value: 'Overview · Charts · Reports' },
      { label: 'Windows', value: 'Today to Financial Year' },
      { label: 'Privacy', value: 'All rupee totals blurred' },
    ],
  },
  {
    id: 'vault',
    label: 'Vault',
    title: 'Encrypted Local Credential Vault',
    caption: 'Dedicated vault locked behind its own password separate from the app PIN, keeping sensitive credentials and notes inside the device boundary.',
    image: '/images/fini-vault.jpg',
    alt: 'Fini encrypted password vault setup screen explaining separate vault password protection',
    facts: [
      { label: 'Protection', value: 'Separate vault password' },
      { label: 'Storage', value: 'Local encrypted database' },
      { label: 'Scope', value: 'Zero external sync' },
    ],
  },
];

export const LWMS_SCENES: LwmsScene[] = [
  {
    id: 'login',
    label: 'Login',
    title: 'SwiftStore Authentication Portal',
    caption: 'Spring Security form-login gateway with BCrypt hashing, role-scoped redirects, and illustrated parcel-logistics theming.',
    image: '/images/lwms-login.png',
    alt: 'LWMS SwiftStore login page showing parcel and luggage illustration behind a white sign-in card',
    facts: [
      { label: 'Security', value: 'Spring Security + BCrypt' },
      { label: 'Roles Seeded', value: '6 RBAC roles' },
      { label: 'Demo Seed', value: 'admin123 / manager123' },
    ],
  },
  {
    id: 'dashboard',
    label: 'Operations Hub',
    title: 'Warehouse Operations Dashboard',
    caption: 'Role-aware command hub linking Inventory, Shipments, Equipment, Locations, Categories, and Suppliers modules.',
    image: '/images/lwms-dashboard.png',
    alt: 'LWMS Cardboard Co. warehouse operations dashboard with six module cards',
    facts: [
      { label: 'Modules', value: '6 Ops + 2 Maintenance' },
      { label: 'Architecture', value: '10 REST controllers' },
      { label: 'Layering', value: '26 DTOs · 11 Services' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports & KPIs',
    title: 'Operational Reports & Analytics',
    caption: 'Aggregates seeded warehouse data into live KPIs (8 SKUs, 6 shipments, 6 equipment assets, $38,979 inventory value) and status donut distribution.',
    image: '/images/lwms-reports.png',
    alt: 'LWMS reports and analytics screen displaying KPI cards and a 38 percent low-stock donut chart',
    facts: [
      { label: 'Seeded Value', value: '$38,979 (synthetic)' },
      { label: 'Low Stock Alert', value: '38% (3 of 8 SKUs)' },
      { label: 'Access', value: 'Admin · Manager · Controller' },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    title: 'Product Inventory CRUD Table',
    caption: 'Full 1920px table backed by Spring Data JPA displaying all 8 SKUs, min/max thresholds, unit prices, and optimal vs. low-stock badges with zero clipping.',
    image: '/images/lwms-inventory.png',
    alt: 'LWMS product inventory table populated with industrial sensor, PLC module, and packaging SKUs',
    facts: [
      { label: 'Live Rows', value: '8 synthetic SKUs' },
      { label: 'Status Logic', value: 'Optimal vs. Low Stock' },
      { label: 'Persistence', value: 'JPA / MySQL 8+' },
    ],
  },
  {
    id: 'add-item',
    label: 'Add Item',
    title: 'Add New Inventory Modal',
    caption: 'Modal creation workflow with live category, storage location, and supplier lookups posting directly to the REST controller with DTO validation.',
    image: '/images/lwms-add-item.png',
    alt: 'LWMS Add New Item modal dialog over the inventory grid',
    facts: [
      { label: 'Endpoint', value: 'POST /inventory/api' },
      { label: 'Lookups', value: 'Category · Location · Supplier' },
      { label: 'Validation', value: 'Spring DTO contract' },
    ],
  },
  {
    id: 'edit-row',
    label: 'Edit / Delete',
    title: 'Inline Modify, Save & Delete',
    caption: 'In-place row editing turns SKU cells into live inputs with one-click Save (PATCH) and Delete actions right inside the table.',
    image: '/images/lwms-edit-row.png',
    alt: 'LWMS inline edit row on SKU-1002 with save and delete action buttons',
    facts: [
      { label: 'Update', value: 'PATCH /inventory/api/{id}' },
      { label: 'Delete', value: 'DELETE /inventory/api/{id}' },
      { label: 'UX Pattern', value: 'Inline CRUD controls' },
    ],
  },
  {
    id: 'shipments',
    label: 'Shipments',
    title: 'Inbound & Outbound Shipments',
    caption: 'Tracks shipment numbers, direction (Inbound/Outbound), suppliers, origins, destinations, statuses, and delivery timestamps.',
    image: '/images/lwms-shipments.png',
    alt: 'LWMS shipments table listing inbound and outbound freight records',
    facts: [
      { label: 'Live Rows', value: '6 shipments' },
      { label: 'Statuses', value: 'Planned · Transit · Delivered' },
      { label: 'Suppliers', value: '4 linked vendors' },
    ],
  },
  {
    id: 'roles',
    label: 'Roles & RBAC',
    title: 'Role Management (6 RBAC Roles)',
    caption: 'Inside Settings → Roles, admins inspect and edit permission JSON across Admin, Manager, Supervisor, Inventory Controller, Operator, and Viewer.',
    image: '/images/lwms-roles.png',
    alt: 'LWMS Role Management tab displaying Admin, Manager, Supervisor, and Inventory Controller roles with permissions JSON',
    facts: [
      { label: 'Roles', value: '6 seeded RBAC roles' },
      { label: 'Guard', value: 'Spring Security routes' },
      { label: 'Scope', value: 'JSON permission matrix' },
    ],
  },
];

export const MILKYSHELL_LAYERS: ArchitectureLayer[] = [
  {
    id: 'overlay',
    title: 'Overlay Shell UI',
    tech: 'React 19 · TypeScript · Frosted Dock',
    role: 'Ambient desktop surface',
    detail: 'Always-available floating workspace organizing sticky notes, mini apps, quick timers, and conversational AI controls without stealing focus.',
  },
  {
    id: 'bridge',
    title: 'Desktop Bridge',
    tech: 'Tauri v2 · Rust (Win32 / WinRT / WASAPI)',
    role: 'Native Windows integration',
    detail: 'Lightweight Rust runtime handling window chrome, OS-level shortcuts, audio capture via WASAPI, and typed IPC commands.',
  },
  {
    id: 'guardrails',
    title: 'Safety Guardrails',
    tech: '3-Tier Execution Approval',
    role: 'Bounded agent authority',
    detail: 'Separates read-only queries, reversible workspace updates, and OS-mutating commands behind explicit confirmation tiers before execution.',
    highlight: true,
  },
  {
    id: 'memory',
    title: 'Local Memory',
    tech: 'SQLite WAL + FTS5 Search Index',
    role: 'Fast local persistence',
    detail: 'Write-ahead logged SQLite storage with full-text search across notes, logs, and assistant history—kept strictly on device.',
  },
  {
    id: 'inference',
    title: 'Hybrid Inference',
    tech: 'Local Ollama ↔ Cloud Groq',
    role: 'Latency & privacy routing',
    detail: 'Uses local models for private routine commands and falls back to Groq cloud inference only when explicitly configured.',
  },
];

export const REPOS: RepoItem[] = [
  {
    id: 'vibe',
    title: 'VIBE — RAG Storytelling',
    repoName: 'VIBE',
    url: 'https://github.com/KarthikeyaSuppa/VIBE',
    category: 'ai',
    spotlight: true,
    kindLabel: 'Pinned · CRC Basis',
    summary:
      'Interactive narrative builder pairing ColBERT-XM retrieval, Pinecone and MongoDB storage (~940 entities), NetworkX character graphs, and Groq LLaMA 3.3 70B generation. Basis of my 2025 CRC Press chapter.',
    stack: ['FastAPI', 'React 18', 'ColBERT-XM', 'Pinecone', 'MongoDB', 'NetworkX'],
    license: 'MIT',
  },
  {
    id: 'lwms',
    title: 'LWMS (SwiftStore)',
    repoName: 'lwms',
    url: 'https://github.com/KarthikeyaSuppa/lwms',
    category: 'java',
    spotlight: true,
    kindLabel: 'Pinned · Enterprise',
    summary:
      'Logistics & warehouse management system with 6-role Spring Security RBAC, 10 REST controllers, 26 DTOs, 11 services, 9 repositories, JPA/MySQL entities, and Thymeleaf views for inventory, shipments, and maintenance.',
    stack: ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'MySQL', 'Thymeleaf'],
    license: 'MIT',
  },
  {
    id: 'atlas',
    title: 'ATLAS — Resume Evaluation',
    repoName: 'ATLAS',
    url: 'https://github.com/KarthikeyaSuppa/ATLAS',
    category: 'ai',
    spotlight: true,
    kindLabel: 'Flagship · LLM',
    summary:
      'AI resume screening and candidate ranking workspace evolving from FastText + keyword matching to structured Groq LLaMA 3.3 70B JSON scoring with weighted rubrics and HTML report exports.',
    stack: ['Python', 'Streamlit', 'Groq LLM', 'PyPDF2', 'FastText'],
    license: 'MIT',
  },
  {
    id: 'math-agent',
    title: 'Math_agent — Hybrid RAG',
    repoName: 'Math_agent',
    url: 'https://github.com/KarthikeyaSuppa/Math_agent',
    category: 'ai',
    spotlight: true,
    kindLabel: 'Flagship · Routing',
    summary:
      'Mathematics knowledge assistant routing queries by cosine similarity between a Pinecone PDF vector store (all-MiniLM-L6-v2) and domain-restricted Tavily web search with input/context/output guardrails.',
    stack: ['Python', 'Streamlit', 'Pinecone', 'HuggingFace', 'Tavily', 'Groq'],
    license: 'MIT',
  },
  {
    id: 'viewquill-row',
    title: 'Quillnight (viewquill)',
    repoName: 'viewquill',
    url: 'https://github.com/KarthikeyaSuppa/viewquill',
    category: 'ai',
    spotlight: false,
    kindLabel: 'Pinned · Local-First',
    summary: 'Offline-first AI writing & storyboarding studio with FTS5 + sqlite-vec retrieval, diff review, and AES-256-GCM bundles.',
    stack: ['React 19', 'FastAPI', 'SQLite FTS5'],
    license: 'All Rights Reserved',
  },
  {
    id: 'fini-row',
    title: 'Fini (Product Prototype)',
    repoName: 'fini',
    url: 'https://github.com/KarthikeyaSuppa/fini',
    category: 'ai',
    spotlight: false,
    kindLabel: 'AI-Assisted Prototype',
    summary: 'Local-only personal finance app concept for India featuring a walkable 2D hub, SMS review UX, on-device chat, and encrypted vault (product direction & AI-guided prototyping).',
    stack: ['Product Design', 'AI-Assisted', 'Local-Only UX'],
    license: 'All Rights Reserved',
  },
  {
    id: 'aicte',
    title: 'AICTE-Internship',
    repoName: 'AICTE-Internship',
    url: 'https://github.com/KarthikeyaSuppa/AICTE-Internship',
    category: 'ai',
    kindLabel: 'NLP · Internship',
    summary: 'Streamlit resume screening apps comparing TF-IDF vectorization and Gensim FastText embeddings with cosine ranking.',
    stack: ['Python', 'scikit-learn', 'Gensim'],
    license: 'MIT',
  },
  {
    id: 'quantium',
    title: 'Quantium-Proj',
    repoName: 'Quantium-Proj',
    url: 'https://github.com/KarthikeyaSuppa/Quantium-Proj',
    category: 'data',
    kindLabel: 'Job Simulation',
    summary: 'Forage retail analytics deliverables: 264k chip transactions, Welch t-test, Apriori affinity, and store trial uplift testing.',
    stack: ['Pandas', 'SciPy', 'Apriori'],
    license: 'MIT',
  },
  {
    id: 'ba',
    title: 'British-Airways-proj',
    repoName: 'British-Airways-proj',
    url: 'https://github.com/KarthikeyaSuppa/British-Airways-proj',
    category: 'data',
    kindLabel: 'Job Simulation',
    summary: 'Forage data science simulation analyzing Skytrax review drivers and booking prediction (~0.852 precision).',
    stack: ['Review Analysis', 'Predictive Modeling'],
    license: 'MIT',
  },
  {
    id: 'commbank',
    title: 'CommonWealth-Bank-proj',
    repoName: 'CommonWealth-Bank-proj',
    url: 'https://github.com/KarthikeyaSuppa/CommonWealth-Bank-proj',
    category: 'data',
    kindLabel: 'Job Simulation',
    summary: 'Forage simulation deliverables: 10,000-row masked customer schema and social-media engagement strategy proposals.',
    stack: ['Data Masking', 'Analytics'],
    license: 'MIT',
  },
  {
    id: 'pizza',
    title: 'My-Mini-Project',
    repoName: 'My-Mini-Project',
    url: 'https://github.com/KarthikeyaSuppa/My-Mini-Project',
    category: 'data',
    kindLabel: 'Academic ML',
    summary: 'Pizza sales forecasting across 48,620+ order rows using RandomForestRegressor (R² = 0.884 on 25% held-out split).',
    stack: ['Jupyter', 'Pandas', 'scikit-learn'],
    license: 'MIT',
  },
  {
    id: 'appsec',
    title: 'insternship01',
    repoName: 'insternship01',
    url: 'https://github.com/KarthikeyaSuppa/insternship01',
    category: 'data',
    kindLabel: 'AppSec Labs',
    summary: 'Web security labs covering PortSwigger XSS testing and HTTP credential transport reporting.',
    stack: ['Web Security', 'XSS', 'OWASP'],
    license: 'MIT',
  },
];

export const PUBLICATION = {
  title:
    'Dynamic narrative generation: Integrating retrieval-augmented generation with large language models for enhanced storytelling systems',
  meta: 'First author · Multi-Disciplinary Research and Sustainable Development (1st ed.), CRC Press / Taylor & Francis, 2025. Presented March 2025.',
  doi: '10.1201/9781003675242-31',
  url: 'https://www.taylorfrancis.com/chapters/edit/10.1201/9781003675242-31/dynamic-narrative-generation-integrating-retrieval-augmented-generation-large-language-models-enhanced-storytelling-systems-suppa-karthikeya-byathala-teja-gudiboina-karthik-bharath-nandan-vadla-haindavi-ponguvala-gebreyes-gebeyehu-geleta',
};

export const ARTICLES: ArticleItem[] = [
  {
    title: 'Prompt Engineering For Storytelling: From Chaos to Characters Building',
    date: 'May 24, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/prompt-engineering-for-storytelling-from-chaos-to-characters-building-6550cd35ee7d',
    series: 'vibe',
  },
  {
    title: 'Story Telling with AI Spell: How AI Turns Words into Worlds',
    date: 'Apr 29, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/once-upon-an-ai-spell-how-ai-turns-words-into-worlds-c3ce4c2e4a02',
    series: 'vibe',
  },
  {
    title: 'Crafting Tales with AI: Building a Story Generator Using RAG',
    date: 'Apr 29, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/crafting-tales-with-ai-building-a-story-generator-using-rag-6aab06ba36fc',
    series: 'vibe',
  },
  {
    title: 'Powering Semantic Search: Generating and Storing Vector Embeddings with ColBERT and Pinecone',
    date: 'Apr 28, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/powering-semantic-search-generating-and-storing-vector-embeddings-with-colbert-and-pinecone-6d9c048a78d5',
    series: 'vibe',
  },
  {
    title: 'BERT vs. ColBERT: Why I Chose ColBERT for Scalable Semantic Search',
    date: 'Apr 28, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/bert-vs-colbert-why-i-chose-colbert-for-scalable-semantic-search-a6b261b18feb',
    series: 'vibe',
  },
  {
    title: 'Building a Narrative Foundation: Setting Up MongoDB for an AI Story Generator',
    date: 'Apr 28, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/building-a-narrative-foundation-setting-up-mongodb-for-an-ai-story-generator-ed5337f2fe03',
    series: 'vibe',
  },
  {
    title: 'Explore Generative AI with the Gemini API in Vertex AI: From Basics to the Challenges',
    date: 'May 13, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/explore-generative-ai-with-the-gemini-api-in-vertex-ai-from-basics-to-the-challenges-362d670b20fd',
    series: 'gcp',
  },
  {
    title: 'Develop GenAI Apps with Gemini and Streamlit: A Fun Challenge Lab Adventure',
    date: 'May 13, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/develop-genai-apps-with-gemini-and-streamlit-a-fun-challenge-lab-adventure-7ad308e2db16',
    series: 'gcp',
  },
  {
    title: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG',
    date: 'May 1, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/inspect-rich-documents-with-gemini-multimodality-and-multimodal-rag-my-journey-b0bd43190dc9',
    series: 'gcp',
  },
  {
    title: 'Build Real World AI Applications with Gemini and Imagen (Gen AI Exchange Program)',
    date: 'Apr 26, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/build-real-world-ai-applications-with-gemini-and-imagen-gen-ai-exchange-program-e65bdb32468d',
    series: 'gcp',
  },
  {
    title: 'Prompt Design in Vertex AI (Gen AI Exchange Program)',
    date: 'Apr 25, 2025',
    url: 'https://medium.com/@karthikeyasuppa01/from-pixels-to-poetry-my-journey-earning-the-prompt-design-in-vertex-ai-skill-badge-fb2a739bc00d',
    series: 'gcp',
  },
];

export const STACK_GROUPS = [
  {
    title: 'Languages & Data',
    items: 'Java 21 · Python 3 · TypeScript · JavaScript · SQL / PL/SQL · Rust (Tauri)',
  },
  {
    title: 'Backend & Storage',
    items: 'Spring Boot 3.5 / 4 · Spring Security · JPA / Hibernate · FastAPI · SQLAlchemy · Alembic · MySQL · SQLite (FTS5 / sqlite-vec) · MongoDB',
  },
  {
    title: 'Frontend & Observability',
    items: 'React 18 / 19 · Vite · Tailwind CSS · React Flow · Anime.js v4 · Splunk (SPL) · Grafana · Thymeleaf',
  },
  {
    title: 'Applied AI & Testing',
    items: 'Ollama · Claude API · LiteLLM SSE · Groq · Pinecone · ColBERT-XM · Schema-only PHI/PCI/NPI labeling · JUnit & Mockito · pytest',
  },
];

export const CERTS = [
  { label: 'Google Gen AI Academy — Completion Certificate (Hack2Skill x Google, May 2025)', id: '2025H2S04GENAI-A01609' },
  { label: 'Microsoft Asia AI Odyssey Challenge (Jun 2024)' },
  { label: 'Develop Generative AI solutions with Azure OpenAI Service — Microsoft (Apr 2024)' },
  { label: 'Project Management Fundamentals — IBM (Jul 2024)', id: 'ILB-DNRVRVRGKDNQPQ9X' },
  {
    label: 'Forage Job Simulations: BCG X GenAI (Aug 2024)',
    url: 'https://www.theforage.com/completion-certificates/BCG%20/gabev3vXhuACr48eb_BCG_j4DXQ4rDxHfyibynk_1724179533402_completion_certificate.pdf',
  },
  {
    label: 'Forage Job Simulations: CommBank Data Science (Apr 2024)',
    url: 'https://www.theforage.com/completion-certificates/Commonwealth%20Bank/smwfytX3mcLboA9bf_Commonwealth%20Bank_j4DXQ4rDxHfyibynk_1712757707093_completion_certificate.pdf',
  },
  {
    label: 'Forage Job Simulations: British Airways (Mar 2024) & Quantium (Mar 2024)',
    url: 'https://www.theforage.com/completion-certificates/British%20Airways/NjynCWzGSaWXQCxSX_British%20Airways_j4DXQ4rDxHfyibynk_1711569449488_completion_certificate.pdf',
  },
];
