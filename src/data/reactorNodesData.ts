export type ReactorStage = 'all' | 'ai' | 'sql' | 'kernel'

export interface ReactorNodeInfo {
  id: string
  code: string
  label: string
  metric: string
  stage: ReactorStage
  href: string
  color: string
  pos: [number, number, number]
}

export const REACTOR_NODES: ReactorNodeInfo[] = [
  {
    id: 'node-gemini-zod',
    code: 'INGEST-01',
    label: 'Gemini + Zod Catalog & Bill Extraction',
    metric: '10 MB MIME Gate → ACID JSON',
    stage: 'ai',
    href: '#projects',
    color: '#f59e0b',
    pos: [2.45, 1.05, 0.6],
  },
  {
    id: 'node-btree-rollup',
    code: 'LEDGER-02',
    label: 'PostgreSQL B-Tree & Rollup Engine',
    metric: '40m → <10m Daily Reconciliation',
    stage: 'sql',
    href: '#experience',
    color: '#10b981',
    pos: [-2.35, 1.15, 0.75],
  },
  {
    id: 'node-nuttx-kernel',
    code: 'KERNEL-03',
    label: 'Apache NuttX RTOS & POSIX Libc',
    metric: 'Lockless ipfilter & Memory Safety in C',
    stage: 'kernel',
    href: '#opensource',
    color: '#fb7185',
    pos: [0.15, 2.35, -0.7],
  },
  {
    id: 'node-beam-etl',
    code: 'STREAM-04',
    label: 'Apache Beam SDK & Python ETL',
    metric: 'YAML AssignTimestamps & ACID Upserts',
    stage: 'ai',
    href: '#opensource',
    color: '#fb923c',
    pos: [2.3, -1.25, -0.5],
  },
  {
    id: 'node-fintech-cal',
    code: 'CAL-05',
    label: 'Python Holidays & SageMath Algorithms',
    metric: '41+ Merged PRs · Nasdaq, JPX & Graph MST',
    stage: 'kernel',
    href: '#opensource',
    color: '#34d399',
    pos: [-2.25, -1.2, -0.45],
  },
  {
    id: 'node-multitenant',
    code: 'INFRA-06',
    label: 'AWS EC2/RDS + Docker + Caddy TLS',
    metric: 'Multi-Tenant Prisma & JWT/RBAC',
    stage: 'sql',
    href: '#projects',
    color: '#fcd34d',
    pos: [-0.1, -2.25, 0.85],
  },
]
