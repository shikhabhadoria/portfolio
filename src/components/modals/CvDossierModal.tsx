import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, FileText, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import { experienceData } from '@/data/experienceData'
import { flagshipProjects } from '@/data/projectsData'
import { openSourceFoundations } from '@/data/openSourceData'

export function CvDossierModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [view, setView] = useState<'structured' | 'pdf'>('structured')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-obsidian-950/85 backdrop-blur-md" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shikha Bhadoria CV Dossier"
            className="foundry-panel relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-amber-500/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-700 bg-obsidian-900 px-6 py-4">
              <h3 className="text-lg font-bold text-sand-50">
                {shikhaProfile.name} — CV Dossier
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setView('structured')}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs ${
                    view === 'structured' ? 'border border-amber-400 bg-amber-500/20 text-amber-200' : 'bg-obsidian-800 text-sand-400'
                  }`}
                >
                  Brief
                </button>
                <button
                  type="button"
                  onClick={() => setView('pdf')}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs ${
                    view === 'pdf' ? 'border border-amber-400 bg-amber-500/20 text-amber-200' : 'bg-obsidian-800 text-sand-400'
                  }`}
                >
                  <FileText className="mr-1 inline h-3.5 w-3.5" />
                  PDF Preview
                </button>
                <a href={shikhaProfile.cvPdfUrl} download="Shikha-Bhadoria-CV.pdf" className="btn-molten px-3 py-1.5 text-xs">
                  <Download className="h-3.5 w-3.5" /> PDF
                </a>
                <button type="button" onClick={onClose} className="btn-console p-2" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {view === 'pdf' ? (
                <div className="h-[68vh] w-full overflow-hidden rounded-2xl border border-obsidian-700 bg-obsidian-950">
                  <iframe src={shikhaProfile.cvPdfUrl} title="Shikha Bhadoria CV PDF" className="h-full w-full" />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-obsidian-700 bg-obsidian-900/70 p-4 text-sm text-sand-100">
                    {shikhaProfile.summary}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {experienceData.map((e) => (
                      <div key={e.id} className="rounded-2xl border border-obsidian-700 bg-obsidian-900/60 p-4">
                        <div className="font-mono text-xs text-amber-300">{e.period}</div>
                        <div className="mt-1 font-display text-base font-bold text-sand-50">{e.role} @ {e.company}</div>
                        <p className="mt-1 text-xs text-sand-300">{e.summary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {openSourceFoundations.map((o) => (
                      <div key={o.id} className="rounded-2xl border border-obsidian-700 bg-obsidian-900/60 p-4">
                        <div className="font-mono text-xs text-jade-300">{o.prCountBadge}</div>
                        <div className="mt-1 font-display text-base font-bold text-sand-50">{o.foundation}</div>
                        <p className="mt-1 text-xs text-sand-300">{o.cvSummary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {flagshipProjects.map((p) => (
                      <div key={p.id} className="rounded-2xl border border-obsidian-700 bg-obsidian-900/60 p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-bold text-sand-50">{p.title}</span>
                          {p.liveUrl && (
                            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="font-mono text-xs text-amber-300">
                              Live <ArrowUpRight className="inline h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-sand-300">{p.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
