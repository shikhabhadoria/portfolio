import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

export function EducationAndContactSection({ onOpenDossier }: { onOpenDossier: () => void }) {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  function copyValue(key: string, val: string) {
    navigator.clipboard.writeText(val)
    setCopiedField(key)
    setTimeout(() => setCopiedField(null), 1800)
  }

  const edu = shikhaProfile.education

  return (
    <section id="contact" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap grid gap-8 lg:grid-cols-2">
        {/* Education */}
        <div className="surface-card flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="section-kicker">Education</div>
            <h2 className="mt-1 text-xl font-semibold text-ink-950 sm:text-2xl">
              {edu.institution}
            </h2>
            <p className="mt-1 text-sm text-ink-700">{edu.degree}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-sage-100 px-3 py-1 font-mono text-xs font-medium text-sage-700">
                CGPA: {edu.cgpa}
              </span>
              <span className="rounded-full border border-paper-200 bg-paper-50 px-3 py-1 font-mono text-xs text-ink-500">
                {edu.period}
              </span>
            </div>

            <div className="mt-6">
              <div className="font-mono text-xs text-ink-400">Relevant Coursework</div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {edu.coreFocus.map((c) => (
                  <span key={c} className="pill-tag">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="surface-card flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="section-kicker">Contact</div>
            <h2 className="mt-1 text-xl font-semibold text-ink-950 sm:text-2xl">Get in touch</h2>
            <p className="mt-1 text-sm text-ink-500">
              Open to software engineering internships, full-time roles, and open-source collaboration.
            </p>

            <div className="mt-5 divide-y divide-paper-200 rounded-2xl border border-paper-200 bg-paper-50/60">
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div>
                  <div className="font-mono text-[10px] text-ink-400">Email</div>
                  <a
                    href={`mailto:${shikhaProfile.email}`}
                    className="text-sm font-medium text-ink-950 hover:text-sage-700"
                  >
                    {shikhaProfile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', shikhaProfile.email)}
                  className="btn-subtle px-2.5 py-1 text-xs"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-sage-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-400" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div>
                  <div className="font-mono text-[10px] text-ink-400">Phone</div>
                  <a
                    href={`tel:${shikhaProfile.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-ink-950 hover:text-sage-700"
                  >
                    {shikhaProfile.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', shikhaProfile.phone)}
                  className="btn-subtle px-2.5 py-1 text-xs"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-sage-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-400" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 divide-x divide-paper-200">
                <a
                  href={shikhaProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-3 text-xs font-medium text-ink-950 hover:bg-paper-100"
                >
                  <span>GitHub (@{shikhaProfile.githubHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
                </a>
                <a
                  href={shikhaProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-3 text-xs font-medium text-ink-950 hover:bg-paper-100"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" onClick={onOpenDossier} className="btn-ink flex-1">
              <FileText className="h-4 w-4" />
              <span>Preview Resume</span>
            </button>
            <a
              href={shikhaProfile.cvPdfUrl}
              download="Shikha-Bhadoria-CV.pdf"
              className="btn-subtle"
            >
              <Download className="h-4 w-4 text-ink-500" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
