export interface OpenSourceFoundation {
  id: string
  foundation: string
  projects: string[]
  prCountBadge: string
  cvSummary: string
  queryUrl: string
  accent: string
  highlights: string[]
  tags: string[]
}

export const openSourceFoundations: OpenSourceFoundation[] = [
  {
    id: 'oss-apache',
    foundation: 'Apache Software Foundation',
    projects: ['Apache NuttX (RTOS)', 'Apache Beam'],
    prCountBadge: '11 CV / 31+ Live Merged PRs',
    cvSummary:
      'Apache Software Foundation (Apache NuttX, Apache Beam): 11 merged PRs shipping a lockless ipfilter network fast path, procfs memory-safety and POSIX libc overflow fixes in C, plus Python SDK glob and YAML timestamp transforms.',
    queryUrl: 'https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+org%3Aapache',
    accent: '#f59e0b',
    highlights: [
      'Shipped lockless ipfilter network fast-path & ICMPv6 DAD Neighbor Solicitation fixes in Apache NuttX RTOS kernel (C).',
      'Eliminated procfs memory-safety hazards and POSIX libc buffer/integer overflows across getopt_long, iconv, fmemopen, gmtime_r, b64_pton, hcreate_r, and strtoumax.',
      'Extended Apache Beam Python SDK & YAML pipelines with ISO-8601/datetime AssignTimestamps support and relative glob resolution in LocalFileSystem.match().',
    ],
    tags: ['C', 'RTOS Kernel', 'POSIX libc', 'Network Stack', 'Apache Beam', 'Python SDK', 'YAML Transforms'],
  },
  {
    id: 'oss-python',
    foundation: 'Python Software Foundation & Scientific Ecosystem',
    projects: ['vacanza/holidays', 'SageMath'],
    prCountBadge: '41 CV / 48+ Live Merged PRs',
    cvSummary:
      'Python Software Foundation (vacanza/holidays, SageMath): 41 merged PRs adding Nasdaq Stockholm and JPX financial-market calendars, localization across 25+ countries.',
    queryUrl: 'https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+is%3Amerged+-org%3Aapache',
    accent: '#10b981',
    highlights: [
      'Engineered financial-market trading calendars including Nasdaq Stockholm, JPX (Japan Exchange Group), ICE Futures Europe, Federal Reserve, Singapore Exchange (SGX), and Saudi Exchange.',
      'Delivered multi-language localization (l10n) and calendar rule engines across 25+ countries with 100% test coverage.',
      'Fixed algorithmic edge cases in SageMath covering multigraph minimum spanning trees (lightest parallel edge), digraph cycle detection, hyperelliptic Jacobians (Mumford u polynomials), and periodic continued fractions.',
    ],
    tags: ['Python', 'FinTech Market Calendars', 'Graph Theory', 'Number Theory', 'SageMath', 'i18n / l10n'],
  },
]
