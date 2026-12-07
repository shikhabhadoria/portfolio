import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, FileText, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import { experienceData } from '@/data/experienceData'
import { flagshipProjects } from '@/data/projectsData'
import { openSourceFoundations } from '@/data/openSourceData'

export function CvDossierModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [view, setView] = useState<'pdf' | 'summary'>('pdf')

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
          <div className="absolute inset-0 bg-ink-950/35 backdrop-blur-xs" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shikha Bhadoria Résumé"
            className="surface-card relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden bg-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper-200 bg-paper-50 px-6 py-4">
              <h3 className="text-base font-semibold text-ink-950">
                {shikhaProfile.name} — Résumé
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setView('pdf')}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium ${
                    view === 'pdf' ? 'bg-ink-950 text-paper-50' : 'bg-paper-100 text-ink-500'
                  }`}
                >
                  <FileText className="mr-1 inline h-3.5 w-3.5" />
                  PDF View
                </button>
                <button
                  type="button"
                  onClick={() => setView('summary')}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium ${
                    view === 'summary' ? 'bg-ink-950 text-paper-50' : 'bg-paper-100 text-ink-500'
                  }`}
                >
                  Overview
                </button>
                <a
                  href={shikhaProfile.cvPdfUrl}
                  download="Shikha-Bhadoria-CV.pdf"
                  className="btn-subtle px-3 py-1 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button type="button" onClick={onClose} className="btn-subtle p-1.5" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {view === 'pdf' ? (
                <div className="h-[72vh] w-full overflow-hidden rounded-xl border border-paper-200 bg-paper-100">
                  <iframe src={shikhaProfile.cvPdfUrl} title="Shikha Bhadoria CV PDF" className="h-full w-full" />
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="rounded-xl border border-paper-200 bg-paper-50 p-4 text-sm text-ink-700">
                    {shikhaProfile.summary}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {experienceData.map((e) => (
                      <div key={e.id} className="rounded-xl border border-paper-200 p-4">
                        <div className="font-mono text-xs text-ink-400">{e.period}</div>
                        <div className="mt-1 text-sm font-semibold text-ink-950">{e.role} · {e.company}</div>
                        <p className="mt-1 text-xs text-ink-500">{e.summary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {openSourceFoundations.map((o) => (
                      <div key={o.id} className="rounded-xl border border-paper-200 p-4">
                        <div className="font-mono text-xs text-sage-700">{o.prCountBadge}</div>
                        <div className="mt-1 text-sm font-semibold text-ink-950">{o.foundation}</div>
                        <p className="mt-1 text-xs text-ink-500">{o.cvSummary}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {flagshipProjects.map((p) => (
                      <div key={p.id} className="rounded-xl border border-paper-200 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-ink-950">{p.title}</span>
                          {p.liveUrl && (
                            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="font-mono text-xs text-sage-700">
                              Live <ArrowUpRight className="inline h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-ink-500">{p.summary}</p>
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
