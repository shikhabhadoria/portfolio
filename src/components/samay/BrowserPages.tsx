import { useState } from 'react'
import { shikhaProfile } from '@/data/profileData'
import { experienceData } from '@/data/experienceData'
import { openSourceFoundations } from '@/data/openSourceData'
import { skillGroups } from '@/data/skillsData'

export function BrowserAboutPage() {
  return (
    <div className="page page-about">
      <div className="page-about-photo">
        <div className="page-photo-frame">
          <img src="/shikha-avatar.jpg" alt={shikhaProfile.name} />
        </div>
        <p className="hand page-photo-note">backend systems & applied AI ↗</p>
      </div>

      <div className="page-about-copy">
        <p className="page-kicker">about me</p>
        <h3 className="page-title">
          architecting <em>transactional backends</em> & structured AI pipelines.
        </h3>
        <p className="page-lede">{shikhaProfile.summary}</p>

        <ul className="page-traits">
          <li className="chip chip--orange">50+ merged upstream PRs</li>
          <li className="chip chip--green">40m → &lt;10m SQL rollups</li>
          <li className="chip chip--blue">B.Tech CSE (AI/ML) · 8.71 CGPA</li>
        </ul>

        <p className="page-meta">
          based in {shikhaProfile.location} ·{' '}
          <a href={`mailto:${shikhaProfile.email}`}>{shikhaProfile.email}</a>
        </p>
      </div>
    </div>
  )
}

export function BrowserWorkLogPage({ onOpenResume }: { onOpenResume: () => void }) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="page page-work">
      <p className="page-kicker">work log</p>
      <h3 className="page-title">
        where I’ve <em>been building.</em>
      </h3>

      <ul className="worklog">
        {experienceData.map((e, idx) => {
          const isOpen = expandedId === e.id
          return (
            <li
              key={e.id}
              className={idx === 0 ? 'is-now' : undefined}
              onClick={() => setExpandedId(isOpen ? null : e.id)}
              style={{ cursor: 'pointer', flexWrap: 'wrap' }}
            >
              <span className="worklog-index">{String(idx + 1).padStart(2, '0')}</span>
              <span className="hero-org-mark hero-org-mark--mono">{e.company[0]}</span>
              <span className="worklog-org">{e.company}</span>
              <span className="worklog-role">{e.role}</span>
              <span className="worklog-when">{e.period}</span>
              {isOpen && (
                <div style={{ gridColumn: '1 / -1', marginTop: 12, paddingLeft: 12 }}>
                  {e.bullets.map((b, bi) => (
                    <p key={bi} style={{ fontSize: 13, color: '#3f3e3c', marginBottom: 6 }}>
                      • {b}
                    </p>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="page-work-foot">
        <span className="hand">click any role to expand · full CV in one PDF →</span>
        <button type="button" onClick={onOpenResume} className="page-btn">
          open resume ↗
        </button>
      </div>
    </div>
  )
}


export function BrowserOpenSourcePage() {
  return (
    <div className="page page-work">
      <p className="page-kicker">open source</p>
      <h3 className="page-title">
        50+ merged PRs across <em>Apache & Python.</em>
      </h3>

      <div style={{ display: 'grid', gap: 16, marginTop: 12 }}>
        {openSourceFoundations.map((f) => (
          <div key={f.id} style={{ background: '#fff', border: '1px solid var(--color-line)', borderRadius: 14, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <strong style={{ fontSize: 16 }}>{f.foundation}</strong>
              <a href={f.queryUrl} target="_blank" rel="noopener noreferrer" className="page-btn">
                {f.prCountBadge} ↗
              </a>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--color-ink-dim)', marginTop: 8 }}>{f.cvSummary}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BrowserEducationAndStackPage() {
  const edu = shikhaProfile.education
  return (
    <div className="page page-work" id="education">
      <p className="page-kicker">education & technical stack</p>
      <h3 className="page-title">
        academic foundation & <em>core stack.</em>
      </h3>

      <div style={{ background: '#fff', border: '1px solid var(--color-line)', borderRadius: 14, padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'center' }}>
        <div>
          <span className="chip chip--green" style={{ display: 'inline-flex', marginBottom: 6 }}>
            CGPA: {edu.cgpa} · {edu.period}
          </span>
          <h4 style={{ fontSize: 17, fontWeight: 600 }}>{edu.institution}</h4>
          <p style={{ fontSize: 13.5, color: 'var(--color-ink-dim)', marginTop: 4 }}>{edu.degree}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {edu.coreFocus.map((c) => (
            <span key={c} style={{ fontSize: 11, padding: '4px 9px', borderRadius: 999, background: '#f1f0eb' }}>
              {c}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10, marginTop: 12 }}>
        {skillGroups.map((g) => (
          <div key={g.id} style={{ background: '#fff', border: '1px solid var(--color-line)', borderRadius: 12, padding: 12 }}>
            <strong style={{ fontSize: 13 }}>{g.category}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
              {g.items.map((it) => (
                <span key={it.name} style={{ fontSize: 10.5, padding: '2px 7px', borderRadius: 6, background: '#f6f5f0' }}>
                  {it.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
