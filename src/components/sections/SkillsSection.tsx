import { useState } from 'react'
import { skillGroups } from '@/data/skillsData'

const PROOF_NAMES: Record<string, string> = {
  'alan-core': 'Alan Core Systems',
  'delasso-clothing': 'Delasso Clothing',
  servicedock: 'ServiceDock',
  loopin: 'Loopin',
  'oss-apache': 'Apache NuttX & Beam',
  'oss-python': 'Python Holidays & SageMath',
}

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string
    context: string
    linkedIds: string[]
  } | null>(skillGroups[0].items[0])

  return (
    <section id="skills" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="section-kicker">Technical Stack</div>
            <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">
              Tools & languages I build with
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-500">
            Select any item below to see where it was used across production roles and open source.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="surface-card p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-ink-950">{group.category}</h3>
                <span className="font-mono text-xs text-ink-400">{group.items.length}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-500">{group.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const active = selectedSkill?.name === item.name
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedSkill(item)}
                      onMouseEnter={() => setSelectedSkill(item)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                        active
                          ? 'border-ink-950 bg-ink-950 text-paper-50'
                          : 'border-paper-200 bg-paper-50 text-ink-700 hover:border-paper-300 hover:bg-paper-100'
                      }`}
                    >
                      {item.name}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {selectedSkill && (
          <div className="surface-card mt-5 flex flex-wrap items-center justify-between gap-3 bg-paper-50/70 px-5 py-3.5 text-xs">
            <div>
              <span className="font-semibold text-ink-950">{selectedSkill.name}</span>
              <span className="mx-2 text-ink-400">—</span>
              <span className="text-ink-700">{selectedSkill.context}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedSkill.linkedIds.map((id) => (
                <span
                  key={id}
                  className="rounded-full bg-sage-100 px-2.5 py-0.5 font-mono text-[11px] text-sage-700"
                >
                  {PROOF_NAMES[id] ?? id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
