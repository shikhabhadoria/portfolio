import { useEffect, useRef, useState } from 'react'

const SECTIONS = ['#overview', '#work', '#experience', '#education', '#contact']

export function PencilProgress() {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pencilRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const [passedStops, setPassedStops] = useState<boolean[]>([true, false, false, false, false])

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const pencil = pencilRef.current
    const num = numRef.current
    if (!root || !track || !pencil || !num) return

    let raf = 0
    const update = () => {
      raf = 0
      const scrollY = Math.max(0, window.scrollY)
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight)
      const p = Math.max(0, Math.min(1, scrollY / maxScroll))
      const pct = maxScroll - scrollY <= 2 ? 100 : Math.floor(p * 100)
      const trackRect = track.getBoundingClientRect()
      const yPx = p * trackRect.height

      root.style.setProperty('--pencil-progress', p.toFixed(4))
      root.dataset.arrived = String(pct >= 100)
      pencil.style.transform = `translateY(${yPx.toFixed(2)}px)`
      num.textContent = `${pct}%`

      const probeEl = document.elementFromPoint(window.innerWidth / 2, trackRect.top + yPx)
      const isDark = !!probeEl?.closest('.dark-register')
      root.dataset.dark = String(isDark)

      const stops = SECTIONS.map((sel) => {
        const el = document.querySelector(sel)
        if (!el) return false
        const topRatio = (el.getBoundingClientRect().top + scrollY) / maxScroll
        return p >= topRatio - 0.02
      })
      setPassedStops(stops)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={rootRef} className="pencil-progress" role="progressbar" aria-label="Page exploration progress">
      <div className="pencil-progress-art" aria-hidden="true">
        <div ref={trackRef} className="pencil-progress-track">
          <span className="pencil-progress-guide" />
          <span className="pencil-progress-stroke" />
          {SECTIONS.map((s, idx) => (
            <span
              key={s}
              className="pencil-progress-stop"
              style={{ top: `${(idx / (SECTIONS.length - 1)) * 100}%` }}
              data-passed={String(!!passedStops[idx])}
            />
          ))}
          <div ref={pencilRef} className="pencil-progress-pencil">
            <svg viewBox="0 0 28 40" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round">
              <path className="pencil-progress-body" d="m22 3 5 1.5-7.8 25.1-5-1.5Z" />
              <path className="pencil-progress-cap" d="m22 3 5 1.5-.9 2.8-5-1.5Z" />
              <path className="pencil-progress-seam" d="m23.9 7.6-6.1 19.6" />
              <path className="pencil-progress-tip" d="m14.2 28.1 5 1.5L14 37Z" />
              <path className="pencil-progress-graphite" d="m14.1 33.4 2.1.6L14 37Z" />
            </svg>
          </div>
        </div>
        <svg className="pencil-progress-finish" viewBox="0 0 28 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength={1} d="m10 5 3 3 5-6" />
        </svg>
        <span ref={numRef} className="pencil-progress-number">0%</span>
      </div>
    </div>
  )
}
