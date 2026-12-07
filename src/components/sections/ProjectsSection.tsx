import { ArrowUpRight, Boxes, Code2 } from 'lucide-react'
import { additionalProjects, flagshipProjects } from '@/data/projectsData'
import { FlagshipProjectCard } from './FlagshipProjectCard'

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container">
        <div className="mb-10">
          <div className="telemetry-tag mb-2">
            <Boxes className="h-3.5 w-3.5 text-amber-400" />
            <span>05 // PRODUCTION SYSTEMS & DEPLOYED SAAS</span>
          </div>
          <h2 className="text-3xl font-bold text-sand-50 sm:text-4xl">
            Flagship Backend & AI Architectures
          </h2>
          <p className="mt-2 max-w-2xl text-sand-300">
            End-to-end multi-tenant SaaS and task orchestration backends deployed with Docker, PostgreSQL/MongoDB, Prisma, and Caddy HTTPS.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {flagshipProjects.map((project) => (
            <FlagshipProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Additional GitHub Repositories */}
        <div className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-sand-400">
              Additional Systems & Repositories on github.com/shikhabhadoria
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {additionalProjects.map((item) => (
              <a
                key={item.id}
                href={item.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="foundry-panel foundry-panel-interactive group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-amber-400">{item.category}</span>
                    <Code2 className="h-4 w-4 text-sand-400 group-hover:text-amber-300" />
                  </div>
                  <h4 className="mt-2 flex items-center gap-1.5 font-display text-lg font-bold text-sand-50 group-hover:text-amber-300">
                    <span>{item.title}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-sand-300">{item.description}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {item.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-obsidian-800 px-2 py-0.5 font-mono text-[10px] text-sand-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
