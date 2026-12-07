import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import { experienceData } from '@/data/experienceData'
import { flagshipProjects } from '@/data/projectsData'
import { openSourceFoundations } from '@/data/openSourceData'

export function CvDossierModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const [view, setView] = useState<'pdf' | 'summary'>('pdf')

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open) {
      if (!d.open) d.showModal()
    } else if (d.open) {
      d.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="case-overlay"
      aria-label="Shikha Bhadoria Resume"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={onClose}
    >
      <div className="case-overlay-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 14, color: 'var(--color-ink)' }}>
            {shikhaProfile.name} · Resume
          </strong>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={() => setView('pdf')}
              className={`arch-console-tab${view === 'pdf' ? ' is-on' : ''}`}
            >
              <FileText size={12} style={{ display: 'inline', marginRight: 4 }} />
              PDF View
            </button>
            <button
              type="button"
              onClick={() => setView('summary')}
              className={`arch-console-tab${view === 'summary' ? ' is-on' : ''}`}
            >
              Overview
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a
            href={shikhaProfile.cvPdfUrl}
            download="Shikha-Bhadoria-CV.pdf"
            className="tech-btn-primary"
            style={{ padding: '7px 14px', fontSize: 12, textDecoration: 'none' }}
          >
            <Download size={13} />
            <span>Download PDF</span>
          </a>
          <a
            href={shikhaProfile.cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tech-btn-secondary"
            style={{ padding: '7px 12px', fontSize: 12, textDecoration: 'none' }}
          >
            <span>Open Tab</span>
            <ArrowUpRight size={13} />
          </a>
          <button type="button" onClick={onClose} aria-label="Close resume">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <div className="case-overlay-scroll paper-grain" style={{ padding: '20px 24px' }}>
        {view === 'pdf' ? (
          <div
            style={{
              maxWidth: 1120,
              margin: '0 auto',
              height: 'calc(100vh - 130px)',
              borderRadius: 14,
              overflow: 'hidden',
              border: '1px solid var(--color-line)',
              background: '#fff',
            }}
          >
            <iframe
              src={shikhaProfile.cvPdfUrl}
              title="Shikha Bhadoria CV PDF"
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          </div>
        ) : (
          <div style={{ maxWidth: 1040, margin: '0 auto', display: 'grid', gap: 16, paddingBottom: 32 }}>
            <div className="bcard">
              <div className="bpage-kicker">Summary</div>
              <p style={{ marginTop: 8, fontSize: 15, lineHeight: 1.65 }}>{shikhaProfile.summary}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {experienceData.map((e) => (
                <div key={e.id} className="bcard">
                  <div className="bpage-kicker">{e.period} · {e.location}</div>
                  <h4 style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{e.role} @ {e.company}</h4>
                  <p style={{ fontSize: 13.5, color: 'var(--color-ink-dim)', marginTop: 6 }}>{e.summary}</p>
                </div>
              ))}
              {openSourceFoundations.map((o) => (
                <div key={o.id} className="bcard">
                  <div className="bpage-kicker">{o.prCountBadge}</div>
                  <h4 style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{o.foundation}</h4>
                  <p style={{ fontSize: 13.5, color: 'var(--color-ink-dim)', marginTop: 6 }}>{o.cvSummary}</p>
                </div>
              ))}
              {flagshipProjects.map((p) => (
                <div key={p.id} className="bcard">
                  <h4 style={{ fontSize: 17, fontWeight: 700 }}>{p.title}</h4>
                  <p style={{ fontSize: 13.5, color: 'var(--color-ink-dim)', marginTop: 6 }}>{p.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
