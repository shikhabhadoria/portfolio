import { ArrowUpRight, GitMerge, GitPullRequest } from 'lucide-react'
import { openSourceFoundations } from '@/data/openSourceData'
import { OpenSourceRegistryCard } from './OpenSourceRegistryCard'

export function OpenSourceSection() {
  return (
    <section id="opensource" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="telemetry-tag mb-2">
              <GitPullRequest className="h-3.5 w-3.5 text-jade-400" />
              <span>04 // UPSTREAM OPEN-SOURCE CONTRIBUTIONS (50+ MERGED PRS)</span>
            </div>
            <h2 className="text-3xl font-bold text-sand-50 sm:text-4xl">
              Apache & Python Foundation Impact
            </h2>
            <p className="mt-2 max-w-2xl text-sand-300">
              Shipping lockless RTOS network fast paths and POSIX libc memory-safety fixes in C (
              <code className="text-amber-300">Apache NuttX</code>), distributed SDK & YAML transforms (
              <code className="text-amber-300">Apache Beam</code>), financial-market calendars (
              <code className="text-jade-300">vacanza/holidays</code>), and graph algorithms (
              <code className="text-jade-300">SageMath</code>).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+org%3Aapache"
              target="_blank"
              rel="noreferrer"
              className="btn-console text-xs"
            >
              <GitMerge className="h-3.5 w-3.5 text-amber-400" />
              <span>Apache Foundation PRs</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+is%3Amerged+-org%3Aapache"
              target="_blank"
              rel="noreferrer"
              className="btn-console text-xs"
            >
              <GitMerge className="h-3.5 w-3.5 text-jade-400" />
              <span>Python & SageMath PRs</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {openSourceFoundations.map((f) => (
            <div
              key={f.id}
              className="foundry-panel foundry-panel-interactive flex flex-col justify-between rounded-3xl p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-xs font-semibold"
                    style={{ backgroundColor: `${f.accent}22`, color: f.accent }}
                  >
                    {f.prCountBadge}
                  </span>
                  <a
                    href={f.queryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 hover:underline"
                  >
                    View Live GitHub Query
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-sand-50">{f.foundation}</h3>
                <p className="mt-1 font-mono text-xs text-sand-400">
                  Repositories: {f.projects.join(' · ')}
                </p>

                <p className="mt-4 rounded-2xl border border-obsidian-700 bg-obsidian-900/90 p-4 text-sm leading-relaxed text-sand-100">
                  {f.cvSummary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {f.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-sand-200">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: f.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-obsidian-700/70 pt-4">
                {f.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-obsidian-800 px-2.5 py-1 font-mono text-[11px] text-sand-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <OpenSourceRegistryCard />
      </div>
    </section>
  )
}
