export interface SkillGroup {
  id: string
  category: string
  code: string
  accent: string
  description: string
  items: {
    name: string
    tier: 'core' | 'production'
    context: string
    linkedIds: string[]
  }[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend-apis',
    category: 'Backend & APIs',
    code: 'SYS-01',
    accent: '#f59e0b',
    description: 'High-throughput REST architectures, stateless auth middleware, webhook idempotency, and scheduled background workers.',
    items: [
      { name: 'Node.js', tier: 'core', context: 'Multi-tenant SaaS & ERP APIs at Alan Core, ServiceDock & Loopin', linkedIds: ['alan-core', 'servicedock', 'loopin'] },
      { name: 'Express', tier: 'core', context: 'REST routing, rate-limiting & RBAC middleware pipelines', linkedIds: ['servicedock', 'loopin'] },
      { name: 'Django REST Framework', tier: 'production', context: 'Python REST API serialization & schema-driven endpoints', linkedIds: ['delasso-clothing'] },
      { name: 'REST API Design', tier: 'core', context: 'Paginated faceted search, idempotent mutations & rollup endpoints', linkedIds: ['alan-core', 'delasso-clothing', 'servicedock', 'loopin'] },
      { name: 'JWT Auth & RBAC', tier: 'core', context: 'Stateless token rotation & role-scoped access control', linkedIds: ['servicedock', 'loopin'] },
      { name: 'Webhooks', tier: 'core', context: 'Idempotent Stripe billing transitions & storefront session capture', linkedIds: ['delasso-clothing', 'servicedock'] },
      { name: 'Cron', tier: 'production', context: '3-hour ticket triage & Web Push escalation schedulers', linkedIds: ['loopin'] },
    ],
  },
  {
    id: 'ai-data-pipelines',
    category: 'AI & Data Pipelines',
    code: 'SYS-02',
    accent: '#10b981',
    description: 'Structured LLM document extraction, strict runtime schema validation, distributed Beam transforms, and ACID batch ETL.',
    items: [
      { name: 'Applied AI Pipelines', tier: 'core', context: 'Invoice & catalog extraction + automated SKU attribute tagging', linkedIds: ['alan-core', 'delasso-clothing', 'servicedock'] },
      { name: 'Apache Beam', tier: 'core', context: 'Upstream contributor: Python SDK LocalFileSystem globs & YAML AssignTimestamps', linkedIds: ['oss-apache'] },
      { name: 'Gemini API', tier: 'core', context: 'Multimodal PDF/image-to-JSON service catalog extraction engine', linkedIds: ['servicedock', 'alan-core'] },
      { name: 'Structured Inference', tier: 'core', context: 'Deterministic JSON extraction with zero hallucinated schema keys', linkedIds: ['alan-core', 'servicedock'] },
      { name: 'Zod Validation', tier: 'core', context: 'Server-side schema enforcement, MIME checks & 10 MB payload gates', linkedIds: ['servicedock', 'alan-core'] },
      { name: 'ETL', tier: 'core', context: 'CSV/XLSX normalisation & single-transaction ACID batch upserts', linkedIds: ['delasso-clothing', 'alan-core'] },
    ],
  },
  {
    id: 'cloud-devops-db',
    category: 'Cloud, DevOps & DB',
    code: 'SYS-03',
    accent: '#fb923c',
    description: 'Transactional relational & document schemas, composite indexing, multi-stage Docker deployments, and AWS cloud infrastructure.',
    items: [
      { name: 'AWS (EC2, RDS, S3)', tier: 'core', context: 'Production Linux compute, managed PostgreSQL & object storage', linkedIds: ['servicedock'] },
      { name: 'Docker', tier: 'core', context: 'Multi-stage container builds & reproducible compose stacks', linkedIds: ['servicedock', 'loopin'] },
      { name: 'Linux', tier: 'core', context: 'POSIX systems programming, procfs & production server administration', linkedIds: ['oss-apache', 'servicedock'] },
      { name: 'PostgreSQL', tier: 'core', context: 'Double-entry ERP ledgers, composite B-tree indexes & GROUP BY ROLLUP', linkedIds: ['alan-core', 'delasso-clothing', 'servicedock'] },
      { name: 'MongoDB', tier: 'core', context: 'Compound-indexed task status queries & threaded compliance audit logs', linkedIds: ['loopin'] },
      { name: 'Prisma ORM', tier: 'core', context: 'Type-safe multi-tenant schema isolation & automated release migrations', linkedIds: ['servicedock'] },
      { name: 'CI/CD', tier: 'production', context: 'Automated Prisma schema migrations & containerized deployment pipelines', linkedIds: ['servicedock'] },
      { name: 'Caddy', tier: 'production', context: 'Automated HTTPS TLS termination & reverse-proxy routing', linkedIds: ['servicedock'] },
      { name: 'Git', tier: 'core', context: '50+ upstream PRs merged across Apache & Python foundations', linkedIds: ['oss-apache', 'oss-python'] },
    ],
  },
  {
    id: 'languages-core-cs',
    category: 'Languages & Core CS',
    code: 'SYS-04',
    accent: '#fb7185',
    description: 'Systems-level C/C++ and algorithmic Python paired with strongly typed TypeScript and optimized relational SQL.',
    items: [
      { name: 'Python', tier: 'core', context: 'ETL pipelines, AI inference, Apache Beam SDK, Python Holidays & SageMath', linkedIds: ['alan-core', 'delasso-clothing', 'oss-apache', 'oss-python'] },
      { name: 'TypeScript', tier: 'core', context: 'End-to-end type-safe Node.js/Express backends & Zod schemas', linkedIds: ['servicedock'] },
      { name: 'JavaScript (ES6+)', tier: 'core', context: 'Async event loops, streaming CSV exports & full-stack web apps', linkedIds: ['loopin', 'servicedock'] },
      { name: 'C++ / C', tier: 'core', context: 'Apache NuttX RTOS lockless ipfilter fast path, procfs & POSIX libc fixes', linkedIds: ['oss-apache'] },
      { name: 'SQL', tier: 'core', context: 'Window functions, composite B-tree tuning & rollup aggregations', linkedIds: ['alan-core', 'delasso-clothing'] },
      { name: 'DSA, DBMS, OOP, Operating Systems', tier: 'core', context: 'Graph algorithms in SageMath, ACID database internals & RTOS kernel subsystems', linkedIds: ['oss-apache', 'oss-python'] },
    ],
  },
]
