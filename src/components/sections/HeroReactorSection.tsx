import { useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  Download,
  FileText,
  GitPullRequest,
  Zap,
} from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import {
  REACTOR_NODES,
  type ReactorNodeInfo,
  type ReactorStage,
} from '@/data/reactorNodesData'
import { ReactorViewportCard } from './ReactorViewportCard'

export function HeroReactorSection({ onOpenDossier }: { onOpenDossier: () => void }) {
  const [stage, setStage] = useState<ReactorStage>('all')
  const [burstTick, setBurstTick] = useState(0)
  const [focusedNode, setFocusedNode] = useState<ReactorNodeInfo | null>(REACTOR_NODES[0])

  return (
    <section id="overview" className="relative min-h-screen overflow-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_55%_at_68%_35%,rgba(245,158,11,0.14),rgba(16,185,129,0.06)_48%,transparent_75%)]" />
      <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-75" />

      <div className="shell-container">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-700/70 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-jade-500/30 bg-jade-500/10 px-3 py-1 font-mono text-xs text-jade-300">
              <span className="h-2 w-2 animate-ping rounded-full bg-jade-400" />
              SYSTEM ONLINE · {shikhaProfile.availability}
            </span>
            <span className="hidden font-mono text-xs text-sand-400 sm:inline">
              LOC // {shikhaProfile.location}
            </span>
          </div>
          <a
            href={shikhaProfile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 hover:underline"
          >
            <GitPullRequest className="h-3.5 w-3.5" />
            github.com/{shikhaProfile.githubHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="telemetry-tag mb-3">
              <Activity className="h-3.5 w-3.5 text-jade-400" />
              <span>BACKEND SYSTEMS · APPLIED AI PIPELINES · OPEN SOURCE</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-sand-50 sm:text-6xl lg:text-[3.6rem] lg:leading-[1.06]">
              Architecting{' '}
              <span className="amber-gradient-text">transactional backends</span> &{' '}
              <span className="font-serif italic font-normal text-amber-300">structured AI</span>{' '}
              pipelines.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand-200 sm:text-lg">
              {shikhaProfile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onOpenDossier} className="btn-molten">
                <FileText className="h-4 w-4" />
                <span>Inspect Interactive CV Dossier</span>
              </button>
              <a
                href={shikhaProfile.cvPdfUrl}
                download="Shikha-Bhadoria-CV.pdf"
                className="btn-console"
              >
                <Download className="h-4 w-4 text-amber-400" />
                <span>Download CV (PDF)</span>
              </a>
              <a href="#simulator" className="btn-console">
                <Zap className="h-4 w-4 text-jade-400" />
                <span>Launch Pipeline Lab</span>
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {shikhaProfile.heroMetrics.map((m) => (
                <div
                  key={m.label}
                  className="foundry-panel foundry-panel-interactive rounded-2xl p-4"
                >
                  <div
                    className="font-display text-2xl font-bold sm:text-3xl"
                    style={{ color: m.color }}
                  >
                    {m.value}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-sand-100">
                    {m.label}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-sand-400">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <ReactorViewportCard
            stage={stage}
            onStageChange={setStage}
            burstTick={burstTick}
            onTriggerBurst={() => setBurstTick((t) => t + 1)}
            focusedNode={focusedNode}
            onSelectNode={setFocusedNode}
          />
        </div>
      </div>
    </section>
  )
}
