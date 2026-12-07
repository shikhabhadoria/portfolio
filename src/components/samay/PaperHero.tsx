import { useState } from 'react'
import { ArrowUpRight, Download, FileText, GitPullRequest, Layers, Terminal } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

function BrandMark({ kind }: { kind: 'alancore' | 'delasso' | 'apache' | 'python' }) {
  if (kind === 'alancore') {
    return (
      <svg viewBox="0 0 32 32" className="hero-org-mark" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#242620" />
        <path d="M16 7L24 23H20.2L18.5 19.2H13.5L11.8 23H8L16 7ZM14.7 16.2H17.3L16 13.1L14.7 16.2Z" fill="#f1f0eb" />
        <circle cx="24" cy="9" r="3" fill="#e25531" />
      </svg>
    )
  }
  if (kind === 'delasso') {
    return (
      <svg viewBox="0 0 32 32" className="hero-org-mark" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#e6e4dc" stroke="#242620" strokeWidth="1.5" />
        <path d="M10 9H16.5C20.6 9 23.5 11.9 23.5 16C23.5 20.1 20.6 23 16.5 23H10V9ZM13.4 12.1V19.9H16.3C18.6 19.9 20.1 18.3 20.1 16C20.1 13.7 18.6 12.1 16.3 12.1H13.4Z" fill="#242620" />
      </svg>
    )
  }
  if (kind === 'apache') {
    return (
      <svg viewBox="0 0 32 32" className="hero-org-mark" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#e25531" />
        <path d="M21.5 6.5C16.5 9.5 12.2 15.2 10.5 24.5C13.8 21.8 18.2 18.2 22.5 11.5C23.2 9.5 22.8 7.5 21.5 6.5Z" fill="#fff" />
        <path d="M10.5 24.5L8.5 26.5M14.5 18.5L19.5 17.5" stroke="#242620" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 32 32" className="hero-org-mark" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#242620" />
      <path d="M15.8 7C12.2 7 11.5 8.6 11.5 10.5V12.5H16V13.5H9.8C7.8 13.5 6.5 15 6.5 17.8C6.5 20.6 7.8 22 9.8 22H11.5V19.8C11.5 17.8 13 16.3 15 16.3H19C20.6 16.3 21.8 15.1 21.8 13.5V10.5C21.8 8.4 20 7 15.8 7Z" fill="#f1f0eb" />
      <circle cx="19.5" cy="21.5" r="3.2" fill="#4f9d69" />
    </svg>
  )
}

const ORGS: { name: string; kind: 'alancore' | 'delasso' | 'apache' | 'python'; badge?: string }[] = [
  { name: 'Alan Core', kind: 'alancore' },
  { name: 'Delasso', kind: 'delasso' },
  { name: 'Apache NuttX & Beam', kind: 'apache' },
  { name: 'Python & SageMath', kind: 'python', badge: '50+ merged PRs' },
]

const LAYERS = [
  {
    code: '01 / APPLIED AI & ETL INGESTION',
    tech: 'Gemini · Zod · Python',
    tint: '#e25531',
    desc: 'Multimodal PDF/image invoice & catalog extraction with strict 10 MB MIME caps, Zod schema gates, and idempotency keys.',
  },
  {
    code: '02 / TRANSACTIONAL SQL & REST CORE',
    tech: 'PostgreSQL · Prisma · Node.js',
    tint: '#68c786',
    desc: 'Double-entry GST ledgers across 30+ retail shops; composite B-tree indexes & GROUP BY ROLLUP cut daily close from 40m to <10m.',
  },
  {
    code: '03 / KERNEL & DISTRIBUTED OPEN SOURCE',
    tech: 'C · Apache NuttX · Beam · Sage',
    tint: '#7aa2f7',
    desc: '50+ merged PRs: lockless ipfilter fast paths & POSIX libc bounds in C, Beam YAML timestamp transforms, and 25+ country calendars.',
  },
]

const PR_STREAM = [
  { repo: 'apache/nuttx#22961', title: 'libc/misc: Scan from next zero bit in bitmap_find_free_region', lang: 'C' },
  { repo: 'apache/nuttx#22938', title: "libc/unistd: Fix optind, '-' arguments & bounds in getopt_long", lang: 'C' },
  { repo: 'apache/beam#41392', title: '[Python/YAML] Support ISO-8601 & datetime in AssignTimestamps', lang: 'Python' },
  { repo: 'sagemath/sage#43225', title: 'Keep lightest parallel edge in multigraph minimum spanning trees', lang: 'Python' },
  { repo: 'vacanza/holidays#4425', title: 'Nasdaq Stockholm, JPX & ICE Futures Europe market calendars (41+ PRs)', lang: 'Python' },
]

export function PaperHero({ onOpenResume }: { onOpenResume: () => void }) {
  const [consoleTab, setConsoleTab] = useState<'topology' | 'prs'>('topology')

  return (
    <header className="hero paper-grain" id="overview">
      <nav className="hero-nav" aria-label="Primary">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/shikha-avatar.jpg"
            alt={shikhaProfile.name}
            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--color-line)' }}
          />
          <span style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap' }}>shikha bhadoria.</span>
        </div>

        <ul className="hero-nav-links">
          <li><a href="#work">work</a></li>
          <li><a href="#experience">experience</a></li>
          <li><a href="#contact">contact</a></li>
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

        <a href={`mailto:${shikhaProfile.email}`} className="hero-say-hey" style={{ whiteSpace: 'nowrap' }}>
          <span>get in touch</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </nav>


      <div className="tech-hero-grid">
        <div>
          <div className="tech-badge-pill">
            <span className="tech-badge-dot" />
            <span>Software Engineer · Backend Systems & Applied AI</span>
          </div>

          <h1 className="tech-hero-title">
            Shikha Bhadoria
            <span className="tech-hero-subtitle">
              Transactional backends, structured AI pipelines & open source.
            </span>
          </h1>

          <p className="tech-hero-summary">{shikhaProfile.summary}</p>

          <div className="tech-hero-actions">
            <button type="button" onClick={onOpenResume} className="tech-btn-primary">
              <FileText size={15} />
              <span>Resume</span>
            </button>
            <a href={shikhaProfile.cvPdfUrl} download="Shikha-Bhadoria-CV.pdf" className="tech-btn-secondary">
              <Download size={15} />
              <span>Download PDF</span>
            </a>
            <a href={shikhaProfile.githubUrl} target="_blank" rel="noopener noreferrer" className="tech-btn-secondary">
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>
            <a href={shikhaProfile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="tech-btn-secondary">
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="arch-console">
          <div className="arch-console-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
              <span style={{ marginLeft: 8, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: '#a8a69e' }}>
                shikha@systems-arch:~
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setConsoleTab('topology')}
                className={`arch-console-tab${consoleTab === 'topology' ? ' is-on' : ''}`}
              >
                <Layers size={11} style={{ display: 'inline', marginRight: 4 }} />
                Architecture
              </button>
              <button
                type="button"
                onClick={() => setConsoleTab('prs')}
                className={`arch-console-tab${consoleTab === 'prs' ? ' is-on' : ''}`}
              >
                <GitPullRequest size={11} style={{ display: 'inline', marginRight: 4 }} />
                50+ PRs
              </button>
            </div>
          </div>

          <div style={{ padding: 18 }}>
            {consoleTab === 'topology' ? (
              <div style={{ display: 'grid', gap: 10 }}>
                {LAYERS.map((l) => (
                  <div key={l.code} className="arch-layer-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: l.tint }}>
                      <span>{l.code}</span>
                      <span>{l.tech}</span>
                    </div>
                    <p style={{ marginTop: 5, fontSize: 12.5, color: '#dedcd5', lineHeight: 1.5 }}>{l.desc}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 8 }}>
                {PR_STREAM.map((pr) => (
                  <div key={pr.repo} className="arch-pr-row">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#e25531' }}>{pr.repo}</div>
                      <div style={{ fontSize: 12.5, color: '#e8e6df', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {pr.title}
                      </div>
                    </div>
                    <span style={{ flexShrink: 0, padding: '2px 8px', borderRadius: 5, background: '#2e2d28', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#68c786' }}>
                      {pr.lang}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid #2e2d28', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#9c9a92' }}>
              <span>
                <Terminal size={12} style={{ display: 'inline', marginRight: 5, color: '#e25531' }} />
                Scroll down to enter 3D VR Systems Lab
              </span>
              <a href="#work" style={{ color: '#e25531', textDecoration: 'underline' }}>Enter VR ↓</a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-context" style={{ borderTop: '1px solid var(--color-line)' }}>
        <p className="section-label">Experience & Open Source</p>
        <ul className="hero-orgs" aria-label="Places I’ve built">
          {ORGS.map((o) => (
            <li key={o.name} className={`hero-org${o.badge ? ' hero-org--current' : ''}`}>
              <BrandMark kind={o.kind} />
              <span className="hero-org-name" style={{ fontSize: 'clamp(20px, 1.75vw, 27px)' }}>
                {o.name}
              </span>
              {o.badge && (
                <span className="hero-org-now">
                  <span className="hero-org-now-dot" aria-hidden="true" />
                  {o.badge}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
