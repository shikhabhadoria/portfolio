import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const GUIDES = [
  { d: 'M20 280H980', delay: 0.04 },
  { d: 'M60 172H940', delay: 0.12 },
  { d: 'M100 350H760', delay: 0.2 },
  { d: 'M156 70V380', delay: 0.16 },
  { d: 'M482 100V372', delay: 0.24 },
  { d: 'M828 110V400', delay: 0.32 },
  { d: 'M110 372L580 84', delay: 0.28 },
]

const SPECS = [
  { x: 22, y: 272, text: 'baseline', delay: 0.35 },
  { x: 62, y: 164, text: 'x-height', delay: 0.42 },
  { x: 102, y: 342, text: 'descender', delay: 0.5 },
]

export function BlueprintPreloader() {
  const [done, setDone] = useState(false)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    const start = performance.now()
    const duration = 1650
    let raf = 0

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setPct(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setDone(true)
          document.documentElement.classList.remove('is-loading')
        }, 180)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('is-loading')
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          role="status"
          aria-label="Loading Shikha Bhadoria's portfolio"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="loader-corner loader-corner--tl">
            <span>shikha bhadoria</span>
            <span>backend systems & applied AI</span>
          </div>
          <div className="loader-corner loader-corner--tr">
            <span>50+ merged PRs</span>
            <span>apache & python ecosystems</span>
          </div>

          <motion.svg
            className="loader-mark"
            viewBox="0 0 1000 420"
            fill="none"
            aria-hidden="true"
          >
            <g className="loader-guides">
              {GUIDES.map((g) => (
                <motion.path
                  key={g.d}
                  d={g.d}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0.45] }}
                  transition={{ duration: 0.85, delay: g.delay }}
                />
              ))}
              <motion.circle
                cx="864"
                cy="252"
                r="34"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              />
            </g>

            {SPECS.map((s) => (
              <motion.text
                key={s.text}
                x={s.x}
                y={s.y}
                className="loader-spec"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 0.6, delay: s.delay }}
              >
                {s.text}
              </motion.text>
            ))}

            <motion.text
              x="140"
              y="280"
              className="loader-word loader-word--outline"
              initial={{ strokeDashoffset: 1400 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              shikha
            </motion.text>

            <motion.text
              x="140"
              y="280"
              className="loader-word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.75 }}
            >
              shikha
            </motion.text>

            <motion.circle
              cx="864"
              cy="252"
              r="22"
              className="loader-dot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.85 }}
            />
          </motion.svg>

          <div className="loader-corner loader-corner--bl">
            <span>portfolio · 2026</span>
            <span>loading spatial experience</span>
          </div>
          <div className="loader-corner loader-corner--br">
            <span className="loader-count">{String(pct).padStart(3, '0')}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
