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
    <div className="foundry-panel mt-8 rounded-3xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-obsidian-700/80 pb-4">
        <div>
          <h3 className="text-lg font-bold text-sand-50">
            Interactive Upstream Pull Request Explorer
          </h3>
          <p className="text-xs text-sand-400">
            Filter and inspect verified merged PRs across Apache NuttX, Apache Beam, SageMath, and Python Holidays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'apache', 'python'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs uppercase ${
                filter === tab
                  ? 'border border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border border-obsidian-700 bg-obsidian-900 text-sand-400'
              }`}
            >
              {tab === 'all' ? 'All Ecosystems' : tab === 'apache' ? 'Apache (C/Beam)' : 'Python & Sage'}
            </button>
          ))}

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-sand-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PR#, libc, Beam, MST..."
              className="rounded-xl border border-obsidian-700 bg-obsidian-950 py-1.5 pl-8 pr-3 font-mono text-xs text-sand-100 placeholder:text-sand-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {filteredPRs.map((pr) => (
          <a
            key={pr.id}
            href={pr.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-obsidian-700/80 bg-obsidian-900/75 p-4 transition hover:border-amber-400/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-amber-300">
                  {pr.repo}#{pr.number}
                </span>
                <span className="rounded bg-obsidian-800 px-2 py-0.5 font-mono text-[10px] text-jade-300">
                  {pr.language} · {pr.subsystem}
                </span>
              </div>
              <h4 className="mt-2 font-display text-sm font-semibold text-sand-50 group-hover:text-amber-300">
                {pr.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-sand-400">{pr.impactNote}</p>
            </div>
            <div className="mt-3 flex items-center justify-end font-mono text-[11px] text-sand-400 group-hover:text-amber-300">
              <span>Inspect PR on GitHub</span>
              <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
