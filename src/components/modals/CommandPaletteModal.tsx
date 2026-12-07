import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

export function CommandPaletteModal({
  open,
  onClose,
  onOpenDossier,
}: {
  open: boolean
  onClose: () => void
  onOpenDossier: () => void
}) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  function jump(hash: string) {
    onClose()
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const commands = [
    {
      id: 'cmd-dossier',
      label: 'View Resume (PDF & Overview)',
      category: 'Resume',
      action: () => {
        onClose()
        onOpenDossier()
      },
    },
    {
      id: 'cmd-exp',
      label: 'Experience · Alan Core Systems & Delasso Clothing',
      category: 'Section',
      action: () => jump('#experience'),
    },
    {
      id: 'cmd-proj',
      label: 'Selected Work · ServiceDock & Loopin',
      category: 'Section',
      action: () => jump('#projects'),
    },
    {
      id: 'cmd-oss',
      label: 'Open Source · 50+ Merged PRs (Apache & Python)',
      category: 'Section',
      action: () => jump('#opensource'),
    },
    {
      id: 'cmd-notes',
      label: 'Engineering Notes · SQL Rollups, Zod & NuttX C',
      category: 'Section',
      action: () => jump('#simulator'),
    },
    {
      id: 'cmd-github',
      label: 'Open GitHub (@shikhabhadoria)',
      category: 'External',
      action: () => window.open(shikhaProfile.githubUrl, '_blank'),
    },
    {
      id: 'cmd-linkedin',
      label: 'Open LinkedIn (in/shikha-bhadoria)',
      category: 'External',
      action: () => window.open(shikhaProfile.linkedinUrl, '_blank'),
    },
  ]

  const filtered = commands.filter(
    (c) =>
      !query.trim() ||
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink-950/30 backdrop-blur-xs" onClick={onClose} />
          <motion.div
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            className="surface-card relative z-10 w-full max-w-lg overflow-hidden bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-paper-200 px-4 py-3">
              <Search className="h-4 w-4 text-ink-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or link..."
                className="w-full bg-transparent text-xs text-ink-950 placeholder:text-ink-400 focus:outline-none"
              />
              <button type="button" onClick={onClose} className="text-ink-400 hover:text-ink-950">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-72 divide-y divide-paper-100 overflow-y-auto p-1.5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-paper-100"
                >
                  <span className="text-xs font-medium text-ink-950">{item.label}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-400">
                    {item.category}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
