import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FileText, Menu, Search, Terminal, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

interface HeaderHudProps {
  onOpenDossier: () => void
  onOpenCommand: () => void
}

const NAV_LINKS = [
  { id: 'overview', label: '01. Reactor' },
  { id: 'simulator', label: '02. Pipeline Lab' },
  { id: 'experience', label: '03. Experience' },
  { id: 'opensource', label: '04. Open Source' },
  { id: 'projects', label: '05. Systems' },
  { id: 'skills', label: '06. Stack' },
  { id: 'contact', label: '07. Dispatch' },
]

export function HeaderHud({ onOpenDossier, onOpenCommand }: HeaderHudProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-28% 0px -60% 0px' }
    )
    NAV_LINKS.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-amber-400 via-copper-400 to-jade-400"
        style={{ scaleX }}
      />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-obsidian-700/70 bg-obsidian-950/85 backdrop-blur-xl">
        <div className="shell-container flex h-16 items-center justify-between gap-4">
          <a href="#overview" className="group flex items-center gap-3 text-left">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-amber-500/40 bg-obsidian-850">
              <img src="/shikha-avatar.jpg" alt={shikhaProfile.name} className="h-full w-full object-cover" />
              <span className="absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full bg-jade-400 ring-2 ring-obsidian-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold tracking-tight text-sand-50">SHIKHA BHADORIA</span>
                <span className="hidden rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300 sm:inline-block">
                  BE · AI · OSS
                </span>
              </div>
              <p className="font-mono text-[11px] text-sand-400">50+ Merged PRs · Apache & Python</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeSection === item.id
                    ? 'border border-amber-500/35 bg-amber-500/15 text-amber-300'
                    : 'text-sand-400 hover:bg-obsidian-800/60 hover:text-sand-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={onOpenCommand} className="btn-console hidden px-3 py-1.5 text-xs sm:inline-flex">
              <Search className="h-3.5 w-3.5 text-amber-400" />
              <span className="font-mono">Query</span>
              <kbd className="rounded bg-obsidian-900 px-1.5 py-0.5 font-mono text-[10px] text-sand-400">⌘K</kbd>
            </button>
            <button type="button" onClick={onOpenDossier} className="btn-molten px-3.5 py-2 text-xs">
              <FileText className="h-3.5 w-3.5" />
              <span>CV Dossier</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="btn-console p-2 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-obsidian-700/80 bg-obsidian-900/98 px-5 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-obsidian-700 bg-obsidian-850 px-3 py-2 font-mono text-xs text-sand-200"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenCommand()
                }}
                className="btn-console flex-1 justify-center text-xs"
              >
                <Terminal className="h-3.5 w-3.5 text-amber-400" />
                Command
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenDossier()
                }}
                className="btn-molten flex-1 justify-center text-xs"
              >
                <FileText className="h-3.5 w-3.5" />
                CV Dossier
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
