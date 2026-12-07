import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { shikhaProfile } from '@/data/profileData'

const POLAROIDS = [
  { src: '/shikha-avatar.jpg', alt: 'Shikha Bhadoria', caption: 'architecting reliable backends.', tilt: -7 },
  { src: '/covers/polaroid-oss.svg', alt: '50+ Merged PRs', caption: '50+ merged PRs: Apache & Python.', tilt: 3 },
  { src: '/covers/polaroid-arch.svg', alt: 'SQL B-Tree Rollup', caption: '40m → <10m SQL ledger rollups.', tilt: -4 },
]

const ORGS = [
  { name: 'Alan Core Systems', badge: 'A', current: true },
  { name: 'Delasso Clothing', badge: 'D', current: false },
  { name: 'Apache Software Foundation', badge: 'ASF', current: false },
  { name: 'Python Software Foundation', badge: 'PSF', current: false },
]

function HoverWord({ label, title, sub, color, tilt }: { label: string; title: string; sub: string; color: string; tilt: number }) {
  const [open, setOpen] = useState(false)
  return (
    <span
      className="hero-hoverword"
      tabIndex={0}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {label}
      <AnimatePresence>
        {open && (
          <motion.span
            className="hero-hoverword-pop"
            style={{ width: 176, marginLeft: -88 }}
            initial={{ opacity: 0, y: 14, scale: 0.4, rotate: tilt * 3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
            exit={{ opacity: 0, y: 10, scale: 0.6, rotate: tilt * 2 }}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 176 96" fill="none">
              <rect x="2" y="2" width="172" height="92" rx="10" fill="#fff" stroke="#d3d3c8" strokeWidth="1.5" />
              <circle cx="14" cy="14" r="3" fill="#ff5f57" />
              <circle cx="24" cy="14" r="3" fill="#febc2e" />
              <circle cx="34" cy="14" r="3" fill="#28c840" />
              <rect x="14" y="28" width="148" height="26" rx="5" fill="#f3f2ee" />
              <circle cx="26" cy="41" r="4" fill={color} />
              <text x="36" y="45" fill="#242620" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">{title}</text>
              <text x="16" y="74" fill="#6f7168" fontSize="10" fontFamily="monospace">{sub}</text>
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}


export function PaperHero({ onOpenResume }: { onOpenResume: () => void }) {
  const [activePolaroid, setActivePolaroid] = useState<number | null>(null)

  return (
    <header className="hero paper-grain" id="overview">
      <nav className="hero-nav" aria-label="Primary">
        <ul className="hero-nav-links">
          <li><a href="#work">work</a></li>
          <li><a href="#experience">about me</a></li>
          <li>
            <a
              href={shikhaProfile.cvPdfUrl}
              onClick={(e) => {
                e.preventDefault()
                onOpenResume()
              }}
              className="hero-nav-resume"
            >
              <span>resume</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
              </svg>
            </a>
          </li>
        </ul>
        <a href={`mailto:${shikhaProfile.email}`} className="hero-say-hey">
          <span>say hey</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </nav>

      <div className="hero-eyebrow">
        <p className="section-label">Backend systems & applied AI engineer</p>
      </div>

      <div className="hero-stage">
        <div className="hero-intro-row">
          <div className="hero-intro-wrap">
            <p className="hero-intro">hey, I’m</p>
            <svg viewBox="0 0 220 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="hero-squiggle">
              <path d="M3 11c18-9 30 8 48 2s28-11 46-3 30 9 47 1 32-8 52 1 18 4 21 3" />
            </svg>
          </div>
        </div>

        <h1 className="hero-name">
          <span className="hero-name-word">
            shikha
            <span className="hero-wordmark-baseline" aria-hidden="true" />
          </span>
          <span className="hero-dot" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" stroke="var(--color-paper)" strokeWidth="2.6" strokeLinecap="round" className="hero-dot-face">
              <circle cx="14" cy="16" r="1.6" fill="var(--color-paper)" stroke="none" />
              <circle cx="26" cy="16" r="1.6" fill="var(--color-paper)" stroke="none" />
              <path d="M12 24c2.6 4 13.4 4 16 0" />
            </svg>
          </span>
        </h1>

        <div className="hero-pinboard">
          {POLAROIDS.map((p, i) => {
            const isActive = activePolaroid === i
            return (
              <motion.figure
                key={p.caption}
                className={`hero-polaroid hero-polaroid--${i + 1}`}
                initial={false}
                animate={{
                  rotate: isActive ? 0 : p.tilt,
                  scale: isActive ? 1.14 : 1,
                  y: isActive ? -22 : 0,
                  zIndex: isActive ? 10 : i + 1,
                }}
                whileHover={isActive ? undefined : { rotate: p.tilt * 0.35, y: -8, zIndex: 9 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                onClick={() => setActivePolaroid(isActive ? null : i)}
                role="button"
                tabIndex={0}
              >
                <div className="hero-polaroid-window">
                  <img src={p.src} alt={p.alt} draggable={false} />
                </div>
                <figcaption className="hero-polaroid-caption">{p.caption}</figcaption>
              </motion.figure>
            )
          })}
          <p className="hero-hand" aria-hidden="true">
            <svg viewBox="0 0 60 90" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="hero-arrow">
              <path d="M8 86c22-8 34-26 30-46-2-10-8-20-8-32" />
              <path d="M20 18l10-12 10 12" />
            </svg>
            <span>click to inspect</span>
          </p>
        </div>
      </div>

      <div className="hero-foot">
        <p className="hero-statement">
          I architect backend systems.
          <br />I also make AI pipelines <em className="font-serif italic text-[var(--color-accent-ink)]">reliable</em>.
        </p>
        <div className="hero-blurb">
          <p>
            <HoverWord label="Transactional APIs" title="PostgreSQL & Prisma" sub="40m → <10m B-Tree Rollup" color="#e25531" tilt={-4} />,{' '}
            <HoverWord label="structured AI pipelines" title="Gemini + Zod Gate" sub="10MB MIME + ACID Upsert" color="#4f9d69" tilt={3} /> & upstream{' '}
            <HoverWord label="open source" title="50+ Merged PRs" sub="Apache NuttX · Beam · Python" color="#2f5bd3" tilt={-3} />.
          </p>
        </div>
      </div>

      <div className="hero-context">
        <p className="section-label">Experiences & Ecosystems</p>
        <ul className="hero-orgs" aria-label="Places I’ve built">
          {ORGS.map((o) => (
            <li key={o.name} className={`hero-org${o.current ? ' hero-org--current' : ''}`}>
              <span className="hero-org-mark hero-org-mark--mono" aria-hidden="true">{o.badge}</span>
              <span className="hero-org-name">{o.name}</span>
              {o.current && (
                <span className="hero-org-now">
                  <span className="hero-org-now-dot" aria-hidden="true" />
                  recent internship
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
