import { ArrowUpRight } from 'lucide-react'
import { openSourceFoundations } from '@/data/openSourceData'
import { OpenSourceRegistryCard } from './OpenSourceRegistryCard'

export function OpenSourceSection() {
  return (
    <section id="opensource" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="section-kicker">Open Source</div>
            <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">
              50+ merged upstream contributions
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+org%3Aapache"
              target="_blank"
              rel="noreferrer"
              className="btn-subtle px-3.5 py-1.5 text-xs"
            >
              <span>Apache PRs</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
            </a>
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3Ashikhabhadoria+is%3Amerged+-org%3Aapache"
              target="_blank"
              rel="noreferrer"
              className="btn-subtle px-3.5 py-1.5 text-xs"
            >
              <span>Python & Sage PRs</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
            </a>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {openSourceFoundations.map((f) => (
            <div
              key={f.id}
              className="surface-card surface-card-hover flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sage-100 px-3 py-1 font-mono text-xs font-medium text-sage-700">
                    {f.prCountBadge}
                  </span>
                  <a
                    href={f.queryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink-500 hover:text-ink-950"
                  >
                    <span>GitHub Query</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-ink-950">{f.foundation}</h3>
                <p className="mt-0.5 font-mono text-xs text-ink-400">
                  {f.projects.join(' · ')}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-ink-700">{f.cvSummary}</p>

                <ul className="mt-4 space-y-2">
                  {f.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-ink-500 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-paper-200 pt-4">
                {f.tags.map((t) => (
                  <span key={t} className="pill-tag">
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
