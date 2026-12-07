import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { experienceData } from '@/data/experienceData'

export function ExperienceSection() {
  const [openFlow, setOpenFlow] = useState<Record<string, boolean>>({ 'alan-core': true })

  return (
    <section id="experience" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="section-kicker">Experience</div>
            <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">
              Where I’ve worked
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-500">
            Production backend systems, transactional PostgreSQL ledgers, and AI document ingestion pipelines.
          </p>
        </div>

        <div className="space-y-6">
          {experienceData.map((exp) => {
            const isFlowOpen = !!openFlow[exp.id]
            return (
              <article
                key={exp.id}
                className="surface-card surface-card-hover overflow-hidden p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr]">
                  {/* Left Meta Column */}
                  <div className="flex flex-col justify-between border-b border-paper-200 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <div>
                      <div className="font-mono text-xs text-ink-400">{exp.period}</div>
                      <h3 className="mt-2 text-lg font-semibold text-ink-950">{exp.role}</h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-700">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-sage-700 hover:underline"
                          >
                            <span>{exp.company}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="font-medium text-sage-700">{exp.company}</span>
                        )}
                        <span className="text-ink-400">· {exp.location}</span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        {exp.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-paper-200 bg-paper-50 p-3"
                          >
                            <div className="font-serif text-lg font-medium text-ink-950">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-ink-500">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenFlow((p) => ({ ...p, [exp.id]: !isFlowOpen }))}
                      className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 font-mono text-xs text-sage-700 hover:underline"
                    >
                      <span>{isFlowOpen ? 'Hide architecture flow' : 'Inspect architecture flow'}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isFlowOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {/* Right Engineering Narrative */}
                  <div>
                    <ul className="space-y-3">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-700 sm:text-[15px]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {isFlowOpen && (
                      <div className="mt-6 grid gap-2.5 rounded-2xl border border-paper-200 bg-paper-50 p-4 sm:grid-cols-2">
                        {exp.architectureFlow.map((node, ni) => (
                          <div key={node.step} className="rounded-xl border border-paper-200 bg-white p-3">
                            <div className="font-mono text-[10px] text-ink-400">
                              0{ni + 1} · {node.tech}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold text-ink-950">
                              {node.step}
                            </div>
                            <div className="mt-1 text-xs leading-snug text-ink-500">
                              {node.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span key={tech} className="pill-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
