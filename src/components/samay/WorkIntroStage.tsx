import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const MiniHeadset3D = lazy(() => import('./MiniHeadset3D'))

const BEATS = [
  {
    from: 0,
    to: 0.46,
    underline: true,
    lines: [
      [{ text: 'welcome' }, { text: 'to' }, { text: 'my' }],
      [
        { text: 'work', className: 'intro-accent' },
        { text: 'section.', className: 'intro-accent' },
      ],
    ],
  },
  {
    from: 0.43,
    to: 1,
    lines: [
      [{ text: 'but' }, { text: 'first' }],
      [{ text: 'put' }, { text: 'these' }, { text: 'on.' }],
    ],
  },
]

function KineticWord({
  word,
  progress,
  start,
  end,
}: {
  word: { text: string; className?: string }
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.12, 1])
  const yEm = useTransform(progress, [start, end], [0.18, 0])
  const blurPx = useTransform(progress, [start, end], [6, 0])
  const y = useTransform(yEm, (v) => `${v}em`)
  const filter = useTransform(blurPx, (v) => `blur(${v}px)`)

  return (
    <motion.span
      className={`intro-word ${word.className ?? ''}`}
      style={{ opacity, y, filter }}
    >
      {word.text}
    </motion.span>
  )
}

function BeatBlock({
  beat,
  idx,
  scrollYProgress,
  underlineLen,
  showGlyph,
}: {
  beat: (typeof BEATS)[number]
  idx: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
  underlineLen: ReturnType<typeof useTransform<number, number>>
  showGlyph: boolean
}) {
  const isLast = idx === BEATS.length - 1
  const beatOpacity = useTransform(
    scrollYProgress,
    isLast ? [beat.from, beat.from + 0.06, 0.84, 0.96] : [beat.from, beat.from + 0.05, beat.to - 0.05, beat.to],
    [idx === 0 ? 1 : 0, 1, 1, 0]
  )
  const beatY = useTransform(
    scrollYProgress,
    [beat.from, beat.from + 0.05, beat.to - 0.05, beat.to],
    [idx === 0 ? 0 : 40, 0, 0, isLast ? 0 : -50]
  )
  const beatScale = useTransform(
    scrollYProgress,
    isLast ? [0.78, 0.96] : [beat.to - 0.05, beat.to],
    [1, isLast ? 3.1 : 0.97]
  )

  const flatWords = beat.lines.flat()
  const span = (beat.to - beat.from) * 0.52
  const step = span / flatWords.length
  let wordCounter = 0

  return (
    <motion.div
      className={`intro-beat${isLast ? ' intro-beat--zoom' : ''}`}
      style={{ opacity: beatOpacity, y: beatY, scale: beatScale }}
    >
      {beat.lines.map((line, li) => (
        <div key={li} className="intro-line">
          {line.map((w) => {
            const s = beat.from + wordCounter * step
            wordCounter++
            return (
              <KineticWord
                key={`${li}-${w.text}`}
                word={w}
                progress={scrollYProgress}
                start={s}
                end={s + step * 1.4}
              />
            )
          })}
        </div>
      ))}

      {beat.underline && (
        <svg viewBox="0 0 400 22" className="intro-underline" fill="none" preserveAspectRatio="none">
          <motion.path
            d="M4 14c40-10 70 6 112 2s64-12 104-6 62 10 96 4 52-8 80-4"
            stroke="var(--color-accent)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ pathLength: underlineLen }}
          />
        </svg>
      )}

      {isLast && (
        <span className="intro-glyph">
          <motion.span
            className="intro-glyph-in"
            initial={false}
            animate={
              showGlyph
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.4, rotate: -25 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={null}>
              <MiniHeadset3D active={showGlyph} />
            </Suspense>
          </motion.span>
        </span>
      )}
    </motion.div>
  )
}

export function WorkIntroStage() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const stageOpacity = useTransform(scrollYProgress, [0, 0.88, 0.98], [1, 1, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0])
  const underlineLen = useTransform(scrollYProgress, [0.18, 0.36], [0, 1])
  const [showGlyph, setShowGlyph] = useState(false)

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setShowGlyph(v >= 0.56)
    })
  }, [scrollYProgress])

  return (
    <section ref={sectionRef} className="intro" aria-label="Intro to featured work">
      <p className="sr-only">Welcome to my work section. But first, put these on.</p>
      <motion.div
        data-scroll-stage="true"
        className="intro-stage paper-grain"
        style={{ opacity: stageOpacity }}
        aria-hidden="true"
      >
        {BEATS.map((beat, idx) => (
          <BeatBlock
            key={idx}
            beat={beat}
            idx={idx}
            scrollYProgress={scrollYProgress}
            underlineLen={underlineLen}
            showGlyph={showGlyph}
          />
        ))}

        <motion.p className="intro-hint" style={{ opacity: hintOpacity }}>
          keep scrolling <span>↓</span>
        </motion.p>
      </motion.div>
    </section>
  )
}
