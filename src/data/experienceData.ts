export interface ExperienceItem {
  id: string
  company: string
  companyUrl?: string
  role: string
  period: string
  location: string
  domainTag: string
  accent: string
  summary: string
  bullets: string[]
  metrics: { value: string; label: string; detail: string }[]
  architectureFlow: { step: string; detail: string; tech: string }[]
  stack: string[]
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'alan-core',
    company: 'Alan Core Systems',
    companyUrl: 'https://www.alancoresystems.in/',
    role: 'Software Engineering Intern',
    period: 'July – September 2026',
    location: 'Remote',
    domainTag: 'MSME ERP · FinTech Ledger & Applied AI',
    accent: '#f59e0b',
    summary:
      'Architected transactional PostgreSQL billing/inventory APIs, an AI-assisted supplier invoice ingestion pipeline, and composite B-tree SQL rollup queries for a multi-store MSME ERP platform.',
    bullets: [
      'Architected RESTful billing and inventory APIs backed by transactional PostgreSQL schemas for an MSME ERP platform, automating GST line-item tax computation, double-entry ledger writes and PDF invoicing for 30+ retail shops.',
      'Built an AI-assisted invoice ingestion pipeline in Python and Node.js that parses supplier bills into schema-validated JSON, enforcing idempotency keys and strict server-side payload validation before atomic stock writes.',
      'Engineered server-side SQL aggregation endpoints with composite B-tree indexes and rollup queries that cut daily ledger reconciliation from 40 minutes to under 10, benchmarked on production data across 5 pilot businesses.',
    ],
    metrics: [
      { value: '40m → <10m', label: 'Reconciliation Time', detail: '75%+ cut via composite B-tree & SQL rollups' },
      { value: '30+ Shops', label: 'Retail ERP Deployments', detail: 'Automated GST tax & double-entry ledger writes' },
      { value: '5 Pilots', label: 'Production Benchmarks', detail: 'Verified under live retail transaction load' },
      { value: '100% Atomic', label: 'Idempotent Stock Writes', detail: 'Idempotency keys + schema-validated bill JSON' },
    ],
    architectureFlow: [
      { step: 'Supplier Bill Ingestion', detail: 'Unstructured PDF/image supplier bills ingested via Python + Node.js service', tech: 'Python · Node.js' },
      { step: 'Schema & Idempotency Gate', detail: 'Strict JSON payload validation + idempotency key deduplication', tech: 'Zod · REST API' },
      { step: 'ACID Double-Entry Write', detail: 'Atomic stock mutation + GST line-item tax + balanced debit/credit rows', tech: 'PostgreSQL · ACID' },
      { step: 'B-Tree Rollup Reconciliation', detail: 'Composite B-tree indexed GROUP BY ROLLUP endpoints (<10 min daily close)', tech: 'SQL Rollup · B-Tree' },
    ],
    stack: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs', 'Composite B-Tree Indexes', 'SQL Rollups', 'AI Invoice Parsing', 'Idempotency Keys', 'PDF Invoicing'],
  },
  {
    id: 'delasso-clothing',
    company: 'Delasso Clothing',
    role: 'Software Development Intern',
    period: 'January – March 2026',
    location: 'Noida, India (Onsite)',
    domainTag: 'E-Commerce Catalog · AI Tagging & Attribution ETL',
    accent: '#10b981',
    summary:
      'Engineered faceted-search catalog REST APIs paired with an AI attribute-tagging pipeline, SQL window-query UTM funnel analytics, and single-transaction ACID bulk catalog ETL.',
    bullets: [
      'Developed catalog and faceted-search REST APIs with paginated query filtering across SKU size, colour and live stock state, paired with an AI attribute-tagging pipeline in Python to auto-classify new collection drops.',
      'Built a UTM attribution and event-ingestion backend that captures storefront session webhooks and computes conversion funnels via SQL window queries, exposing REST analytics endpoints for per-campaign order attribution.',
      'Replaced manual catalog uploads with an automated Python ETL and bulk-ingestion pipeline that normalises CSV/XLSX rows, enforces schema constraints and batch-upserts SKU variants, media and pricing in one ACID transaction.',
    ],
    metrics: [
      { value: '1 ACID Tx', label: 'Batch SKU Upsert', detail: 'CSV/XLSX normalisation + variants, media & pricing' },
      { value: 'SQL Window', label: 'Conversion Funnels', detail: 'Storefront webhook ingestion & UTM attribution' },
      { value: 'Auto-Tagged', label: 'AI Collection Drops', detail: 'Python AI attribute-tagging + faceted SKU search' },
    ],
    architectureFlow: [
      { step: 'CSV/XLSX Raw Drops', detail: 'Automated Python ETL normalises raw merchant sheets & validates constraints', tech: 'Python ETL' },
      { step: 'AI Attribute Classifier', detail: 'Auto-tags SKU taxonomy, colour, silhouette & seasonal metadata', tech: 'Applied AI Pipeline' },
      { step: 'Single-Tx Bulk Upsert', detail: 'Batch-upserts SKU variants, pricing & media atomically with zero partial state', tech: 'ACID SQL Upsert' },
      { step: 'Faceted Search & UTM Funnels', detail: 'Paginated multi-filter REST API + SQL window query attribution analytics', tech: 'Window SQL · REST' },
    ],
    stack: ['Python', 'REST APIs', 'PostgreSQL / SQL Window Queries', 'Automated ETL', 'AI Attribute Tagging', 'Webhook Ingestion', 'UTM Analytics', 'ACID Transactions'],
  },
]
