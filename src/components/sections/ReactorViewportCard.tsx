import { Component, type ReactNode, Suspense, lazy } from 'react'
import { ArrowUpRight } from 'lucide-react'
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

const STAGE_TABS: { id: ReactorStage; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'ai', label: 'AI & ETL' },
  { id: 'sql', label: 'Backend & SQL' },
  { id: 'kernel', label: 'Open Source' },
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
  focusedNode,
  onSelectNode,
}: ReactorViewportCardProps) {
  return (
    <div className="relative flex flex-col">
      {/* Subtle 3D Canvas — Frameless, airy, integrated into the light paper page */}
      <div className="relative h-[340px] w-full sm:h-[380px]">
        <WebGLErrorBoundary
          fallback={
            <div className="flex h-full w-full items-center justify-center text-xs text-ink-400">
              Interactive 3D view
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-ink-400">
                Loading 3D sculpture...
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
      </div>

      {/* Minimalist caption & domain filter pill below sculpture */}
      <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-paper-200 bg-white/80 p-3.5 backdrop-blur-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {STAGE_TABS.map((t) => {
              const active = stage === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onStageChange(t.id)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'bg-ink-950 text-paper-50'
                      : 'text-ink-500 hover:bg-paper-100 hover:text-ink-950'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[10px] text-ink-400">Drag to rotate · Click node</span>
        </div>

        {focusedNode && (
          <div className="flex items-center justify-between gap-3 border-t border-paper-200/80 pt-2.5 text-xs">
            <div className="min-w-0">
              <span className="font-medium text-ink-950">{focusedNode.label}</span>
              <span className="ml-2 text-ink-500">— {focusedNode.metric}</span>
            </div>
            <a
              href={focusedNode.href}
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-sage-700 hover:underline"
            >
              <span>View</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
