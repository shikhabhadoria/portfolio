export interface VrWorkItem {
  id: string
  title: string
  context: string
  tags: string[]
  org: string
  attribution?: string
  image: string
  video?: string
  href: string
  liveHref?: string
  summary: string
  bullets: string[]
  codeSnippet: string
}

export const VR_FEATURED_WORK: VrWorkItem[] = [
  {
    id: 'servicedock',
    title: 'ServiceDock: Multi-Tenant AI Catalog SaaS',
    context: 'Node.js · PostgreSQL · Prisma · Gemini API · Zod · AWS',
    tags: ['Multi-Tenant SaaS', 'Applied AI', 'PostgreSQL'],
    org: 'Production SaaS',
    image: '/covers/servicedock.svg',
    video: '/servicedock.mp4',
    href: 'https://github.com/shikhabhadoria/ServiceDock',
    liveHref: 'https://servicedock.sukuu.live/',
    summary:
      'Multi-tenant REST backend in Node.js and PostgreSQL with Prisma, paired with a Gemini + Zod document-ingestion pipeline extracting service catalogs into ACID bulk inserts.',
    bullets: [
      'Enforced tenant isolation, idempotent Stripe webhook billing transitions, and per-tier rate limits.',
      'Engineered an AI document-ingestion pipeline enforcing Zod schema validation, MIME checks, and 10 MB caps.',
      'Deployed on AWS EC2 Linux with RDS PostgreSQL and S3 storage behind Caddy HTTPS.',
    ],
    codeSnippet: `const raw = await gemini.extractCatalog(file.buffer);
const parsed = CatalogSchema.parse(raw);
await prisma.$transaction(async (tx) => {
  await tx.idempotencyLock.create({ data: { key } });
  await tx.catalogItem.createMany({ data: parsed.items });
});`,
  },
  {
    id: 'loopin',
    title: 'Loopin: Maintenance Automation & Triage Engine',
    context: 'Node.js · Express · MongoDB · Python · JWT + RBAC · Web Push',
    tags: ['Task Orchestration', 'Cron Workers', 'MongoDB'],
    org: 'Backend Engine',
    image: '/covers/loopin.svg',
    href: 'https://github.com/shikhabhadoria/loopin',
    liveHref: 'https://task-manager-app-eight-sooty.vercel.app/',
    summary:
      'RESTful maintenance orchestration backend enforcing stateless JWT + RBAC middleware, urgency-scoring cron workers, and 3-hour Web Push escalations.',
    bullets: [
      'Enforced stateless JWT authentication and role-based access control (RBAC) across creator and technician workflows.',
      'Implemented automated ticket-triage cron worker dispatching Web Push alerts every 3 hours until open jobs close.',
      'Designed compound-indexed MongoDB schemas and a streaming CSV export endpoint for compliance audits.',
    ],
    codeSnippet: `db.tasks.createIndex({ tenantId: 1, status: 1, urgencyScore: -1 });
cron.schedule('0 */3 * * *', async () => {
  const overdue = await triageOpenMaintenanceJobs();
  await dispatchWebPushEscalations(overdue);
});`,
  },
  {
    id: 'alan-core',
    title: 'Alan Core Systems: MSME ERP & B-Tree Rollups',
    context: 'PostgreSQL · Composite B-Tree · GROUP BY ROLLUP · Python + Node.js',
    tags: ['FinTech ERP', 'SQL Optimization', 'AI Ingestion'],
    org: 'Alan Core Systems',
    attribution: 'Software Engineering Intern (Jul – Sep 2026)',
    image: '/covers/alancore.svg',
    href: 'https://www.alancoresystems.in/',
    summary:
      'Transactional PostgreSQL billing & inventory APIs for 30+ retail shops, cutting daily ledger reconciliation from 40 minutes to under 10.',
    bullets: [
      'Automated GST line-item tax computation, double-entry ledger writes, and PDF invoicing for 30+ retail shops.',
      'Built an AI-assisted invoice ingestion pipeline enforcing idempotency keys before atomic stock writes.',
      'Engineered composite B-tree indexes and SQL rollup queries cutting daily reconciliation from 40m to <10m.',
    ],
    codeSnippet: `CREATE INDEX CONCURRENTLY idx_ledger_shop_date
  ON ledger_entries (shop_id, posting_date, account_code);
SELECT shop_id, account_code, SUM(debit_paise - credit_paise)
FROM ledger_entries GROUP BY ROLLUP (shop_id, account_code);`,
  },
  {
    id: 'apache-oss',
    title: 'Apache NuttX RTOS Kernel & Apache Beam SDK',
    context: 'C · POSIX Libc · Lockless ipfilter · Python SDK · YAML Transforms',
    tags: ['Apache Foundation', 'RTOS Kernel (C)', 'Apache Beam'],
    org: 'Apache Software Foundation',
    attribution: '11+ CV / 31+ Merged Upstream PRs',
    image: '/covers/apache.svg',
    href: 'https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+org%3Aapache',
    summary:
      'Upstream contributions shipping lockless ipfilter fast paths, procfs memory-safety and POSIX libc fixes in C, plus Apache Beam Python SDK & YAML transforms.',
    bullets: [
      'Fixed lockless ipfilter fast paths, ICMPv6 DAD probes, and POSIX libc buffer bounds in Apache NuttX.',
      'Added ISO-8601 and datetime support to AssignTimestamps in Apache Beam YAML pipelines (#41392).',
      'Fixed relative wildcard glob resolution in Apache Beam Python SDK LocalFileSystem.match() (#41390).',
    ],
    codeSnippet: `/* apache/nuttx#22961: libs/libc/misc/lib_bitmap.c */
-  i++;
+  i = j + 1; /* Advance directly past set bit at j */`,
  },
  {
    id: 'python-oss',
    title: 'Python Holidays Financial Calendars & SageMath',
    context: 'Python · Nasdaq Stockholm & JPX · 25+ Countries l10n · Graph Theory',
    tags: ['Python Ecosystem', 'FinTech Calendars', 'SageMath'],
    org: 'Python Software Foundation',
    attribution: '41+ CV / 48+ Merged Upstream PRs',
    image: '/covers/python.svg',
    href: 'https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+is%3Amerged+-org%3Aapache',
    summary:
      '41+ merged pull requests adding Nasdaq Stockholm and JPX financial-market calendars, localization across 25+ countries, and graph algorithm fixes in SageMath.',
    bullets: [
      'Engineered financial exchange calendars for Nasdaq Stockholm, JPX, ICE Futures Europe, and SGX.',
      'Delivered multi-language localization across 25+ countries in vacanza/holidays.',
      'Fixed multigraph minimum spanning tree parallel-edge selection (#43225) in SageMath.',
    ],
    codeSnippet: `# sagemath/sage#43225: Keep lightest parallel edge in multigraph MST
if best_edge.get((u, v)) is None or w < best_edge[(u, v)].weight:
    best_edge[(u, v)] = Edge(u, v, w, edge_key)`,
  },
]
