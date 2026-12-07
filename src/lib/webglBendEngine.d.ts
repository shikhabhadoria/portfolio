export interface BendOptions {
  zone?: number
  angle?: number
  rounding?: number
  perspective?: number
  ease?: number
  smoothing?: number
  edgeBlur?: number
  direction?: 'in' | 'out'
}

export interface BendEngineInstance {
  mode: 'native' | 'painter' | 'flat'
  requestPaint: () => void
  resize: () => void
  mapPoint: (x: number, y: number) => { x: number; y: number; alpha: number }
  destroy: () => void
}

export function supportsNativeBend(): boolean
export function createBendEngine(
  elements: {
    source: HTMLCanvasElement | null
    content: HTMLElement
    output: HTMLCanvasElement
  },
  options?: BendOptions,
  onFallback?: () => void
): BendEngineInstance | null
export const defaultBendOptions: BendOptions
