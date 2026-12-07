export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  period: string
  badge: string
  accent: string
  codeUrl: string
  liveUrl?: string
  videoUrl?: string
  diagramUrl?: string
  summary: string
  bullets: string[]
  metrics: { value: string; label: string }[]
  architectureNodes: { layer: string; spec: string }[]
  stack: string[]
}

export const flagshipProjects: ProjectItem[] = [
  {
    id: 'servicedock',
    title: 'ServiceDock',
    subtitle: 'Multi-Tenant Backend & AI Catalog Ingestion SaaS',
    period: 'June – July 2026',
    badge: 'Flagship Production SaaS',
    accent: '#f59e0b',
    codeUrl: 'https://github.com/shikhabhadoria/ServiceDock',
    liveUrl: 'https://servicedock.sukuu.live/',
    videoUrl: '/servicedock.mp4',
    summary:
      'Multi-tenant SaaS backend enabling service operators to extract structured service catalogs from images/PDFs via Gemini AI, enforce tenant-isolated PostgreSQL schemas with Prisma, and process idempotent billing webhooks behind Caddy HTTPS on AWS.',
    bullets: [
      'Architected a multi-tenant REST backend in Node.js and PostgreSQL with Prisma, enforcing tenant isolation, idempotent Stripe webhook billing transitions and per-tier rate limits on public catalog routes.',
      'Engineered an AI document-ingestion pipeline that extracts service catalogs from images and PDFs into structured JSON, enforcing Zod schema validation, MIME checks and 10 MB caps before one bulk insert.',
      'Deployed the containerised backend on an AWS EC2 Linux host with RDS PostgreSQL and S3 storage, running a multi-stage Docker image behind Caddy HTTPS with automated Prisma migrations on every release.',
    ],
    metrics: [
      { value: '10 MB + MIME', label: 'Strict Ingestion Guardrail' },
      { value: 'Zod + Gemini', label: 'Structured Catalog Extraction' },
      { value: 'Multi-Tenant', label: 'Isolated Prisma + RDS Schema' },
      { value: 'Zero-Downtime', label: 'Auto Prisma Migrate on Release' },
    ],
    architectureNodes: [
      { layer: 'Edge & TLS Proxy', spec: 'Caddy HTTPS reverse proxy + per-tier rate limiting on public store routes' },
      { layer: 'AI Ingestion Gate', spec: '10 MB cap + MIME check → Gemini structured JSON extraction → Zod schema validation' },
      { layer: 'Tenant & Billing Core', spec: 'Node.js + Express + TypeScript enforcing tenant isolation & idempotent Stripe webhooks' },
      { layer: 'Persistence & Infra', spec: 'AWS EC2 Linux + RDS PostgreSQL (Prisma bulk insert) + S3 storage in multi-stage Docker' },
    ],
    stack: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Gemini API', 'Zod', 'Docker', 'Linux', 'AWS (EC2, RDS, S3)', 'Caddy'],
  },
  {
    id: 'loopin',
    title: 'Loopin',
    subtitle: 'Maintenance Automation & Task Orchestration Backend',
    period: 'Jan – Feb 2026',
    badge: 'Task & Triage Engine',
    accent: '#10b981',
    codeUrl: 'https://github.com/shikhabhadoria/loopin',
    liveUrl: 'https://task-manager-app-eight-sooty.vercel.app/',
    diagramUrl: '/loopin-architecture.svg',
    summary:
      'RESTful maintenance orchestration backend featuring stateless JWT + RBAC middleware, an automated urgency-scoring ticket-triage worker with 3-hour Web Push escalations, and compound-indexed MongoDB audit streams.',
    bullets: [
      'Built a RESTful task-orchestration backend in Node.js, Express and MongoDB, enforcing stateless JWT authentication and role-based access control (RBAC) middleware across creator and technician workflows.',
      'Implemented an automated ticket-triage service and background cron worker that scores repair urgency from maintenance logs and dispatches Web Push alerts every 3 hours until open maintenance jobs close.',
      'Designed compound-indexed MongoDB schemas for low-latency status queries and threaded audit logs, and built a date-ranged streaming CSV export endpoint for supervisor reporting and monthly compliance audits.',
    ],
    metrics: [
      { value: '3-Hour Loop', label: 'Automated Web Push Escalation' },
      { value: 'JWT + RBAC', label: 'Creator & Technician Isolation' },
      { value: 'Compound Index', label: 'Low-Latency MongoDB Queries' },
      { value: 'Streaming CSV', label: 'Compliance & Audit Exports' },
    ],
    architectureNodes: [
      { layer: 'Auth & RBAC Gateway', spec: 'Stateless JWT tokens + role-scoped middleware separating creators & technicians' },
      { layer: 'Ticket-Triage Worker', spec: 'Urgency-scoring service evaluating maintenance logs & 3-hour cron reminders' },
      { layer: 'Real-Time Dispatch', spec: 'Web Push API notification engine firing alerts until open repair jobs close' },
      { layer: 'Audit & Storage Layer', spec: 'Compound-indexed MongoDB schemas + streaming CSV export for compliance audits' },
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Python', 'JWT Auth', 'RBAC', 'Web Push API', 'Cron Workers', 'Docker', 'React 19'],
  },
]


export const additionalProjects = [
  {
    id: 'talemarks',
    title: 'TaleMarks',
    category: 'Interactive Multi-Axis Deck Engine',
    stack: ['Next.js', 'TypeScript', 'Docker', 'Caddy'],
    description:
      'Language-free multi-axis storytelling card deck platform with veiled card backs, deterministic state persistence, and containerized production deployment.',
    codeUrl: 'https://github.com/shikhabhadoria/talemarks',
  },
  {
    id: 'three-tier-todo',
    title: 'Three-Tier Cloud Task Manager',
    category: 'Container Orchestration & DevOps',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker Compose'],
    description:
      'Production-patterned three-tier application demonstrating isolated container networking, multi-stage Docker builds, and automated compose orchestration.',
    codeUrl: 'https://github.com/shikhabhadoria/three-tier-todo-app',
  },
  {
    id: 'hms',
    title: 'Hospital Management System',
    category: 'Healthcare Workflow Backend',
    stack: ['Node.js', 'Express', 'REST API', 'Database Design'],
    description:
      'Clinical administration and patient record management backend covering appointments, departmental routing, and structured medical records.',
    codeUrl: 'https://github.com/shikhabhadoria/HOSPITAL_MANAGEMENT_SYSTEM',
  },
  {
    id: 'amity-papers',
    title: 'Amity Papers Portal',
    category: 'Academic Archive Platform',
    stack: ['JavaScript', 'REST Backend', 'Search Filtering'],
    description:
      'Centralized academic examination archive and resource portal engineered for fast course-code lookup and structured document retrieval.',
    codeUrl: 'https://github.com/shikhabhadoria/Amity-Papers-Portal-Project',
  },
]
