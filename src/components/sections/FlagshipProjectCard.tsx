import { useState } from 'react'
import { ArrowUpRight, Code2, Eye, Layers } from 'lucide-react'
import type { ProjectItem } from '@/data/projectsData'

export function FlagshipProjectCard({ project }: { project: ProjectItem }) {
  const [tab, setTab] = useState<'overview' | 'architecture' | 'media'>('overview')

  return (
    <div className="foundry-panel foundry-panel-interactive flex flex-col justify-between rounded-3xl p-6 sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="rounded-full px-3 py-1 font-mono text-xs font-semibold"
            style={{ backgroundColor: `${project.accent}22`, color: project.accent }}
          >
            {project.badge} · {project.period}
          </span>
          <div className="flex items-center gap-2">
            <a href={project.codeUrl} target="_blank" rel="noreferrer" className="btn-console px-3 py-1.5 font-mono text-xs">
              <Code2 className="h-3.5 w-3.5 text-amber-400" />
              <span>Code</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-molten px-3.5 py-1.5 font-mono text-xs">
                <span>Live Deployment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-4 text-2xl font-bold text-sand-50 sm:text-3xl">{project.title}</h3>
        <p className="mt-1 font-serif italic text-lg text-amber-300">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-sand-200">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2 border-b border-obsidian-700/80 pb-3">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs ${
              tab === 'overview' ? 'border border-amber-400 bg-amber-500/20 text-amber-200' : 'bg-obsidian-900 text-sand-400'
            }`}
          >
            CV Engineering Bullets
          </button>
          <button
            type="button"
            onClick={() => setTab('architecture')}
            className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs ${
              tab === 'architecture' ? 'border border-jade-400 bg-jade-500/20 text-jade-200' : 'bg-obsidian-900 text-sand-400'
            }`}
          >
            <Layers className="mr-1 inline h-3.5 w-3.5" />
            4-Layer Topology
          </button>
          {(project.videoUrl || project.diagramUrl) && (
            <button
              type="button"
              onClick={() => setTab('media')}
              className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs ${
                tab === 'media' ? 'border border-amber-400 bg-amber-500/20 text-amber-200' : 'bg-obsidian-900 text-sand-400'
              }`}
            >
              <Eye className="mr-1 inline h-3.5 w-3.5" />
              {project.videoUrl ? 'Live Walkthrough' : 'System Blueprint'}
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-obsidian-700 bg-obsidian-900/80 p-3">
              <div className="font-display text-sm font-bold text-sand-50 sm:text-base">{m.value}</div>
              <div className="mt-0.5 text-[11px] text-sand-400">{m.label}</div>
            </div>
          ))}
        </div>

        {tab === 'overview' && (
          <ul className="mt-5 space-y-2.5">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-sand-100">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === 'architecture' && (
          <div className="mt-5 space-y-2.5">
            {project.architectureNodes.map((n, i) => (
              <div key={n.layer} className="rounded-xl border border-obsidian-700 bg-obsidian-950 p-3.5">
                <div className="font-mono text-xs font-semibold text-amber-300">0{i + 1} // {n.layer}</div>
                <div className="mt-1 text-xs leading-relaxed text-sand-200">{n.spec}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'media' && (
          <div className="mt-5 overflow-hidden rounded-2xl border border-obsidian-700 bg-obsidian-950 p-2">
            {project.videoUrl ? (
              <video src={project.videoUrl} controls muted playsInline className="h-64 w-full rounded-xl object-cover" />
            ) : project.diagramUrl ? (
              <img src={project.diagramUrl} alt={`${project.title} architecture`} className="max-h-72 w-full rounded-xl bg-white/95 object-contain p-3" />
            ) : null}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-obsidian-700/70 pt-4">
        {project.stack.map((s) => (
          <span key={s} className="rounded-lg bg-obsidian-800 px-2.5 py-1 font-mono text-[11px] text-sand-200">
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}
