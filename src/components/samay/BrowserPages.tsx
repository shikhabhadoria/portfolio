import { useState } from 'react'
import { ArrowUpRight, ChevronDown, FileText } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import { experienceData } from '@/data/experienceData'
import { openSourceFoundations } from '@/data/openSourceData'
import { skillGroups } from '@/data/skillsData'

const PILLARS = [
  {
    code: '01 / BACKEND & APIS',
    title: 'Transactional REST & Database Systems',
    detail: 'Node.js, Express, TypeScript, and PostgreSQL/MongoDB schemas with tenant isolation, JWT/RBAC, and idempotent webhooks.',
  },
  {
    code: '02 / APPLIED AI & ETL',
    title: 'Schema-Validated AI Ingestion Pipelines',
    detail: 'Gemini multimodal PDF/image extraction paired with strict Zod validation, MIME gates, and single-transaction Python ETL upserts.',
  },
  {
    code: '03 / UPSTREAM OPEN SOURCE',
    title: '50+ Merged PRs Across Apache & Python',
    detail: 'Apache NuttX RTOS kernel & POSIX libc patches in C, Apache Beam Python SDK/YAML transforms, vacanza/holidays, and SageMath.',
  },
  {
    code: '04 / CLOUD & INFRASTRUCTURE',
    title: 'Production Linux, Docker & AWS Deployments',
    detail: 'Multi-stage Docker containers deployed on AWS EC2, RDS PostgreSQL, and S3 behind Caddy HTTPS with automated Prisma migrations.',
  },
]

export function BrowserAboutPage({ onOpenResume }: { onOpenResume?: () => void }) {
  return (
    <div className="bpage">
      <div className="bpage-head">
        <div>
          <p className="bpage-kicker">01 / Engineering Profile</p>
          <h3 className="bpage-title">Backend Systems & Applied AI Engineer</h3>
        </div>
        {onOpenResume && (
          <button type="button" onClick={onOpenResume} className="tech-btn-primary" style={{ padding: '8px 16px', fontSize: 12.5 }}>
            <FileText size={14} />
            <span>Open Resume</span>
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, alignItems: 'start' }}>
        <div className="bcard" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img
              src="/shikha-avatar.jpg"
              alt={shikhaProfile.name}
              style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'cover', border: '1px solid var(--color-line)' }}
            />
            <div>
              <h4 style={{ fontSize: 18, fontWeight: 700 }}>{shikhaProfile.name}</h4>
              <p style={{ fontSize: 13, color: 'var(--color-ink-dim)' }}>{shikhaProfile.location}</p>
              <span className="bpill bpill-accent" style={{ marginTop: 6 }}>50+ Merged Upstream PRs</span>
            </div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--color-ink-dim)' }}>
            {shikhaProfile.summary}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 6, borderTop: '1px solid var(--color-line)' }}>
            <a href={shikhaProfile.githubUrl} target="_blank" rel="noopener noreferrer" className="bpill">
              GitHub (@{shikhaProfile.githubHandle}) ↗
            </a>
            <a href={shikhaProfile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="bpill">
              LinkedIn ↗
            </a>
            <a href={`mailto:${shikhaProfile.email}`} className="bpill">
              {shikhaProfile.email}
            </a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {PILLARS.map((p) => (
            <div key={p.code} className="bcard" style={{ padding: 16 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--color-accent-ink)', fontWeight: 600 }}>
                {p.code}
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 600, marginTop: 6 }}>{p.title}</h4>
              <p style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--color-ink-dim)', marginTop: 6 }}>
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function BrowserWorkLogPage({ onOpenResume }: { onOpenResume: () => void }) {
  const [openFlowId, setOpenFlowId] = useState<string | null>(null)

  return (
    <div className="bpage">
      <div className="bpage-head">
        <div>
          <p className="bpage-kicker">02 / Work Experience</p>
          <h3 className="bpage-title">Work Experience</h3>
        </div>
        <button type="button" onClick={onOpenResume} className="tech-btn-secondary" style={{ padding: '7px 14px', fontSize: 12 }}>
          <span>View Full CV (PDF) ↗</span>
        </button>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {experienceData.map((exp) => {
          const flowOpen = openFlowId === exp.id
          return (
            <div key={exp.id} className="bcard">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, paddingBottom: 14, borderBottom: '1px solid var(--color-line)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h4 style={{ fontSize: 17, fontWeight: 700 }}>{exp.role}</h4>
                    <span style={{ color: 'var(--color-accent-ink)', fontWeight: 600, fontSize: 15 }}>@ {exp.company}</span>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--color-ink-dim)', marginTop: 3 }}>
                    {exp.period} · {exp.location} · {exp.domainTag}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {exp.metrics.slice(0, 2).map((m) => (
                    <span key={m.label} className="bpill bpill-accent">
                      {m.value} {m.label}
                    </span>
                  ))}
                </div>
              </div>

              <ul style={{ marginTop: 14, display: 'grid', gap: 8 }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13.5, lineHeight: 1.6, color: 'var(--color-ink)' }}>
                    <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {exp.stack.slice(0, 6).map((s) => (
                    <span key={s} className="bpill">{s}</span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setOpenFlowId(flowOpen ? null : exp.id)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--color-accent-ink)', cursor: 'pointer' }}
                >
                  <span>{flowOpen ? 'Hide pipeline flow' : 'Inspect pipeline flow'}</span>
                  <ChevronDown size={13} style={{ transform: flowOpen ? 'rotate(180deg)' : 'none' }} />
                </button>
              </div>

              {flowOpen && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--color-line)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                  {exp.architectureFlow.map((node, ni) => (
                    <div key={node.step} style={{ padding: 12, borderRadius: 10, background: 'var(--color-paper)', border: '1px solid var(--color-line)' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-accent-ink)' }}>
                        0{ni + 1} · {node.tech}
                      </div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 3 }}>{node.step}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--color-ink-dim)', marginTop: 3, lineHeight: 1.45 }}>{node.detail}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function BrowserOpenSourcePage() {
  return (
    <div className="bpage">
      <div className="bpage-head">
        <div>
          <p className="bpage-kicker">03 / Upstream Open Source</p>
          <h3 className="bpage-title">50+ Merged Pull Requests Across Apache & Python</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {openSourceFoundations.map((f) => (
          <div key={f.id} className="bcard" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <span className="bpill bpill-accent">{f.prCountBadge}</span>
                <a
                  href={f.queryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: 'var(--color-accent-ink)' }}
                >
                  <span>Inspect PRs on GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <h4 style={{ fontSize: 18, fontWeight: 700, marginTop: 12 }}>{f.foundation}</h4>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--color-ink-dim)', marginTop: 3 }}>
                Repositories: {f.projects.join(' · ')}
              </p>

              <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--color-ink)', marginTop: 10 }}>
                {f.cvSummary}
              </p>

              <ul style={{ marginTop: 12, display: 'grid', gap: 6 }}>
                {f.highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', gap: 8, fontSize: 13, lineHeight: 1.55, color: 'var(--color-ink-dim)' }}>
                    <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BrowserEducationPage() {
  const edu = shikhaProfile.education
  return (
    <div className="bpage" id="education">
      <div className="bpage-head">
        <div>
          <p className="bpage-kicker">04 / Education</p>
          <h3 className="bpage-title">Academic Foundation</h3>
        </div>
      </div>

      <div
        className="bcard"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
          alignItems: 'center',
          padding: 24,
        }}
      >
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="bpill bpill-accent">CGPA: {edu.cgpa}</span>
            <span className="bpill">{edu.period}</span>
          </div>
          <h4 style={{ fontSize: 20, fontWeight: 700 }}>{edu.institution}</h4>
          <p style={{ fontSize: 15, color: 'var(--color-ink)', marginTop: 6 }}>{edu.degree}</p>
          <p style={{ fontSize: 13, color: 'var(--color-ink-dim)', marginTop: 4 }}>{edu.location}</p>
        </div>

        <div style={{ borderTop: '1px solid var(--color-line)', paddingTop: 16 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-ink-dim)', marginBottom: 10 }}>
            CORE CS & AI COURSEWORK
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {edu.coreFocus.map((c) => (
              <span key={c} className="bpill">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function BrowserStackPage() {
  const [selectedSkill, setSelectedSkill] = useState(skillGroups[0].items[0])

  return (
    <div className="bpage" id="skills">
      <div className="bpage-head">
        <div>
          <p className="bpage-kicker">05 / Technical Stack</p>
          <h3 className="bpage-title">Production Stack & Tools</h3>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 14,
        }}
      >
        {skillGroups.map((g) => (
          <div key={g.id} className="bcard" style={{ padding: 18 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--color-accent-ink)', fontWeight: 600 }}>
              {g.code}
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{g.category}</h4>
            <p style={{ fontSize: 12, color: 'var(--color-ink-dim)', marginTop: 4, lineHeight: 1.5 }}>
              {g.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {g.items.map((it) => {
                const isSelected = selectedSkill.name === it.name
                return (
                  <button
                    key={it.name}
                    type="button"
                    onClick={() => setSelectedSkill(it)}
                    onMouseEnter={() => setSelectedSkill(it)}
                    className={`bpill${isSelected ? ' bpill-accent' : ''}`}
                    style={{ fontSize: 11.5, padding: '4px 10px', cursor: 'pointer' }}
                  >
                    {it.name}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="bcard" style={{ marginTop: 14, padding: '14px 18px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div>
          <span style={{ fontWeight: 700, fontSize: 13.5 }}>{selectedSkill.name}</span>
          <span style={{ margin: '0 8px', color: 'var(--color-ink-dim)' }}>·</span>
          <span style={{ fontSize: 13, color: 'var(--color-ink-dim)' }}>{selectedSkill.context}</span>
        </div>
      </div>
    </div>
  )
}

