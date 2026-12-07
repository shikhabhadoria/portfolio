import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, Phone } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

export function OutroAndSummitFooter({ onOpenResume }: { onOpenResume: () => void }) {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)

  function copyText(kind: 'email' | 'phone', val: string) {
    navigator.clipboard.writeText(val)
    setCopied(kind)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <footer id="contact" className="clean-footer paper-grain">
      <div className="clean-contact-grid">
        <div>
          <p className="section-label" style={{ color: 'var(--color-ink-dim)' }}>
            03 / Contact & Direct Channels
          </p>
          <h2
            style={{
              marginTop: 12,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(42px, 5.2vw, 72px)',
              fontWeight: 400,
              lineHeight: 0.98,
              letterSpacing: '-0.02em',
            }}
          >
            Let’s build something{' '}
            <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>reliable.</em>
          </h2>
          <p style={{ marginTop: 16, fontSize: 15.5, lineHeight: 1.65, color: 'var(--color-ink-dim)', maxWidth: '46ch' }}>
            Available for software engineering roles, backend & applied AI systems work, and open-source collaboration.
          </p>

          <div className="tech-hero-actions">
            <button type="button" onClick={onOpenResume} className="tech-btn-primary">
              <FileText size={16} />
              <span>Preview Resume</span>
            </button>
            <a href={shikhaProfile.cvPdfUrl} download="Shikha-Bhadoria-CV.pdf" className="tech-btn-secondary">
              <Download size={16} />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        <div className="clean-contact-card">
          <div className="clean-contact-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <Mail size={18} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-ink-dim)' }}>EMAIL</div>
                <a href={`mailto:${shikhaProfile.email}`} style={{ fontSize: 15, fontWeight: 600, wordBreak: 'break-all' }}>
                  {shikhaProfile.email}
                </a>
              </div>
            </div>
            <button type="button" onClick={() => copyText('email', shikhaProfile.email)} className="tech-btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }}>
              {copied === 'email' ? <Check size={13} color="#4f9d69" /> : <Copy size={13} />}
              <span>{copied === 'email' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="clean-contact-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Phone size={18} style={{ color: '#4f9d69', flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-ink-dim)' }}>PHONE</div>
                <a href={`tel:${shikhaProfile.phone.replace(/\s+/g, '')}`} style={{ fontSize: 15, fontWeight: 600 }}>
                  {shikhaProfile.phone}
                </a>
              </div>
            </div>
            <button type="button" onClick={() => copyText('phone', shikhaProfile.phone)} className="tech-btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }}>
              {copied === 'phone' ? <Check size={13} color="#4f9d69" /> : <Copy size={13} />}
              <span>{copied === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            <a
              href={shikhaProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', borderRight: '1px solid var(--color-line)', fontSize: 13.5, fontWeight: 600 }}
            >
              <span>GitHub (@{shikhaProfile.githubHandle})</span>
              <ArrowUpRight size={16} color="var(--color-accent)" />
            </a>
            <a
              href={shikhaProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', fontSize: 13.5, fontWeight: 600 }}
            >
              <span>LinkedIn (in/{shikhaProfile.linkedinHandle})</span>
              <ArrowUpRight size={16} color="var(--color-accent)" />
            </a>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '48px auto 0', paddingTop: 22, borderTop: '1px solid var(--color-line)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, fontSize: 12.5, color: 'var(--color-ink-dim)' }}>
        <span>© {new Date().getFullYear()} Shikha Bhadoria · Software Engineer</span>
        <a href="#overview" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>Back to top ↑</a>
      </div>
    </footer>
  )
}
