import { useState } from 'react'
import { ArrowUpRight, Briefcase, Layers, MapPin } from 'lucide-react'
import { experienceData } from '@/data/experienceData'

export function ExperienceSection() {
  const [viewMode, setViewMode] = useState<Record<string, 'impact' | 'flow'>>({})

  return (
    <section id="experience" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container">
        <div className="mb-10">
          <div className="telemetry-tag mb-2">
            <Briefcase className="h-3.5 w-3.5 text-amber-400" />
            <span>03 // PRODUCTION ENGINEERING EXPERIENCE</span>
          </div>
          <h2 className="text-3xl font-bold text-sand-50 sm:text-4xl">Where I’ve Architected & Shipped</h2>
          <p className="mt-2 max-w-2xl text-sand-300">
            Production backend systems, transactional PostgreSQL ledgers, AI-assisted invoice & catalog pipelines, and automated Python ETL workflows.
          </p>
        </div>

        <div className="space-y-8">
          {experienceData.map((exp, idx) => {
            const mode = viewMode[exp.id] ?? 'impact'
            return (
              <div key={exp.id} className="foundry-panel foundry-panel-interactive rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-obsidian-700/80 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                        0{idx + 1} · {exp.domainTag}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-sand-400">
                        <MapPin className="h-3.5 w-3.5 text-amber-400" />
                        {exp.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-sand-50 sm:text-3xl">
                      {exp.role}{' '}
                      <span className="font-serif italic font-normal text-amber-300">@ {exp.company}</span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-xl border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-sand-200">
                      {exp.period}
                    </span>
                    {exp.companyUrl && (
                      <a href={exp.companyUrl} target="_blank" rel="noreferrer" className="btn-console px-3 py-1.5 font-mono text-xs">
                        <span>Company</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setViewMode((p) => ({ ...p, [exp.id]: mode === 'impact' ? 'flow' : 'impact' }))}
                      className="btn-console px-3 py-1.5 font-mono text-xs text-amber-300"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>{mode === 'impact' ? 'Pipeline Flow' : 'CV Bullets'}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-obsidian-700/80 bg-obsidian-900/75 p-4">
                      <div className="font-display text-xl font-bold text-amber-300 sm:text-2xl">{m.value}</div>
                      <div className="mt-0.5 font-mono text-xs font-semibold text-sand-100">{m.label}</div>
                      <div className="mt-1 text-[11px] text-sand-400">{m.detail}</div>
                    </div>
                  ))}
                </div>

                {mode === 'impact' ? (
                  <ul className="mt-6 space-y-3">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-3.5 rounded-2xl border border-obsidian-700/50 bg-obsidian-900/45 p-4 text-sm leading-relaxed text-sand-100 sm:text-base">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: exp.accent }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {exp.architectureFlow.map((node, ni) => (
                      <div key={node.step} className="rounded-2xl border border-amber-500/30 bg-obsidian-950/90 p-4">
                        <div className="font-mono text-[11px] text-amber-400">STAGE 0{ni + 1} // {node.tech}</div>
                        <div className="mt-1.5 font-display text-base font-bold text-sand-50">{node.step}</div>
                        <p className="mt-1.5 text-xs leading-relaxed text-sand-300">{node.detail}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-obsidian-700/60 pt-4">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 font-mono text-xs text-sand-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
