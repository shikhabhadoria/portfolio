import { type MutableRefObject, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import {
  type BendOptions,
  createBendEngine,
  defaultBendOptions,
  supportsNativeBend,
} from '@/lib/webglBendEngine'

const FULL_STYLE = {
  position: 'absolute' as const,
  inset: 0,
  width: '100%',
  height: '100%',
}

interface WebGLBendStageProps {
  children: ReactNode
  railRef: MutableRefObject<HTMLDivElement | null>
  onRailChange?: (el: HTMLDivElement | null) => void
  options?: BendOptions
  enabled?: boolean
  className?: string
}

export function WebGLBendStage({
  children,
  railRef,
  onRailChange,
  options = defaultBendOptions,
  enabled = true,
  className,
}: WebGLBendStageProps) {
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const outputCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [nativeOk] = useState(() => supportsNativeBend())
  const [mode, setMode] = useState<'native' | 'painter' | 'flat'>(() =>
    nativeOk ? 'native' : 'painter'
  )

  const useNative = enabled && nativeOk && mode === 'native'
  const usePainter = enabled && mode !== 'flat'

  const setRailEl = useCallback(
    (el: HTMLDivElement | null) => {
      railRef.current = el
      onRailChange?.(el)
    },
    [railRef, onRailChange]
  )

  useEffect(() => {
    if (!usePainter) return
    const contentEl = railRef.current
    const outputEl = outputCanvasRef.current
    if (!contentEl || !outputEl) return

    const engine = createBendEngine(
      {
        source: useNative ? sourceCanvasRef.current : null,
        content: contentEl,
        output: outputEl,
      },
      options,
      () => setMode('painter')
    )
    if (!engine) {
      setMode('flat')
      return
    }
    if (engine.mode !== mode) setMode(engine.mode)
    return () => engine.destroy()
  }, [usePainter, useNative, options, railRef, mode])

  const scrollBox = (
    <div
      ref={setRailEl}
      data-bend-scroll=""
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflowX: 'hidden',
        overflowY: 'hidden',
      }}
    >
      {children}
    </div>
  )

  return (
    <div
      className={className}
      data-bend-root=""
      data-bend-mode={enabled ? mode : 'flat'}
      style={{ position: 'relative' }}
    >
      {scrollBox}
      {usePainter && (
        <canvas
          ref={outputCanvasRef}
          data-bend-output=""
          aria-hidden="true"
          style={{ ...FULL_STYLE, pointerEvents: 'none' }}
        />
      )}
    </div>
  )
}
