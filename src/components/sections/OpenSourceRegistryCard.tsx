import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { verifiedMergedPRs } from '@/data/openSourcePrsData'

export function OpenSourceRegistryCard() {
  const [filter, setFilter] = useState<'all' | 'apache' | 'python'>('all')
  const [query, setQuery] = useState('')

  const filteredPRs = verifiedMergedPRs.filter((pr) => {
    const matchesEco = filter === 'all' || pr.ecosystem === filter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      pr.title.toLowerCase().includes(q) ||
      pr.repo.toLowerCase().includes(q) ||
      pr.subsystem.toLowerCase().includes(q) ||
      String(pr.number).includes(q)
    return matchesEco && matchesQuery
  })

  return (
    <div className="surface-card mt-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper-200 bg-paper-50 px-5 py-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', 'All (50+ PRs)'],
              ['apache', 'Apache (NuttX & Beam)'],
              ['python', 'Python & SageMath'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === id
                  ? 'bg-ink-950 text-paper-50'
                  : 'text-ink-500 hover:bg-paper-200/70 hover:text-ink-950'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter PRs (e.g. libc, Beam, MST)..."
            className="rounded-full border border-paper-200 bg-white py-1.5 pl-8 pr-3.5 text-xs text-ink-950 placeholder:text-ink-400 focus:border-ink-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="divide-y divide-paper-200">
        {filteredPRs.map((pr) => (
          <a
            key={pr.id}
            href={pr.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-paper-50 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-medium text-sage-700">
                  {pr.repo}#{pr.number}
                </span>
                <span className="text-sm font-medium text-ink-950 group-hover:text-sage-700">
                  {pr.title}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-ink-500">{pr.impactNote}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="pill-tag">{pr.subsystem}</span>
              <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-950" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
