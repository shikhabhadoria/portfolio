import { Component, type ReactNode, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Cpu, Database, Layers, Sparkles, Zap } from 'lucide-react'
import type { ReactorNodeInfo, ReactorStage } from '@/data/reactorNodesData'

const PipelineReactor3D = lazy(() => import('@/components/three/PipelineReactor3D'))

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

const STAGE_TABS: { id: ReactorStage; label: string; icon: typeof Cpu }[] = [
  { id: 'all', label: 'Full Topology', icon: Layers },
  { id: 'ai', label: 'AI Ingestion', icon: Sparkles },
  { id: 'sql', label: 'ACID & B-Tree', icon: Database },
  { id: 'kernel', label: 'RTOS Kernel', icon: Cpu },
]

interface ReactorViewportCardProps {
  stage: ReactorStage
  onStageChange: (s: ReactorStage) => void
  burstTick: number
  onTriggerBurst: () => void
  focusedNode: ReactorNodeInfo | null
  onSelectNode: (n: ReactorNodeInfo | null) => void
}

export function ReactorViewportCard({
  stage,
  onStageChange,
  burstTick,
  onTriggerBurst,
  focusedNode,
  onSelectNode,
}: ReactorViewportCardProps) {
  return (
    <div className="foundry-panel relative flex flex-col overflow-hidden rounded-3xl border border-amber-500/30 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-obsidian-700/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="font-mono text-xs font-semibold tracking-wider text-sand-100">
            3D ARCHITECTURE REACTOR // WEBGL
          </span>
        </div>
        <button
          type="button"
          onClick={onTriggerBurst}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-jade-500/40 bg-jade-500/15 px-2.5 py-1 font-mono text-[11px] text-jade-300 transition hover:bg-jade-500/25"
        >
          <Zap className="h-3 w-3" />
          Inject Payload Burst
        </button>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {STAGE_TABS.map((t) => {
          const Icon = t.icon
          const active = stage === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onStageChange(t.id)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-left font-mono text-[11px] transition ${
                active
                  ? 'border border-amber-400/60 bg-amber-500/20 text-amber-200'
                  : 'border border-obsidian-700 bg-obsidian-900/70 text-sand-400 hover:text-sand-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="truncate">{t.label}</span>
            </button>
          )
        })}
      </div>

      <div className="relative h-[360px] w-full overflow-hidden rounded-2xl bg-obsidian-950/90 sm:h-[400px]">
        <WebGLErrorBoundary
          fallback={
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center font-mono text-xs text-amber-300">
              <div>3D REACTOR TOPOLOGY ACTIVE (SAFE MODE)</div>
              <div className="mt-2 text-sand-400">Select any stage tab above to inspect telemetry</div>
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-amber-300">
                INITIALIZING 3D PIPELINE REACTOR...
              </div>
            }
          >
            <PipelineReactor3D
              stage={stage}
              burstTick={burstTick}
              selectedNodeId={focusedNode?.id ?? null}
              onSelectNode={(n) => {
                if (n) onSelectNode(n)
              }}
            />
          </Suspense>
        </WebGLErrorBoundary>
        <div className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] text-sand-500">
          DRAG TO ORBIT 360° · CLICK NODES TO INSPECT
        </div>
      </div>

      <motion.div
        key={focusedNode?.id ?? 'default'}
        initial={{ opacity: 0.6, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-obsidian-700 bg-obsidian-900/90 px-4 py-3"
      >
        <div>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: focusedNode?.color ?? '#f59e0b' }}
            />
            <span className="font-mono text-[11px] text-amber-300">{focusedNode?.code}</span>
            <span className="font-display text-sm font-semibold text-sand-50">
              {focusedNode?.label}
            </span>
          </div>
          <p className="mt-0.5 font-mono text-xs text-jade-300">{focusedNode?.metric}</p>
        </div>
        {focusedNode && (
          <a href={focusedNode.href} className="btn-console px-3 py-1.5 font-mono text-xs">
            <span>Inspect Proof</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </motion.div>
    </div>
  )
}
