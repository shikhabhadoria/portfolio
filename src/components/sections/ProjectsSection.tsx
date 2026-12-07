import { ArrowUpRight } from 'lucide-react'
import { additionalProjects, flagshipProjects } from '@/data/projectsData'
import { FlagshipProjectCard } from './FlagshipProjectCard'

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="section-kicker">Selected Work</div>
            <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">
              Systems designed & deployed
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-500">
            End-to-end backend architectures built with Node.js, TypeScript, Python, PostgreSQL, MongoDB, and Docker.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {flagshipProjects.map((project) => (
            <FlagshipProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Minimalist Archive Index for Additional GitHub Projects */}
        <div className="mt-14">
          <div className="mb-4 font-mono text-xs text-ink-400">
            More repositories on GitHub
          </div>
          <div className="surface-card divide-y divide-paper-200 overflow-hidden">
            {additionalProjects.map((item) => (
              <a
                key={item.id}
                href={item.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-2 px-5 py-4 transition-colors hover:bg-paper-50 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-ink-950 group-hover:text-sage-700">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] text-ink-400">· {item.category}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-ink-500">{item.description}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <div className="hidden flex-wrap gap-1 sm:flex">
                    {item.stack.slice(0, 3).map((t) => (
                      <span key={t} className="pill-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-950" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
