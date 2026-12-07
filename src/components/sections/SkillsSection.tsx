import { useState } from 'react'
import { Cpu } from 'lucide-react'
import { skillGroups } from '@/data/skillsData'

const PROOF_NAMES: Record<string, string> = {
  'alan-core': 'Alan Core Systems (ERP)',
  'delasso-clothing': 'Delasso Clothing (Catalog & ETL)',
  servicedock: 'ServiceDock SaaS',
  loopin: 'Loopin Orchestration',
  'oss-apache': 'Apache NuttX & Apache Beam',
  'oss-python': 'Python Holidays & SageMath',
}

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string
    context: string
    linkedIds: string[]
  } | null>(skillGroups[0].items[0])

  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="telemetry-tag mb-2">
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              <span>06 // TECHNICAL STACK & PRODUCTION MATRIX</span>
            </div>
            <h2 className="text-3xl font-bold text-sand-50 sm:text-4xl">
              Production Stack & Cross-Referenced Proof
            </h2>
            <p className="mt-2 max-w-2xl text-sand-300">
              Click any technology in Shikha’s CV skill matrix below to inspect where and how she shipped it across internships, SaaS deployments, and open-source foundations.
            </p>
          </div>
        </div>

        {/* Active Skill Telemetry Banner */}
        {selectedSkill && (
          <div className="foundry-panel mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/40 px-5 py-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="font-mono text-xs text-amber-300">SELECTED SKILL TELEMETRY //</span>
                <span className="font-display text-lg font-bold text-sand-50">
                  {selectedSkill.name}
                </span>
              </div>
              <p className="mt-1 text-sm text-sand-200">{selectedSkill.context}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedSkill.linkedIds.map((id) => (
                <span
                  key={id}
                  className="rounded-lg border border-jade-500/35 bg-jade-500/15 px-2.5 py-1 font-mono text-xs text-jade-300"
                >
                  ✓ {PROOF_NAMES[id] ?? id}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="foundry-panel rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-obsidian-700/80 pb-3">
                <div>
                  <span className="font-mono text-xs" style={{ color: group.accent }}>
                    {group.code}
                  </span>
                  <h3 className="text-xl font-bold text-sand-50">{group.category}</h3>
                </div>
                <span className="rounded-lg bg-obsidian-800 px-2.5 py-1 font-mono text-xs text-sand-300">
                  {group.items.length} capabilities
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-sand-400">{group.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isSelected = selectedSkill?.name === item.name
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedSkill(item)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-left font-mono text-xs transition ${
                        isSelected
                          ? 'border border-amber-400 bg-amber-500/25 text-amber-100 shadow-lg'
                          : 'border border-obsidian-700 bg-obsidian-900/80 text-sand-200 hover:border-amber-500/40'
                      }`}
                    >
                      <span>{item.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
