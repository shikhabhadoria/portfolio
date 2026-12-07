import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { experienceData } from '@/data/experienceData'

const METRIC_TO_BULLET: Record<string, number[]> = {
  'alan-core': [2, 0, 2, 1],
  'delasso-clothing': [2, 1, 0],
}

export function ExperienceSection() {
  const [openFlow, setOpenFlow] = useState<Record<string, boolean>>({})
  const [activeBullet, setActiveBullet] = useState<Record<string, number | null>>({})
  const [activeStage, setActiveStage] = useState<Record<string, number>>({})

  return (
    <section id="experience" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-12">
          <div className="section-kicker">Experience</div>
          <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">Where I’ve worked</h2>
        </div>

        <div className="space-y-6">
          {experienceData.map((exp) => {
            const isFlowOpen = !!openFlow[exp.id]
            const hotBullet = activeBullet[exp.id] ?? null
            const stageIdx = activeStage[exp.id] ?? 0
            const mapArr = METRIC_TO_BULLET[exp.id] ?? [0, 1, 2]

            return (
              <article
                key={exp.id}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
                }}
                style={{
                  backgroundImage:
                    'radial-gradient(460px circle at var(--mx, -200px) var(--my, -200px), rgba(31, 81, 63, 0.045), transparent 70%)',
                }}
                className="surface-card surface-card-hover overflow-hidden p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr]">
                  <div className="flex flex-col justify-between border-b border-paper-200 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <div>
                      <div className="font-mono text-xs text-ink-400">{exp.period}</div>
                      <h3 className="mt-2 text-lg font-semibold text-ink-950">{exp.role}</h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-700">
                        {exp.companyUrl ? (
                          <a href={exp.companyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-sage-700 hover:underline">
                            <span>{exp.company}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="font-medium text-sage-700">{exp.company}</span>
                        )}
                        <span className="text-ink-400">· {exp.location}</span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        {exp.metrics.slice(0, 2).map((m, mi) => {
                          const targetB = mapArr[mi] ?? 0
                          const isHot = hotBullet === targetB
                          return (
                            <button
                              key={m.label}
                              type="button"
                              onMouseEnter={() => setActiveBullet((p) => ({ ...p, [exp.id]: targetB }))}
                              onMouseLeave={() => setActiveBullet((p) => ({ ...p, [exp.id]: null }))}
                              className={`cursor-pointer rounded-xl border p-3 text-left transition ${isHot ? 'border-sage-600/50 bg-sage-50' : 'border-paper-200 bg-paper-50'}`}
                            >
                              <div className="font-serif text-lg font-medium text-ink-950">{m.value}</div>
                              <div className="text-[11px] text-ink-500">{m.label}</div>
                            </button>
                          )
                        })}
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

                  <div>
                    <ul className="space-y-2.5">
                      {exp.bullets.map((b, i) => {
                        const isHot = hotBullet === i
                        return (
                          <li
                            key={i}
                            onMouseEnter={() => setActiveBullet((p) => ({ ...p, [exp.id]: i }))}
                            onMouseLeave={() => setActiveBullet((p) => ({ ...p, [exp.id]: null }))}
                            className={`flex gap-3 rounded-xl px-3 py-2 text-sm leading-relaxed transition sm:text-[15px] ${isHot ? 'bg-sage-50/90 text-ink-950' : 'text-ink-700'}`}
                          >
                            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${isHot ? 'bg-sage-700' : 'bg-sage-600'}`} />
                            <span>{b}</span>
                          </li>
                        )
                      })}
                    </ul>

                    {isFlowOpen && (
                      <div className="mt-5 rounded-2xl border border-paper-200 bg-paper-50 p-4">
                        <div className="grid gap-2 sm:grid-cols-4">
                          {exp.architectureFlow.map((node, ni) => (
                            <button
                              key={node.step}
                              type="button"
                              onMouseEnter={() => setActiveStage((p) => ({ ...p, [exp.id]: ni }))}
                              onClick={() => setActiveStage((p) => ({ ...p, [exp.id]: ni }))}
                              className={`cursor-pointer rounded-xl border p-3 text-left transition ${stageIdx === ni ? 'border-ink-950 bg-white' : 'border-paper-200 bg-white/70'}`}
                            >
                              <div className="font-mono text-[10px] text-sage-700">0{ni + 1} · {node.tech}</div>
                              <div className="mt-1 text-xs font-semibold text-ink-950">{node.step}</div>
                            </button>
                          ))}
                        </div>
                        <div className="mt-3 rounded-xl border border-paper-200 bg-white px-3.5 py-2.5 text-xs text-ink-700">
                          <span className="font-mono text-[11px] font-medium text-sage-700">Stage 0{stageIdx + 1}:</span>{' '}
                          {exp.architectureFlow[stageIdx]?.detail}
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5 px-3">
                      {exp.stack.map((tech) => (
                        <span key={tech} className="pill-tag">{tech}</span>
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

