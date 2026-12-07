import { Component, type ReactNode, Suspense, lazy } from 'react'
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

interface ReactorViewportCardProps {
  stage: ReactorStage
  burstTick: number
  focusedNode: ReactorNodeInfo | null
  onSelectNode: (n: ReactorNodeInfo | null) => void
}

export function ReactorViewportCard({
  stage,
  burstTick,
  focusedNode,
  onSelectNode,
}: ReactorViewportCardProps) {
  return (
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
  )
}

