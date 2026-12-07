import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText, GraduationCap, Mail, Phone } from 'lucide-react'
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
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container grid gap-8 lg:grid-cols-2">
        <div className="foundry-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="telemetry-tag mb-2">
              <GraduationCap className="h-3.5 w-3.5 text-amber-400" />
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <h2 className="text-2xl font-bold text-sand-50 sm:text-3xl">{edu.institution}</h2>
            <p className="mt-1 font-serif italic text-lg text-amber-300">{edu.degree}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-xl border border-jade-500/40 bg-jade-500/15 px-3 py-1 font-mono text-xs font-semibold text-jade-300">
                CGPA: {edu.cgpa}
              </span>
              <span className="rounded-xl border border-obsidian-700 bg-obsidian-900 px-3 py-1 font-mono text-xs text-sand-300">
                {edu.period}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {edu.coreFocus.map((c) => (
                <span key={c} className="rounded-xl border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-sand-200">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="foundry-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="telemetry-tag mb-2">
              <Mail className="h-3.5 w-3.5 text-jade-400" />
              <span>07 // DIRECT DISPATCH & VERIFIED CHANNELS</span>
            </div>
            <h2 className="text-2xl font-bold text-sand-50 sm:text-3xl">Direct Engineering Contact</h2>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-obsidian-700 bg-obsidian-900/80 p-3.5">
                <a href={`mailto:${shikhaProfile.email}`} className="inline-flex items-center gap-2 font-mono text-sm text-sand-50 hover:text-amber-300">
                  <Mail className="h-4 w-4 text-amber-400" /> {shikhaProfile.email}
                </a>
                <button type="button" onClick={() => copyValue('email', shikhaProfile.email)} className="btn-console px-3 py-1 font-mono text-xs">
                  {copiedField === 'email' ? <Check className="h-3.5 w-3.5 text-jade-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-obsidian-700 bg-obsidian-900/80 p-3.5">
                <a href={`tel:${shikhaProfile.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 font-mono text-sm text-sand-50 hover:text-amber-300">
                  <Phone className="h-4 w-4 text-jade-400" /> {shikhaProfile.phone}
                </a>
                <button type="button" onClick={() => copyValue('phone', shikhaProfile.phone)} className="btn-console px-3 py-1 font-mono text-xs">
                  {copiedField === 'phone' ? <Check className="h-3.5 w-3.5 text-jade-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a href={shikhaProfile.githubUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-obsidian-700 bg-obsidian-900/80 p-3.5">
                  <span className="font-mono text-xs text-sand-50">@{shikhaProfile.githubHandle}</span>
                  <ArrowUpRight className="h-4 w-4 text-amber-400" />
                </a>
                <a href={shikhaProfile.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-obsidian-700 bg-obsidian-900/80 p-3.5">
                  <span className="font-mono text-xs text-sand-50">in/{shikhaProfile.linkedinHandle}</span>
                  <ArrowUpRight className="h-4 w-4 text-amber-400" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-obsidian-700/70 pt-5">
            <button type="button" onClick={onOpenDossier} className="btn-molten flex-1">
              <FileText className="h-4 w-4" />
              <span>Open CV Dossier</span>
            </button>
            <a href={shikhaProfile.cvPdfUrl} download="Shikha-Bhadoria-CV.pdf" className="btn-console">
              <Download className="h-4 w-4 text-amber-400" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
