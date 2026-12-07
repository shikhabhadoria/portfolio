import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, Search, Terminal, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

interface CommandItem {
  id: string
  label: string
  category: string
  action: () => void
}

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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) onClose()
      } else if (e.key === 'Escape' && open) {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  function jump(hash: string) {
    onClose()
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const commands: CommandItem[] = [
    {
      id: 'cmd-dossier',
      label: 'Open Interactive CV Dossier & Embedded PDF Viewer',
      category: 'CV / Résumé',
      action: () => {
        onClose()
        onOpenDossier()
      },
    },
    {
      id: 'cmd-sim',
      label: 'Launch Live System Simulator (Gemini+Zod / SQL B-Tree / NuttX C)',
      category: 'Interactive Lab',
      action: () => jump('#simulator'),
    },
    {
      id: 'cmd-exp',
      label: 'Inspect Alan Core Systems & Delasso Clothing Experience',
      category: 'Experience',
      action: () => jump('#experience'),
    },
    {
      id: 'cmd-oss',
      label: 'Explore 50+ Merged PRs (Apache NuttX, Apache Beam, Python Holidays, SageMath)',
      category: 'Open Source',
      action: () => jump('#opensource'),
    },
    {
      id: 'cmd-proj',
      label: 'Inspect ServiceDock & Loopin Flagship Production Systems',
      category: 'Projects',
      action: () => jump('#projects'),
    },
    {
      id: 'cmd-github',
      label: 'Open GitHub Profile (github.com/shikhabhadoria)',
      category: 'External',
      action: () => window.open(shikhaProfile.githubUrl, '_blank'),
    },
    {
      id: 'cmd-linkedin',
      label: 'Open LinkedIn Profile (in/shikha-bhadoria)',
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
          <div className="absolute inset-0 bg-obsidian-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            className="foundry-panel relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-amber-500/40"
          >
            <div className="flex items-center gap-3 border-b border-obsidian-700 bg-obsidian-900 px-4 py-3">
              <Search className="h-4 w-4 text-amber-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, PR, or architecture stage..."
                className="w-full bg-transparent font-mono text-xs text-sand-50 placeholder:text-sand-500 focus:outline-none"
              />
              <button type="button" onClick={onClose} className="text-sand-400 hover:text-sand-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 divide-y divide-obsidian-800 overflow-y-auto p-2">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-amber-500/15"
                >
                  <div className="flex items-center gap-2.5">
                    <Terminal className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-xs font-medium text-sand-100">{item.label}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300">
                    {item.category}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-obsidian-800 bg-obsidian-950 px-4 py-2 font-mono text-[10px] text-sand-500">
              <span>SHIKHA BHADORIA // SYSTEM COMMAND CONSOLE</span>
              <span className="inline-flex items-center gap-1">
                <FileText className="h-3 w-3 text-amber-400" /> ESC to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
