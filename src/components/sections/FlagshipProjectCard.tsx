import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { ProjectItem } from '@/data/projectsData'

export function FlagshipProjectCard({ project }: { project: ProjectItem }) {
  const [showTopology, setShowTopology] = useState(false)

  return (
    <article className="surface-card surface-card-hover flex flex-col justify-between overflow-hidden">
      {/* Clean Visual Preview Frame */}
      <div className="border-b border-paper-200 bg-paper-100/70 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-paper-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper-300" />
            <span className="ml-2 font-mono text-[11px] text-ink-400">
              {project.id === 'servicedock' ? 'servicedock.sukuu.live' : 'loopin-architecture.svg'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowTopology((v) => !v)}
            className="cursor-pointer rounded-full border border-paper-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-ink-700 hover:bg-paper-50"
          >
            {showTopology ? 'Show Preview' : 'System Topology'}
          </button>
        </div>

        {showTopology ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {project.architectureNodes.map((n, i) => (
              <div key={n.layer} className="rounded-xl border border-paper-200 bg-white p-3">
                <div className="font-mono text-[10px] text-sage-700">0{i + 1} · {n.layer}</div>
                <div className="mt-1 text-xs leading-snug text-ink-700">{n.spec}</div>
              </div>
            ))}
          </div>
        ) : project.videoUrl ? (
          <video
            src={project.videoUrl}
            controls
            muted
            loop
            playsInline
            className="h-52 w-full rounded-xl border border-paper-200 bg-white object-cover sm:h-56"
          />
        ) : project.diagramUrl ? (
          <div className="flex h-52 w-full items-center justify-center rounded-xl border border-paper-200 bg-white p-3 sm:h-56">
            <img
              src={project.diagramUrl}
              alt={`${project.title} architecture`}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ) : null}
      </div>

      {/* Case Study Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold text-ink-950">{project.title}</h3>
              <p className="text-sm text-ink-500">{project.subtitle}</p>
            </div>
            <span className="font-mono text-xs text-ink-400">{project.period}</span>
          </div>

          <ul className="mt-5 space-y-2.5">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-600" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-paper-200 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span key={s} className="pill-tag">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ink px-3.5 py-1.5 text-xs"
              >
                <span>Live Deployment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-subtle px-3.5 py-1.5 text-xs"
            >
              <span>Source Code</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
