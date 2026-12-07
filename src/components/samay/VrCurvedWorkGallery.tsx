import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useScroll } from 'framer-motion'
import { WebGLBendStage } from './WebGLBendStage'
import { VR_FEATURED_WORK, type VrWorkItem } from '@/data/vrWorkData'
import { additionalProjects } from '@/data/projectsData'

const RAIL_MQ =
  '(min-width: 1024px) and (min-height: 601px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function subscribeMq(cb: () => void) {
  const m = window.matchMedia(RAIL_MQ)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}

function WorkCard({
  project,
  index,
  layout = 'rail',
  onSelect,
}: {
  project: VrWorkItem
  index: number
  layout?: 'rail' | 'stacked'
  onSelect: (p: VrWorkItem) => void
}) {
  return (
    <article
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className={`work-card${layout === 'stacked' ? ' work-card--stacked' : ''}`}
    >
      <div className="work-card-header" data-paint="panel">
        <div className="work-card-heading">
          <h3 className="work-card-title" data-paint="text">{project.title}</h3>
          <p className="work-card-context" data-paint="text">{project.context}</p>
        </div>

        <div className="work-card-meta">
          <ul className="work-card-tags">
            {project.tags.map((t) => (
              <li key={t} data-paint="text" data-paint-box="solid">{t}</li>
            ))}
          </ul>
          {project.attribution && (
            <p className="work-card-attribution" data-paint="text">{project.attribution}</p>
          )}
        </div>
      </div>

      <div className="work-card-media" data-paint="media" data-paint-box="solid">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
        {project.video && (
          <video src={project.video} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />
        )}
      </div>
    </article>
  )
}

function MoreWorkPanel({ layout = 'rail' }: { layout?: 'rail' | 'stacked' }) {
  return (
    <div className={`more-work more-work--${layout}`}>
      <h3 className="more-work-title" data-paint="text">More work & repositories</h3>
      <ul className="more-work-list">
        {additionalProjects.map((item) => (
          <li key={item.id} className="more-work-item" data-paint="rule">
            <a href={item.codeUrl} target="_blank" rel="noopener noreferrer" className="more-work-row" data-paint="panel">
              <span className="more-work-body">
                <span className="more-work-project" data-paint="text">{item.title}</span>
                <span className="more-work-tags" data-paint="text">{item.category} · {item.stack.join(' · ')}</span>
              </span>
              <span className="more-work-arrow" data-paint="text" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function VrCurvedWorkGallery({ onSelectProject }: { onSelectProject: (p: VrWorkItem) => void }) {
  const isRail = useSyncExternalStore(subscribeMq, () => window.matchMedia(RAIL_MQ).matches, () => false)
  const scrollWrapRef = useRef<HTMLDivElement | null>(null)
  const railElRef = useRef<HTMLDivElement | null>(null)
  const travelRef = useRef(0)
  const [railNode, setRailNode] = useState<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: scrollWrapRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (railElRef.current) railElRef.current.scrollLeft = v * travelRef.current
    })
  }, [scrollYProgress])

  useLayoutEffect(() => {
    const wrap = scrollWrapRef.current
    const rail = railElRef.current
    if (!wrap || !rail || rail !== railNode) return

    const measure = () => {
      const dist = Math.max(0, rail.scrollWidth - rail.clientWidth)
      travelRef.current = dist
      wrap.style.setProperty('--work-travel', `${dist}px`)
      rail.scrollLeft = scrollYProgress.get() * dist
    }

    const ro = new ResizeObserver(measure)
    ro.observe(rail)
    if (rail.firstElementChild) ro.observe(rail.firstElementChild)
    measure()
    return () => ro.disconnect()
  }, [scrollYProgress, railNode])

  if (!isRail) {
    return (
      <div className="work-departure">
        <section id="work" className="dark-register work-stacked">
          <h2 className="section-label work-stacked-label">01 / Featured work</h2>
          {VR_FEATURED_WORK.map((p, i) => (
            <WorkCard key={p.id} project={p} index={i} layout="stacked" onSelect={onSelectProject} />
          ))}
          <MoreWorkPanel layout="stacked" />
        </section>
      </div>
    )
  }

  return (
    <div className="work-departure">
      <div id="work" ref={scrollWrapRef} className="work-scroll">
        <div data-scroll-stage="true" className="dark-register work-stage">
          <h2 className="section-label work-stage-label">01 / Featured work</h2>
          <WebGLBendStage railRef={railElRef} onRailChange={setRailNode} className="h-full w-full">
            <div className="work-rail">
              {VR_FEATURED_WORK.map((p, i) => (
                <WorkCard key={p.id} project={p} index={i} onSelect={onSelectProject} />
              ))}
              <MoreWorkPanel />
            </div>
          </WebGLBendStage>
          <a href="#experience" className="tabular work-stage-skip">SKIP AHEAD →</a>
        </div>
      </div>
    </div>
  )
}
